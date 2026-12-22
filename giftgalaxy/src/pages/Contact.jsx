import { useState } from 'react'
import { Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react'
import { contactAPI } from '../services/api'
import Button from '../components/Button'

const CONTACT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || 'vaidehigour612@gmail.com'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [responseMsg, setResponseMsg] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in all fields before sending.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please provide a valid email address.')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      const data = await contactAPI.submit({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      })

      setResponseMsg(
        data.message ||
          'Thank you for reaching out! Your message has been received.'
      )
      setSent(true)
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setError(
        err.message ||
          'Could not send message right now. Please make sure the backend is running.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#FFF8F3] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[4px] text-[#D47D80]">
            Get in touch
          </p>
          <h1 className="font-serif text-4xl font-medium text-[#40302D] sm:text-5xl">
            We’d Love to Hear From You
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#8A7770] sm:text-base">
            Have a gift idea to suggest, feedback on GiftGalaxy, or a collaboration inquiry? Send us a note directly to our inbox.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Info Cards */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-[#F2E2DA] bg-white p-7 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FDE6E9] text-[#D95D7A]">
                <Mail size={20} />
              </div>
              <h3 className="font-serif text-xl text-[#40302D]">Email Us</h3>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-1 inline-block text-sm font-medium text-[#D95D7A] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <div className="rounded-3xl border border-[#F2E2DA] bg-white p-7 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DCF3F6] text-[#3B8FA3]">
                <MapPin size={20} />
              </div>
              <h3 className="font-serif text-xl text-[#40302D]">Made With Care</h3>
              <p className="mt-1 text-sm text-[#806B65]">
                Crafted as a modern interactive React, Tailwind CSS & GSAP project.
              </p>
            </div>

            <div className="rounded-3xl border border-[#F2E2DA] bg-white p-7 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4E6FC] text-[#9B51C4]">
                <Clock size={20} />
              </div>
              <h3 className="font-serif text-xl text-[#40302D]">Response Time</h3>
              <p className="mt-1 text-sm text-[#806B65]">
                We usually reply within 1–2 business days.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-[2rem] border border-[#F2E2DA] bg-white p-7 shadow-[0_14px_40px_rgba(95,60,50,0.05)] sm:p-10 lg:col-span-7">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#E2F5EF] text-[#3D9884]">
                  <CheckCircle2 size={32} />
                </div>
                <h2 className="font-serif text-3xl text-[#40302D]">Message Sent!</h2>
                <p className="mt-3 max-w-sm text-sm leading-7 text-[#806B65]">
                  {responseMsg}
                </p>
                <Button onClick={() => setSent(false)} variant="secondary" className="mt-8">
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-[#6E5751]">
                    Your Name
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g., Vaidehi Gour"
                    className="w-full rounded-2xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-3.5 text-sm text-[#45312D] outline-none transition focus:border-[#E87989]"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-[#6E5751]">
                    Email Address
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-3.5 text-sm text-[#45312D] outline-none transition focus:border-[#E87989]"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-[#6E5751]">
                    Message
                  </span>
                  <textarea
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                    className="w-full resize-none rounded-2xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-3.5 text-sm text-[#45312D] outline-none transition focus:border-[#E87989]"
                  />
                </label>

                {error && <p className="text-xs font-semibold text-[#C84E68]">{error}</p>}

                <Button
                  type="submit"
                  variant="gradient"
                  size="lg"
                  disabled={submitting}
                  className="w-full"
                >
                  <Send size={17} />
                  {submitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
