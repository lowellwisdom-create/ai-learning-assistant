const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' })
    }

    const jwt = require('jsonwebtoken')
    const SECRET_KEY = process.env.SECRET_KEY || 'your-secret-key-change-this'
    const decoded = jwt.verify(token, SECRET_KEY)
    req.user = decoded
    next()
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' })
  }
}

module.exports = authMiddleware
