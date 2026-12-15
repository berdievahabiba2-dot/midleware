import { Router } from 'express';
import { db } from '../db.js';
import { required } from '../middleware/validate.js';

export function crudRouter(table, { fields, pick, canDelete }) {
  const router = Router();
  const clean = (body) => Object.fromEntries(pick.map((k) => [k, body[k]]));

  router.get('/', (req, res) => res.json(db.list(table)));

  router.post('/', required(fields), (req, res) => {
    res.status(201).json(db.create(table, clean(req.body)));
  });

  router.put('/:id', required(fields), (req, res) => {
    const row = db.update(table, req.params.id, clean(req.body));
    if (!row) return res.status(404).json({ message: 'Ёфт нашуд' });
    res.json(row);
  });

  router.delete('/:id', (req, res) => {
    const problem = canDelete && canDelete(req.params.id);
    if (problem) return res.status(400).json({ message: problem });
    if (!db.remove(table, req.params.id)) return res.status(404).json({ message: 'Ёфт нашуд' });
    res.json({ ok: true });
  });

  return router;
}
