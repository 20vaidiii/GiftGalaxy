import express from 'express'
import { getGifts, getGiftById } from '../controllers/giftController.js'

const router = express.Router()

router.get('/', getGifts)
router.get('/:id', getGiftById)

export default router
