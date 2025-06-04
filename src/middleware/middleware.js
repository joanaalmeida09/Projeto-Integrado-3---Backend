const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET ; 

const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Expected format: Authorization: Bearer <token>
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];

    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) {
        console.error('JWT verification failed:', err);
        return res.status(403).json({ message: 'Invalid or expired token' });
      }

      req.user = user; // Add the decoded user to the request
      next();
    });
  } else {
    return res.status(401).json({ message: 'Authorization header missing or malformed' });
  }
};

module.exports = authenticateJWT;
