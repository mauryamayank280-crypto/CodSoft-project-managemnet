import express from 'express';
import { User } from '../models/index.js';

const router = express.Router();

// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await User.findAll({ order: [['name', 'ASC']] });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST a new user
router.post('/', async (req, res) => {
  try {
    const { name, email, avatarColor } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    const newUser = await User.create({ name, email, avatarColor });
    res.status(201).json(newUser);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: error.message });
  }
});

export default router;
