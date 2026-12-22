import mongoose from 'mongoose'
import Wishlist from '../models/Wishlist.js'
import Gift from '../models/Gift.js'

const findGiftId = async (idOrSlug) => {
  if (mongoose.Types.ObjectId.isValid(idOrSlug)) {
    const exists = await Gift.findById(idOrSlug).select('_id')
    return exists?._id || null
  }
  const bySlug = await Gift.findOne({ slug: idOrSlug.toLowerCase() }).select('_id')
  return bySlug?._id || null
}

// GET /api/wishlist
export const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id }).populate('gifts')
    return res.json({
      gifts: wishlist ? wishlist.gifts : [],
      count: wishlist ? wishlist.gifts.length : 0,
    })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch wishlist' })
  }
}

// POST /api/wishlist
export const addToWishlist = async (req, res) => {
  try {
    const { giftId } = req.body
    if (!giftId) {
      return res.status(400).json({ message: 'giftId is required' })
    }

    const resolvedGiftId = await findGiftId(giftId)
    if (!resolvedGiftId) {
      return res.status(404).json({ message: 'Gift not found' })
    }

    const wishlist = await Wishlist.findOneAndUpdate(
      { user: req.user._id },
      { $addToSet: { gifts: resolvedGiftId } },
      { upsert: true, new: true }
    ).populate('gifts')

    return res.status(201).json({
      message: 'Gift added to wishlist',
      gifts: wishlist.gifts,
      count: wishlist.gifts.length,
    })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to add to wishlist' })
  }
}

// DELETE /api/wishlist/:id
export const removeFromWishlist = async (req, res) => {
  try {
    const resolvedGiftId = await findGiftId(req.params.id)
    if (!resolvedGiftId) {
      return res.status(404).json({ message: 'Gift not found' })
    }

    const wishlist = await Wishlist.findOneAndUpdate(
      { user: req.user._id },
      { $pull: { gifts: resolvedGiftId } },
      { new: true }
    ).populate('gifts')

    return res.json({
      message: 'Gift removed from wishlist',
      gifts: wishlist ? wishlist.gifts : [],
      count: wishlist ? wishlist.gifts.length : 0,
    })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to remove from wishlist' })
  }
}
