import express from 'express';
import db from '../db.js';

const router = express.Router();

router.get('/', (req, res) => {
  try {
    const colleges = db.prepare('SELECT * FROM colleges').all();
    res.json(colleges);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch colleges' });
  }
});

export default router;
