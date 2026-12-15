export const required = (fields) => (req, res, next) => {
  const empty = fields.filter((f) => req.body[f] === undefined || String(req.body[f]).trim() === '');
  if (empty.length) return res.status(400).json({ message: `Майдонҳои ҳатмӣ: ${empty.join(', ')}` });
  next();
};
