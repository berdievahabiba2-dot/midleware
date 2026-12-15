import crypto from 'crypto';

const sign = (text) =>
  crypto.createHmac('sha256', process.env.TOKEN_SECRET || 'dev-secret').update(text).digest('hex');

export function createToken() {
  const expires = String(Date.now() + 12 * 60 * 60 * 1000);
  return `${expires}.${sign(expires)}`;
}

export function requireAuth(req, res, next) {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const [expires, signature] = token.split('.');
  const valid = expires && signature && signature === sign(expires) && Number(expires) > Date.now();
  if (!valid) return res.status(401).json({ message: 'Аввал ворид шавед' });
  next();
}
