// Analytics Routes
const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { authenticateToken, requireRole } = require('../middleware/auth.middleware');

const prisma = new PrismaClient();

router.use(authenticateToken);
router.use(requireRole('ADMIN', 'MANAGER'));

// GET /api/analytics/dashboard - Get dashboard statistics
router.get('/dashboard', async (req, res) => {
  try {
    const [
      totalTrips,
      activeTrips,
      completedTrips,
      pendingPods,
      totalDrivers,
      totalCustomers
    ] = await Promise.all([
      prisma.trip.count(),
      prisma.trip.count({ where: { status: { in: ['ASSIGNED', 'IN_TRANSIT', 'DELIVERED'] } } }),
      prisma.trip.count({ where: { status: { in: ['VERIFIED', 'COMPLETED'] } } }),
      prisma.pOD.count({ where: { status: 'PENDING' } }),
      prisma.user.count({ where: { role: 'DRIVER', isActive: true } }),
      prisma.customer.count({ where: { isActive: true } })
    ]);

    // Trip status breakdown
    const tripsByStatus = await prisma.trip.groupBy({
      by: ['status'],
      _count: { status: true }
    });

    // Recent activity
    const recentTrips = await prisma.trip.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        customer: { select: { name: true } },
        driver: { select: { name: true } }
      }
    });

    const recentPods = await prisma.pOD.findMany({
      take: 5,
      where: { status: 'PENDING' },
      orderBy: { submittedAt: 'desc' },
      include: {
        trip: {
          include: {
            customer: { select: { name: true } },
            driver: { select: { name: true } }
          }
        }
      }
    });

    // Safely process tripsByStatus
    const statusBreakdown = {};
    if (tripsByStatus && Array.isArray(tripsByStatus)) {
      tripsByStatus.forEach(item => {
        if (item && item.status && item._count) {
          statusBreakdown[item.status] = item._count.status || 0;
        }
      });
    }

    res.json({
      success: true,
      data: {
        summary: {
          totalTrips,
          activeTrips,
          completedTrips,
          pendingPods,
          totalDrivers,
          totalCustomers
        },
        tripsByStatus: statusBreakdown,
        recentTrips,
        recentPods
      }
    });

  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch analytics', error: error.message });
  }
});

module.exports = router;
