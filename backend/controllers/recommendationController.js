import Recommendation from '../models/Recommendation.js'
import { generateGiftAdviceWithAI } from '../services/aiGiftAdvisor.js'

// POST /api/recommendations
export const generateRecommendations = async (req, res) => {
  try {
    const {
      occasion = '',
      recipient = '',
      interests = [],
      budget = 'All',
      customNote = '',
      searchQuery = '',
      variation = 0,
    } = req.body

    const advice = await generateGiftAdviceWithAI({
      occasion,
      recipient,
      interests: Array.isArray(interests) ? interests : [],
      budget,
      customNote,
      searchQuery,
      variation: Number(variation) || 0,
    })

    const record = await Recommendation.create({
      user: req.user?._id || null,
      occasion,
      recipient,
      interests: Array.isArray(interests) ? interests : [],
      budget,
      customNote: customNote || searchQuery,
      mode: advice.mode,
      advisorSummary: advice.advisorSummary,
      suggestions: advice.suggestions,
    })

    return res.status(200).json({
      recommendationId: record._id,
      preferences: { occasion, recipient, interests, budget, customNote },
      mode: advice.mode,
      advisorSummary: advice.advisorSummary,
      suggestions: advice.suggestions,
    })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to generate recommendations' })
  }
}

// GET /api/recommendations/history (protected)
export const getRecommendationHistory = async (req, res) => {
  try {
    const history = await Recommendation.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20)
      .populate('results.gift', 'title slug price image category rating')

    return res.json({ count: history.length, history })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch history' })
  }
}
