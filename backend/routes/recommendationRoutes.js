import express from 'express'
import {
  generateRecommendations,
  getRecommendationHistory,
} from '../controllers/recommendationController.js'
import { optionalAuth, protect } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/', optionalAuth, generateRecommendations)
router.get('/history', protect, getRecommendationHistory)

export default router
