import mongoose from 'mongoose'

let cachedPromise = null

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection
  }

  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/giftgalaxy'

  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 10000,
      })
      .then((conn) => {
        console.log(`MongoDB connected: ${conn.connection.host}`)
        return conn.connection
      })
      .catch((error) => {
        cachedPromise = null
        console.error(`MongoDB connection error: ${error.message}`)
        throw error
      })
  }

  return cachedPromise
}

export default connectDB
