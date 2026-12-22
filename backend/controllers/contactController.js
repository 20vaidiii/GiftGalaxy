import nodemailer from 'nodemailer'
import ContactMessage from '../models/ContactMessage.js'

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const sendViaGmail = async ({ name, email, message }) => {
  const user = process.env.GMAIL_USER?.trim()
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '')
  const receiver = process.env.CONTACT_RECEIVER_EMAIL?.trim() || user

  if (!user || !pass || !receiver) {
    return false
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
    })

    await transporter.sendMail({
      from: `"GiftGalaxy Contact" <${user}>`,
      to: receiver,
      replyTo: `"${name}" <${email}>`,
      subject: `New GiftGalaxy Message from ${name}`,
      text: `You received a new message on GiftGalaxy.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #f2e2da; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #f6b5a5, #b85bd5); padding: 20px 24px; color: #fff;">
            <h2 style="margin: 0; font-size: 20px;">New GiftGalaxy Contact Message</h2>
          </div>
          <div style="padding: 24px; background: #fffaf7; color: #45312d;">
            <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p style="margin: 0 0 16px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #d95d7a;">${escapeHtml(email)}</a></p>
            <div style="padding: 16px; background: #fff; border: 1px solid #f2e2da; border-radius: 12px; white-space: pre-wrap; line-height: 1.6;">
              ${escapeHtml(message)}
            </div>
            <p style="margin: 18px 0 0; font-size: 12px; color: #8a7770;">Hit Reply to respond directly to ${escapeHtml(name)} (${escapeHtml(email)}).</p>
          </div>
        </div>
      `,
    })

    return true
  } catch (err) {
    console.error('[GiftGalaxy Contact] Gmail send error:', err.message)
    return false
  }
}

// POST /api/contact
export const submitContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({ message: 'Name, email, and message are required.' })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ message: 'Please enter a valid email address.' })
    }

    const saved = await ContactMessage.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
      emailed: false,
    })

    const emailed = await sendViaGmail({
      name: saved.name,
      email: saved.email,
      message: saved.message,
    })

    if (emailed) {
      saved.emailed = true
      await saved.save()
    }

    console.log(
      `[GiftGalaxy Contact] Saved message from ${saved.name} <${saved.email}> | emailed: ${emailed}`
    )

    return res.status(201).json({
      message: emailed
        ? 'Message sent! We received it in our email inbox and admin dashboard.'
        : 'Thank you for reaching out! Your message has been saved for our team.',
      emailed,
      id: saved._id,
    })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to send message.' })
  }
}

// GET /api/contact (admin protected)
export const getContactMessages = async (_req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).limit(100)
    return res.json({ count: messages.length, messages })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to load messages.' })
  }
}

// DELETE /api/contact/:id (admin protected)
export const deleteContactMessage = async (req, res) => {
  try {
    const deleted = await ContactMessage.findByIdAndDelete(req.params.id)
    if (!deleted) {
      return res.status(404).json({ message: 'Message not found.' })
    }
    return res.json({ message: 'Message deleted.', id: req.params.id })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to delete message.' })
  }
}
