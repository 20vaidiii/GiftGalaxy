import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Sparkles, Mail, Lock, User, ArrowRight, Gift } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from '../components/Button'

export default function Auth() {
  const location = useLocation()
  const navigate = useNavigate()
  const { login, register } = useAuth()

  const isRegisterRoute = location.pathname === '/register'
  const [mode, setMode] = useState(isRegisterRoute ? 'register' : 'login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (error) setError('')
    if (successMsg) setSuccessMsg('')
  }

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setError('')
    setSuccessMsg('')
    navigate(nextMode === 'register' ? '/register' : '/login', { replace: true })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccessMsg('')

    if (mode === 'register' && !form.name.trim()) {
      setError('Please enter your name.')
      return
    }
    if (!form.email.trim() || !form.password) {
      setError('Please enter your email and password.')
      return
    }
    if (mode === 'register' && form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setSubmitting(true)
    try {
      if (mode === 'register') {
        const res = await register({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
        })
        setMode('login')
        setForm((prev) => ({ ...prev, name: '', password: '' }))
        setSuccessMsg(
          res?.message ||
            'Account created successfully! Please sign in with your credentials.'
        )
        navigate('/login', { replace: true })
      } else {
        await login({
          email: form.email.trim(),
          password: form.password,
        })
        navigate('/profile')
      }
    } catch (err) {
      setError(
        err.message ||
          'Unable to reach the server. Make sure the backend is running on port 5001.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#FDECE6] via-[#FFF8F3] to-[#ECF7FA] px-5 pb-20 pt-28">
      <div className="w-full max-w-md rounded-[2rem] border border-white/80 bg-white/90 p-8 shadow-[0_24px_60px_rgba(95,60,50,0.08)] backdrop-blur-xl sm:p-10">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F65C70] to-[#B85BD5] text-white shadow-lg">
            <Gift size={24} />
          </div>
          <div className="mx-auto mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#FFF2EE] px-3.5 py-1 text-xs font-semibold text-[#C84E68]">
            <Sparkles size={12} />
            {mode === 'register' ? 'Join GiftGalaxy' : 'Welcome Back'}
          </div>
          <h1 className="font-serif text-3xl font-medium text-[#40302D]">
            {mode === 'register' ? 'Create Your Account' : 'Sign In'}
          </h1>
          <p className="mt-2 text-sm text-[#8A7770]">
            {mode === 'register'
              ? 'Save your wishlist and personalized recommendations across devices.'
              : 'Access your synced wishlist and past gift matches.'}
          </p>
        </div>

        {/* Mode toggle */}
        <div className="mb-6 grid grid-cols-2 rounded-full bg-[#F8EDE7] p-1">
          <button
            type="button"
            onClick={() => switchMode('login')}
            className={`rounded-full py-2 text-xs font-semibold transition-all ${
              mode === 'login'
                ? 'bg-white text-[#D95D7A] shadow-sm'
                : 'text-[#7A635C]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => switchMode('register')}
            className={`rounded-full py-2 text-xs font-semibold transition-all ${
              mode === 'register'
                ? 'bg-white text-[#D95D7A] shadow-sm'
                : 'text-[#7A635C]'
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-[#6E5751]">
                Full Name
              </span>
              <div className="relative">
                <User
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#A48880]"
                />
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-[#EBD8D0] bg-[#FFFAF7] py-3 pl-11 pr-4 text-sm text-[#45312D] outline-none focus:border-[#E87989]"
                />
              </div>
            </label>
          )}

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-[#6E5751]">
              Email Address
            </span>
            <div className="relative">
              <Mail
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#A48880]"
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-[#EBD8D0] bg-[#FFFAF7] py-3 pl-11 pr-4 text-sm text-[#45312D] outline-none focus:border-[#E87989]"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-[#6E5751]">
              Password
            </span>
            <div className="relative">
              <Lock
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#A48880]"
              />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="At least 6 characters"
                className="w-full rounded-2xl border border-[#EBD8D0] bg-[#FFFAF7] py-3 pl-11 pr-4 text-sm text-[#45312D] outline-none focus:border-[#E87989]"
              />
            </div>
          </label>

          {successMsg && (
            <p className="rounded-xl bg-[#E2F5EF] px-3.5 py-2.5 text-xs font-semibold text-[#2E7D6B]">
              {successMsg}
            </p>
          )}

          {error && (
            <p className="rounded-xl bg-[#FDE6E9] px-3.5 py-2.5 text-xs font-semibold text-[#B83B55]">
              {error}
            </p>
          )}

          <Button
            type="submit"
            variant="gradient"
            size="lg"
            disabled={submitting}
            className="mt-2 w-full"
          >
            {submitting
              ? 'Please wait...'
              : mode === 'register'
              ? 'Create Account'
              : 'Sign In'}
            <ArrowRight size={17} />
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[#8A7770]">
          Just browsing?{' '}
          <Link to="/recommendations" className="font-semibold text-[#D95D7A] hover:underline">
            Explore gifts without an account
          </Link>
        </p>
      </div>
    </main>
  )
}
