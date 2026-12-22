import mongoose from 'mongoose'

const contactMessageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      maxlength: 3000,
    },
    emailed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
)

const ContactMessage = mongoose.model('ContactMessage', contactMessageSchema)
export default ContactMessage
