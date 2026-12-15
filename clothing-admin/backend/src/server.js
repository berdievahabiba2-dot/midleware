import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { logger } from './middleware/logger.js';
import { requireAuth, createToken } from './middleware/auth.js';
import { notFound, errorHandler } from './middleware/errors.js';
import routes from './routes/index.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(logger);

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ message: "Email ё парол нодуруст аст" });
  }
  res.json({ token: createToken() });
});

app.use('/api', requireAuth, routes);

app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Сервер кор мекунад: http://localhost:${port}`));
