const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  const q = req.query.q || '';
  const stores = await prisma.store.findMany({
    where: { OR: [{ name: { contains: q, mode: 'insensitive' } }, { address: { contains: q, mode: 'insensitive' } }] },
    include: { ratings: true }
  });
  const result = stores.map(s => ({
    id: s.id,
    name: s.name,
    address: s.address,
    averageRating: s.ratings.length ? (s.ratings.reduce((a,b)=>a+b.score,0)/s.ratings.length) : null
  }));
  res.json(result);
});

router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const store = await prisma.store.findUnique({ where: { id }, include: { ratings: { include: { user: true } } } });
  if (!store) return res.status(404).json({ error: 'Not found' });
  const avg = store.ratings.length ? (store.ratings.reduce((a,b)=>a+b.score,0)/store.ratings.length) : null;
  res.json({ id: store.id, name: store.name, address: store.address, averageRating: avg, ratings: store.ratings });
});

module.exports = router;
