import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import giftRoutes from './routes/giftRoutes.js'
import recommendationRoutes from './routes/recommendationRoutes.js'
import wishlistRoutes from './routes/wishlistRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import contactRoutes from './routes/contactRoutes.js'

const app = express()
const PORT = process.env.PORT || 5001

// Middleware
const allowedOrigins = [
  process.env.CLIENT_URL,
  'https://giftgalaxy-mu.vercel.app',
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://127.0.0.1:5173',
].filter(Boolean)

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        /^https:\/\/giftgalaxy.*\.vercel\.app$/.test(origin)
      ) {
        return callback(null, true)
      }
      return callback(null, false)
    },
    credentials: true,
  })
)
app.use(express.json())

// Ensure MongoDB connection before handling API requests (serverless-safe)
app.use(async (req, res, next) => {
  if (req.path === '/api/health') return next()
  try {
    await connectDB()
    next()
  } catch (error) {
    return res.status(503).json({
      message: 'Database connection unavailable',
      error: process.env.NODE_ENV === 'production' ? undefined : error.message,
    })
  }
})

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'GiftGalaxy API' })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/gifts', giftRoutes)
app.use('/api/recommendations', recommendationRoutes)
app.use('/api/wishlist', wishlistRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/contact', contactRoutes)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` })
})

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    message: err.message || 'Internal server error',
  })
})

if (!process.env.VERCEL) {
  connectDB().catch(() => process.exit(1))
  app.listen(PORT, () => {
    console.log(`GiftGalaxy backend running on http://localhost:${PORT}`)
  })
}

export default app
