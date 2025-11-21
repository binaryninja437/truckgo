// Customer Management Routes
const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { authenticateToken, requireRole } = require('../middleware/auth.middleware');

const prisma = new PrismaClient();

router.use(authenticateToken);
router.use(requireRole('ADMIN', 'MANAGER'));

// GET /api/customers
router.get('/', async (req, res) => {
  try {
    const { search, page = 1, limit = 50 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const where = search ? {
      OR: [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } }
      ]
    } : {};

    const [customers, total] = await Promise.all([
      prisma.customer.findMany({
        where,
        skip,
        take: parseInt(limit),
        orderBy: { name: 'asc' }
      }),
      prisma.customer.count({ where })
    ]);

    res.json({ success: true, data: { customers, pagination: { page: parseInt(page), limit: parseInt(limit), total } } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch customers', error: error.message });
  }
});

// POST /api/customers
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, address, gstin } = req.body;
    if (!name) return res.status(400).json({ success: false, message: 'Name required' });

    const customer = await prisma.customer.create({ data: { name, email, phone, address, gstin } });
    res.status(201).json({ success: true, message: 'Customer created', data: { customer } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create customer', error: error.message });
  }
});

// GET /api/customers/:id
router.get('/:id', async (req, res) => {
  try {
    const customer = await prisma.customer.findUnique({ where: { id: req.params.id }, include: { trips: { take: 10, orderBy: { createdAt: 'desc' } } } });
    if (!customer) return res.status(404).json({ success: false, message: 'Customer not found' });
    res.json({ success: true, data: { customer } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch customer', error: error.message });
  }
});

// PATCH /api/customers/:id
router.patch('/:id', async (req, res) => {
  try {
    const { name, email, phone, address, gstin, isActive } = req.body;
    const customer = await prisma.customer.update({ where: { id: req.params.id }, data: { name, email, phone, address, gstin, isActive } });
    res.json({ success: true, message: 'Customer updated', data: { customer } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update customer', error: error.message });
  }
});

module.exports = router;
