import express from 'express';
import jwt from 'jsonwebtoken';
import db from '../db.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

// Middleware to verify token
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

router.get('/history', authenticateToken, (req: any, res: any) => {
  try {
    const chats = db.prepare('SELECT * FROM chats WHERE user_id = ? ORDER BY timestamp ASC').all(req.user.id);
    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch chat history' });
  }
});

router.post('/message', authenticateToken, (req: any, res: any) => {
  const { message, is_bot } = req.body;
  try {
    const stmt = db.prepare('INSERT INTO chats (user_id, message, is_bot) VALUES (?, ?, ?)');
    const result = stmt.run(req.user.id, message, is_bot ? 1 : 0);
    res.json({ id: result.lastInsertRowid, message, is_bot });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save message' });
  }
});

export default router;
