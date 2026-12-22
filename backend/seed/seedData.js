import 'dotenv/config'
import mongoose from 'mongoose'
import connectDB from '../config/db.js'
import Gift from '../models/Gift.js'
import User from '../models/User.js'
import { gifts as frontendGifts } from '../../giftgalaxy/src/data/gifts.js'

const seedDatabase = async () => {
  await connectDB()

  // Seed gifts (upsert by slug so running seed multiple times is safe)
  for (const gift of frontendGifts) {
    const { id, ...rest } = gift
    await Gift.findOneAndUpdate(
      { slug: id },
      { ...rest, slug: id },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    )
  }
  console.log(`Seeded ${frontendGifts.length} gifts`)

  // Seed default admin account if missing
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@giftgalaxy.app').toLowerCase()
  const existingAdmin = await User.findOne({ email: adminEmail })

  if (!existingAdmin) {
    await User.create({
      name: process.env.ADMIN_NAME || 'GiftGalaxy Admin',
      email: adminEmail,
      password: process.env.ADMIN_PASSWORD || 'ChangeMe123!',
      role: 'admin',
    })
    console.log(`Created admin user: ${adminEmail}`)
  } else {
    console.log(`Admin user already exists: ${adminEmail}`)
  }

  await mongoose.connection.close()
  console.log('Database seeding complete!')
}

seedDatabase().catch((error) => {
  console.error('Seed failed:', error)
  process.exit(1)
})
