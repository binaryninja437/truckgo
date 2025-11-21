// User Management Routes
const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { authenticateToken, requireRole } = require('../middleware/auth.middleware');

const prisma = new PrismaClient();

router.use(authenticateToken);

// GET /api/users - List users (Admin only for all, others see limited)
router.get('/', async (req, res) => {
  try {
    const { role, search } = req.query;
    
    const where = {};
    if (role) where.role = role;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } }
      ];
    }

    // Non-admins can only see drivers
    if (req.user.role !== 'ADMIN') {
      where.role = 'DRIVER';
    }

    const users = await prisma.user.findMany({
      where,
      select: { id: true, email: true, name: true, role: true, phone: true, isActive: true, createdAt: true },
      orderBy: { name: 'asc' }
    });

    res.json({ success: true, data: { users } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch users', error: error.message });
  }
});

// GET /api/users/drivers - Get all drivers (for trip assignment)
router.get('/drivers', async (req, res) => {
  try {
    const drivers = await prisma.user.findMany({
      where: { role: 'DRIVER', isActive: true },
      select: { id: true, name: true, email: true, phone: true },
      orderBy: { name: 'asc' }
    });

    res.json({ success: true, data: { drivers } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch drivers', error: error.message });
  }
});

// PATCH /api/users/:id/toggle-active - Activate/Deactivate user (Admin only)
router.patch('/:id/toggle-active', requireRole('ADMIN'), async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const updated = await prisma.user.update({
      where: { id: req.params.id },
      data: { isActive: !user.isActive },
      select: { id: true, name: true, email: true, isActive: true }
    });

    res.json({ success: true, message: `User ${updated.isActive ? 'activated' : 'deactivated'}`, data: { user: updated } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update user', error: error.message });
  }
});

module.exports = router;
