import mongoose from 'mongoose'

const recommendationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    occasion: {
      type: String,
      default: '',
    },
    recipient: {
      type: String,
      default: '',
    },
    interests: {
      type: [String],
      default: [],
    },
    budget: {
      type: String,
      default: 'All',
    },
    customNote: {
      type: String,
      default: '',
    },
    mode: {
      type: String,
      default: 'smart-advisor',
    },
    advisorSummary: {
      type: String,
      default: '',
    },
    suggestions: [
      {
        title: { type: String, required: true },
        category: { type: String, default: '' },
        image: { type: String, default: '' },
        estimatedPrice: { type: Number, default: 0 },
        reason: { type: String, default: '' },
        personalizationTip: { type: String, default: '' },
        whereToFind: { type: String, default: '' },
        matchScore: { type: Number, default: 90 },
        matchedInterest: { type: String, default: '' },
      },
    ],
    results: [
      {
        gift: { type: mongoose.Schema.Types.ObjectId, ref: 'Gift' },
        matchScore: { type: Number, default: 0 },
        matchReasons: { type: [String], default: [] },
      },
    ],
  },
  { timestamps: true }
)

const Recommendation = mongoose.model('Recommendation', recommendationSchema)
export default Recommendation
