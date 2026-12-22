import express from 'express'
import {
  submitContactMessage,
  getContactMessages,
  deleteContactMessage,
} from '../controllers/contactController.js'
import { protect, adminOnly } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/', submitContactMessage)
router.get('/', protect, adminOnly, getContactMessages)
router.delete('/:id', protect, adminOnly, deleteContactMessage)

export default router
