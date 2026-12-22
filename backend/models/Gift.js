import mongoose from 'mongoose'

const giftSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    title: {
      type: String,
      required: [true, 'Gift title is required'],
      trim: true,
    },
    shortDescription: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 0,
      max: 5,
    },
    reviews: {
      type: Number,
      default: 0,
      min: 0,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    occasions: {
      type: [String],
      default: [],
    },
    recipients: {
      type: [String],
      default: [],
    },
    tags: {
      type: [String],
      default: [],
    },
    featured: {
      type: Boolean,
      default: false,
    },
    badge: {
      type: String,
      default: '',
    },
    image: {
      type: String,
      required: true,
    },
    productUrl: {
      type: String,
      default: '',
    },
    whyItFits: {
      type: String,
      default: '',
    },
    highlights: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
)

giftSchema.index({ title: 'text', shortDescription: 'text', category: 'text', tags: 'text' })

const Gift = mongoose.model('Gift', giftSchema)
export default Gift
