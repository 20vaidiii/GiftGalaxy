import mongoose from 'mongoose'
import Gift from '../models/Gift.js'
import User from '../models/User.js'
import Recommendation from '../models/Recommendation.js'

const buildGiftFilter = ({ search, occasion, recipient, category, budget }) => {
  const filter = {}

  if (occasion && occasion !== 'All') {
    filter.occasions = { $regex: new RegExp(`^${occasion}$`, 'i') }
  }

  if (recipient && recipient !== 'All') {
    filter.recipients = { $regex: new RegExp(`^${recipient}$`, 'i') }
  }

  if (category && category !== 'All') {
    filter.category = { $regex: new RegExp(`^${category}$`, 'i') }
  }

  if (budget && budget !== 'All') {
    if (budget === 'under-1000') filter.price = { $lt: 1000 }
    else if (budget === '1000-2500') filter.price = { $gte: 1000, $lte: 2500 }
    else if (budget === '2500-5000') filter.price = { $gte: 2500, $lte: 5000 }
    else if (budget === 'over-5000') filter.price = { $gt: 5000 }
  }

  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), 'i')
    filter.$or = [
      { title: regex },
      { shortDescription: regex },
      { category: regex },
      { tags: regex },
      { occasions: regex },
      { recipients: regex },
    ]
  }

  return filter
}

// GET /api/gifts
export const getGifts = async (req, res) => {
  try {
    const { sortBy = 'featured', limit } = req.query
    const filter = buildGiftFilter(req.query)

    const sortMap = {
      'price-low': { price: 1 },
      'price-high': { price: -1 },
      rating: { rating: -1, reviews: -1 },
      featured: { featured: -1, rating: -1 },
    }

    let query = Gift.find(filter).sort(sortMap[sortBy] || sortMap.featured)
    if (limit && Number(limit) > 0) {
      query = query.limit(Number(limit))
    }

    const gifts = await query
    return res.json({ count: gifts.length, gifts })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch gifts' })
  }
}

// GET /api/gifts/:id (accepts Mongo ObjectId or slug)
export const getGiftById = async (req, res) => {
  try {
    const { id } = req.params
    const gift = mongoose.Types.ObjectId.isValid(id)
      ? await Gift.findById(id)
      : await Gift.findOne({ slug: id.toLowerCase() })

    if (!gift) {
      return res.status(404).json({ message: 'Gift not found' })
    }

    return res.json({ gift })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch gift' })
  }
}

// POST /api/admin/gifts
export const createGift = async (req, res) => {
  try {
    const { title, slug, shortDescription, description, price, category, image } = req.body

    if (!title || !shortDescription || !description || price === undefined || !category || !image) {
      return res.status(400).json({
        message: 'title, shortDescription, description, price, category, and image are required',
      })
    }

    const computedSlug =
      slug?.toLowerCase().trim() ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')

    const gift = await Gift.create({
      ...req.body,
      slug: computedSlug,
    })

    return res.status(201).json({ gift })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'A gift with this slug already exists' })
    }
    return res.status(500).json({ message: error.message || 'Failed to create gift' })
  }
}

// PUT /api/admin/gifts/:id
export const updateGift = async (req, res) => {
  try {
    const gift = await Gift.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    if (!gift) {
      return res.status(404).json({ message: 'Gift not found' })
    }

    return res.json({ gift })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to update gift' })
  }
}

// DELETE /api/admin/gifts/:id
export const deleteGift = async (req, res) => {
  try {
    const gift = await Gift.findByIdAndDelete(req.params.id)
    if (!gift) {
      return res.status(404).json({ message: 'Gift not found' })
    }

    return res.json({ message: 'Gift deleted successfully', id: req.params.id })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to delete gift' })
  }
}

// GET /api/admin/stats
export const getAdminStats = async (_req, res) => {
  try {
    const [totalUsers, totalGifts, totalRecommendations, categories] = await Promise.all([
      User.countDocuments(),
      Gift.countDocuments(),
      Recommendation.countDocuments(),
      Gift.distinct('category'),
    ])

    return res.json({
      stats: {
        totalUsers,
        totalGifts,
        totalRecommendations,
        totalCategories: categories.length,
        categories,
      },
    })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to load stats' })
  }
}
