const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcryptjs');

exports.dashboard = async (req, res) => {
  const totalUsers = await prisma.user.count();
  const totalStores = await prisma.store.count();
  const totalRatings = await prisma.rating.count();
  res.json({ totalUsers, totalStores, totalRatings });
};

exports.createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({ data: { name, email, password: hashed, address, role } });
    res.json({ user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.listUsers = async (req, res) => {
  const q = req.query.q || '';
  const users = await prisma.user.findMany({
    where: {
      OR: [
        { name: { contains: q, mode: 'insensitive' } },
        { email: { contains: q, mode: 'insensitive' } },
        { address: { contains: q, mode: 'insensitive' } }
      ]
    },
    select: { id: true, name: true, email: true, address: true, role: true }
  });
  res.json(users);
};

exports.listStores = async (req, res) => {
  const q = req.query.q || '';
  const stores = await prisma.store.findMany({
    where: {
      OR: [
        { name: { contains: q, mode: 'insensitive' } },
        { email: { contains: q, mode: 'insensitive' } },
        { address: { contains: q, mode: 'insensitive' } }
      ]
    },
    include: {
      ratings: true,
      owner: { select: { id: true, name: true } }
    }
  });
  const result = stores.map(s => ({
    id: s.id,
    name: s.name,
    email: s.email,
    address: s.address,
    rating: s.ratings.length ? (s.ratings.reduce((a,b)=>a+b.score,0)/s.ratings.length).toFixed(2) : null
  }));
  res.json(result);
};

exports.getUser = async (req, res) => {
  const id = parseInt(req.params.id);
  const user = await prisma.user.findUnique({ where: { id }, include: { stores: true } });
  if (!user) return res.status(404).json({ error: 'Not found' });
  if (user.role === 'OWNER') {
    const stores = await prisma.store.findMany({ where: { ownerId: id }, include: { ratings: true } });
    const storeRatings = stores.map(s => ({ id: s.id, name: s.name, average: s.ratings.length ? (s.ratings.reduce((a,b)=>a+b.score,0)/s.ratings.length).toFixed(2) : null }));
    return res.json({ id: user.id, name: user.name, email: user.email, address: user.address, role: user.role, storeRatings });
  }
  res.json({ id: user.id, name: user.name, email: user.email, address: user.address, role: user.role });
};
