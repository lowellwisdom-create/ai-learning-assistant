require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const User = require('./models/User')

const app = express()
const port = process.env.PORT || 4000
const SECRET_KEY = process.env.SECRET_KEY || 'your-secret-key-change-this'

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-learning-assistant')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err))

const rateLimit = {}
const RATE_LIMIT_WINDOW = 15 * 60 * 1000
const RATE_LIMIT_MAX = 20

const rateLimiter = (req, res, next) => {
  const ip = req.ip
  const now = Date.now()
  if (!rateLimit[ip] || now - rateLimit[ip].start > RATE_LIMIT_WINDOW) {
    rateLimit[ip] = { start: now, count: 1 }
    return next()
  }
  rateLimit[ip].count++
  if (rateLimit[ip].count > RATE_LIMIT_MAX) {
    return res.status(429).json({ error: 'Too many requests, please try again later' })
  }
  next()
}

app.use(cors())
app.use(express.json({ limit: '1mb' }))

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('X-XSS-Protection', '1; mode=block')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  next()
})

const documentsRouter = require('./routes/documents')
const flashcardsRouter = require('./routes/flashcards')
const quizzesRouter = require('./routes/quizzes')
const chatRouter = require('./routes/chat')

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from backend!' })
})

app.post('/api/auth/signup', rateLimiter, async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' })
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' })
    }

    const userExists = await User.findOne({ email })
    if (userExists) {
      return res.status(400).json({ error: 'User already exists' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({ email, password: hashedPassword })

    const token = jwt.sign({ id: user._id, email: user.email }, SECRET_KEY, { expiresIn: '7d' })
    res.json({ token, user: { id: user._id, email: user.email } })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/api/auth/login', rateLimiter, async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' })
    }

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const passwordValid = await bcrypt.compare(password, user.password)
    if (!passwordValid) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const token = jwt.sign({ id: user._id, email: user.email }, SECRET_KEY, { expiresIn: '7d' })
    res.json({ token, user: { id: user._id, email: user.email } })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.get('/api/auth/me', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' })
    }

    const decoded = jwt.verify(token, SECRET_KEY)
    res.json({ user: decoded })
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

app.use('/api/documents', documentsRouter)
app.use('/api/flashcards', flashcardsRouter)
app.use('/api/quizzes', quizzesRouter)
app.use('/api/chat', chatRouter)

app.listen(port, () => {
  console.log(`Backend listening at http://localhost:${port}`)
})
