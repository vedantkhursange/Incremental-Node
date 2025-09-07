const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'secret_for_tests';

function generateToken(id) {
  return jwt.sign({ userId: id }, SECRET, { expiresIn: '1h' });
}

function validateToken(req, res, next) {
  try {
    const auth = req.headers && (req.headers.authorization || req.headers.Authorization);
    if (!auth) return res.status(400).json({ message: 'Authentication failed' });
    const parts = auth.split(' ');
    const token = parts.length === 2 ? parts[1] : parts[0];
    jwt.verify(token, SECRET);
    return next();
  } catch (err) {
    return res.status(400).json({ message: 'Authentication failed' });
  }
}

module.exports = {
  generateToken,
  validateToken
};
