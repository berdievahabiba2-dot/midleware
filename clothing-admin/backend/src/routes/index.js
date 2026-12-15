import { Router } from 'express';
import { db } from '../db.js';
import { crudRouter } from './crud.js';

const router = Router();

const usedBy = (check) => (id) =>
  db.list('products').some((p) => check(p, id)) ? 'Ин сатр дар маҳсулот истифода мешавад, аввал маҳсулотро тоза кунед' : null;

router.use('/categories', crudRouter('categories', {
  fields: ['name'], pick: ['name'],
  canDelete: usedBy((p, id) => p.categoryId === id),
}));
router.use('/colors', crudRouter('colors', {
  fields: ['name', 'hex'], pick: ['name', 'hex'],
  canDelete: usedBy((p, id) => p.colorIds.includes(id)),
}));
router.use('/sizes', crudRouter('sizes', {
  fields: ['name'], pick: ['name'],
  canDelete: usedBy((p, id) => p.sizeIds.includes(id)),
}));

router.use('/products', (req, res, next) => {
  if (req.method === 'POST' || req.method === 'PUT') {
    const b = req.body;
    if (Number(b.price) <= 0) return res.status(400).json({ message: 'Нарх бояд аз 0 калон бошад' });
    if (!db.get('categories', b.categoryId)) return res.status(400).json({ message: 'Категория нодуруст аст' });
    b.price = Number(b.price);
    b.stock = Number(b.stock) || 0;
    b.colorIds = Array.isArray(b.colorIds) ? b.colorIds : [];
    b.sizeIds = Array.isArray(b.sizeIds) ? b.sizeIds : [];
  }
  next();
}, crudRouter('products', {
  fields: ['name', 'price', 'categoryId'],
  pick: ['name', 'description', 'price', 'stock', 'categoryId', 'colorIds', 'sizeIds', 'image'],
}));

router.get('/stats', (req, res) => {
  res.json({
    products: db.list('products').length,
    categories: db.list('categories').length,
    colors: db.list('colors').length,
    sizes: db.list('sizes').length,
  });
});

export default router;
