import { useState } from 'react'
import { Mail, Sparkles, CheckCircle2 } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section className="bg-[#FFF8F3] px-5 pb-24 pt-6 sm:px-10 lg:px-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#F6B5A5] via-[#EFA0A8] to-[#B7A6EA] px-6 py-16 text-center shadow-[0_24px_60px_rgba(217,120,130,0.22)] sm:px-12">
        <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-12 h-64 w-64 rounded-full bg-[#C6EBFD]/35 blur-3xl" />

        <div className="relative mx-auto max-w-xl">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold text-[#6C4742] shadow-sm">
            <Sparkles size={14} className="text-[#E34B9D]" />
            Weekly Gifting Inspiration
          </div>

          <h2 className="font-serif text-3xl font-medium text-[#3D2B28] sm:text-4xl lg:text-5xl">
            Never Miss a Special Moment
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#5A423D] sm:text-base">
            Join our galaxy of thoughtful gifters for seasonal picks, DIY inspiration, and creative ideas delivered straight to your inbox.
          </p>

          {submitted ? (
            <div className="mx-auto mt-8 inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#3D8B7D] shadow-md">
              <CheckCircle2 size={18} />
              Welcome to GiftGalaxy! Check your inbox soon.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <div className="relative flex-1">
                <Mail
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#A48880]"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="h-13 w-full rounded-full border border-white/80 bg-white/95 pl-11 pr-5 text-sm text-[#45312D] placeholder-[#A89189] shadow-sm outline-none focus:ring-2 focus:ring-[#E87989]"
                />
              </div>

              <button
                type="submit"
                className="h-13 rounded-full bg-[#352A2B] px-7 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4B3A3B]"
              >
                Subscribe
              </button>
            </form>
          )}

          {error && <p className="mt-3 text-xs font-medium text-[#7A1D2D]">{error}</p>}
        </div>
      </div>
    </section>
  )
}
