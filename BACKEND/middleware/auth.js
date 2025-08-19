// // middleware/authenticateUser.js
// const jwt = require('jsonwebtoken');
// const User = require('../Models/User');

// const authenticateUser = async (req, res, next) => {
//   try {
//     // 1. Get token from header
//     const authHeader = req.header('Authorization');
//     if (!authHeader || !authHeader.startsWith('Bearer ')) {
//       return res.status(401).json({ error: 'Access Denied. No token provided.' });
//     }

//     // 2. Extract token
//     const token = authHeader.split(' ')[1];

//     // 3. Verify token using JWT_SECRET from .env
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // 4. Find user by ID in token payload
//     const user = await User.findById(decoded.id);
//     if (!user) {
//       return res.status(401).json({ error: 'User not found' });
//     }

//     // 5. Attach user info to req
//     req.user = user;
//     next();
//   } catch (err) {
//     console.error('Auth Middleware Error:', err.message);
//     return res.status(400).json({ error: 'Invalid Token' });
//   }
// };

// module.exports = authenticateUser;



// middleware/authenticateUser.js
const jwt = require('jsonwebtoken');
const User = require('../Models/User');

const authenticateUser = async (req, res, next) => {
  try {
    // 1. Get token from header
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Access Denied. No token provided.' });
    }

    // 2. Extract token
    const token = authHeader.split(' ')[1];

    // 3. Verify token using secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Attach user id (only) to request object
    // req.user = { id: decoded.id };
    req.user = { id: decoded.id, email: decoded.email };

    // 5. Continue to next middleware
    next();
  } catch (err) {
    console.error('Auth Middleware Error:', err.message);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

module.exports = authenticateUser;

