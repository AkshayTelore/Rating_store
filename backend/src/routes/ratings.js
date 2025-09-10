const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

router.post('/:storeId', auth, async (req, res) => {
  const storeId = parseInt(req.params.storeId);
  const { score } = req.body;
  if (!Number.isInteger(score) || score < 1 || score > 5) return res.status(400).json({ error: 'Score must be integer 1-5' });
  try {
    const existing = await prisma.rating.findFirst({ where: { userId: req.user.id, storeId } });
    if (existing) {
      const updated = await prisma.rating.update({ where: { id: existing.id }, data: { score } });
      return res.json({ rating: updated });
    }
    const rating = await prisma.rating.create({ data: { score, userId: req.user.id, storeId } });
    res.json({ rating });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/store/:storeId/users', auth, async (req, res) => {
  const storeId = parseInt(req.params.storeId);
  const store = await prisma.store.findUnique({ where: { id: storeId } });
  if (!store) return res.status(404).json({ error: 'Store not found' });
  if (req.user.role !== 'ADMIN' && req.user.role !== 'OWNER') return res.status(403).json({ error: 'Forbidden' });
  if (req.user.role === 'OWNER' && store.ownerId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  const ratings = await prisma.rating.findMany({ where: { storeId }, include: { user: true } });
  res.json(ratings.map(r => ({ userId: r.userId, userName: r.user.name, score: r.score, createdAt: r.createdAt })));
});

module.exports = router;
