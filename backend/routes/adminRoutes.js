import express from 'express'
import {
  createGift,
  updateGift,
  deleteGift,
  getAdminStats,
} from '../controllers/giftController.js'
import { protect, adminOnly } from '../middleware/authMiddleware.js'

const router = express.Router()

router.use(protect, adminOnly)
router.get('/stats', getAdminStats)
router.post('/gifts', createGift)
router.put('/gifts/:id', updateGift)
router.delete('/gifts/:id', deleteGift)

export default router
