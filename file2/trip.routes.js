// Trip Management Routes
const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { body, validationResult } = require('express-validator');
const { authenticateToken, requireRole } = require('../middleware/auth.middleware');

const prisma = new PrismaClient();

// All trip routes require authentication
router.use(authenticateToken);

// Validation
const validateTrip = [
  body('lrNumber').notEmpty().withMessage('LR Number required'),
  body('customerId').notEmpty().withMessage('Customer required'),
  body('driverId').notEmpty().withMessage('Driver required'),
  body('goodsDescription').notEmpty().withMessage('Goods description required'),
  body('fromLocation').notEmpty().withMessage('From location required'),
  body('toLocation').notEmpty().withMessage('To location required')
];

// GET /api/trips - List all trips (with filters)
router.get('/', async (req, res) => {
  try {
    const { status, driverId, customerId, search, page = 1, limit = 20 } = req.query;
    
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    // Build filter
    const where = {};
    
    if (status) where.status = status;
    if (driverId) where.driverId = driverId;
    if (customerId) where.customerId = customerId;
    
    // For drivers, only show their own trips
    if (req.user.role === 'DRIVER') {
      where.driverId = req.user.id;
    }
    
    if (search) {
      where.OR = [
        { lrNumber: { contains: search, mode: 'insensitive' } },
        { customerName: { contains: search, mode: 'insensitive' } },
        { driverName: { contains: search, mode: 'insensitive' } }
      ];
    }

    // Get trips with relations
    const [trips, total] = await Promise.all([
      prisma.trip.findMany({
        where,
        skip,
        take: parseInt(limit),
        orderBy: { createdAt: 'desc' },
        include: {
          customer: {
            select: { id: true, name: true, email: true, phone: true }
          },
          driver: {
            select: { id: true, name: true, email: true, phone: true }
          },
          pod: {
            select: {
              id: true,
              status: true,
              submittedAt: true,
              signaturePresent: true,
              stampPresent: true
            }
          }
        }
      }),
      prisma.trip.count({ where })
    ]);

    res.json({
      success: true,
      data: {
        trips,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          totalPages: Math.ceil(total / parseInt(limit))
        }
      }
    });

  } catch (error) {
    console.error('Get trips error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch trips',
      error: error.message
    });
  }
});

// GET /api/trips/:id - Get single trip
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const trip = await prisma.trip.findUnique({
      where: { id },
      include: {
        customer: true,
        driver: {
          select: { id: true, name: true, email: true, phone: true }
        },
        createdBy: {
          select: { id: true, name: true, email: true }
        },
        pod: {
          include: {
            verifiedBy: {
              select: { id: true, name: true, email: true }
            }
          }
        }
      }
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found'
      });
    }

    // Drivers can only see their own trips
    if (req.user.role === 'DRIVER' && trip.driverId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: { trip }
    });

  } catch (error) {
    console.error('Get trip error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch trip',
      error: error.message
    });
  }
});

// POST /api/trips - Create new trip (Admin/Manager only)
router.post('/', requireRole('ADMIN', 'MANAGER'), validateTrip, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const {
      lrNumber,
      customerId,
      driverId,
      goodsDescription,
      quantity,
      fromLocation,
      toLocation
    } = req.body;

    // Check if LR number already exists
    const existingTrip = await prisma.trip.findUnique({
      where: { lrNumber }
    });

    if (existingTrip) {
      return res.status(400).json({
        success: false,
        message: 'Trip with this LR Number already exists'
      });
    }

    // Get customer and driver details
    const [customer, driver] = await Promise.all([
      prisma.customer.findUnique({ where: { id: customerId } }),
      prisma.user.findUnique({ where: { id: driverId } })
    ]);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    if (!driver || driver.role !== 'DRIVER') {
      return res.status(404).json({
        success: false,
        message: 'Driver not found or invalid'
      });
    }

    // Create trip
    const trip = await prisma.trip.create({
      data: {
        lrNumber,
        customerId,
        customerName: customer.name,
        driverId,
        driverName: driver.name,
        goodsDescription,
        quantity,
        fromLocation,
        toLocation,
        createdById: req.user.id,
        status: 'ASSIGNED'
      },
      include: {
        customer: true,
        driver: {
          select: { id: true, name: true, email: true, phone: true }
        }
      }
    });

    res.status(201).json({
      success: true,
      message: 'Trip created successfully',
      data: { trip }
    });

  } catch (error) {
    console.error('Create trip error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create trip',
      error: error.message
    });
  }
});

// PATCH /api/trips/:id/status - Update trip status
router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required'
      });
    }

    const validStatuses = ['ASSIGNED', 'IN_TRANSIT', 'DELIVERED', 'POD_SUBMITTED', 'VERIFIED', 'COMPLETED', 'CANCELLED'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status',
        validStatuses
      });
    }

    // Get trip
    const trip = await prisma.trip.findUnique({ where: { id } });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found'
      });
    }

    // Drivers can only update their own trips
    if (req.user.role === 'DRIVER' && trip.driverId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Update trip
    const updateData = { status };
    
    if (status === 'DELIVERED') {
      updateData.deliveredAt = new Date();
    }
    if (status === 'COMPLETED') {
      updateData.completedAt = new Date();
    }

    const updatedTrip = await prisma.trip.update({
      where: { id },
      data: updateData,
      include: {
        customer: true,
        driver: {
          select: { id: true, name: true, email: true, phone: true }
        }
      }
    });

    res.json({
      success: true,
      message: 'Trip status updated',
      data: { trip: updatedTrip }
    });

  } catch (error) {
    console.error('Update trip status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update trip status',
      error: error.message
    });
  }
});

// DELETE /api/trips/:id - Delete trip (Admin only)
router.delete('/:id', requireRole('ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;

    const trip = await prisma.trip.findUnique({
      where: { id },
      include: { pod: true }
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found'
      });
    }

    if (trip.pod) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete trip with POD. Delete POD first or mark trip as cancelled.'
      });
    }

    await prisma.trip.delete({ where: { id } });

    res.json({
      success: true,
      message: 'Trip deleted successfully'
    });

  } catch (error) {
    console.error('Delete trip error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete trip',
      error: error.message
    });
  }
});

module.exports = router;
