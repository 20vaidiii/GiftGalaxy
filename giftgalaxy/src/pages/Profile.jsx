import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import {
  User,
  LogOut,
  Heart,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Clock,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import { recommendationsAPI } from '../services/api'
import Button from '../components/Button'

export default function Profile() {
  const { user, loading, isAuthenticated, isAdmin, updateProfile, logout } = useAuth()
  const { wishlistCount } = useWishlist()

  const [name, setName] = useState(user?.name || '')
  const [saving, setSaving] = useState(false)
  const [savedMsg, setSavedMsg] = useState('')
  const [error, setError] = useState('')
  const [history, setHistory] = useState([])

  useEffect(() => {
    if (user?.name) setName(user.name)
  }, [user?.name])

  useEffect(() => {
    if (!isAuthenticated) return
    let active = true
    recommendationsAPI
      .getHistory()
      .then((data) => {
        if (active && Array.isArray(data.history)) setHistory(data.history)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [isAuthenticated])

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFF8F3] pt-24 text-sm text-[#8A7770]">
        Loading your profile...
      </main>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Name cannot be empty.')
      return
    }
    setSaving(true)
    setError('')
    setSavedMsg('')
    try {
      await updateProfile({ name: name.trim() })
      setSavedMsg('Profile updated!')
      setTimeout(() => setSavedMsg(''), 2500)
    } catch (err) {
      setError(err.message || 'Could not update profile.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#FFF8F3] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-10">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-gradient-to-br from-[#FBE0D5] via-[#F7C5C8] to-[#DCECF7] p-7 shadow-sm sm:p-10">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#D95D7A] shadow-md">
              <User size={30} />
            </div>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#6E5751]">
                {user.role}
              </span>
              <h1 className="mt-1 font-serif text-3xl font-medium text-[#40302D]">
                {user.name}
              </h1>
              <p className="text-sm text-[#6E5751]">{user.email}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isAdmin && (
              <Button to="/admin" variant="gradient" size="sm">
                <ShieldCheck size={16} />
                Admin Panel
              </Button>
            )}
            <Button variant="secondary" size="sm" onClick={logout}>
              <LogOut size={16} />
              Sign Out
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Edit Profile */}
          <div className="space-y-6 lg:col-span-5">
            <form
              onSubmit={handleSave}
              className="rounded-3xl border border-[#F2E2DA] bg-white p-7 shadow-sm"
            >
              <h2 className="font-serif text-2xl text-[#40302D]">Account Details</h2>
              <label className="mt-5 block">
                <span className="mb-1.5 block text-xs font-semibold text-[#6E5751]">
                  Display Name
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-3 text-sm text-[#45312D] outline-none focus:border-[#E87989]"
                />
              </label>

              {error && <p className="mt-3 text-xs font-semibold text-[#C84E68]">{error}</p>}
              {savedMsg && (
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#3D9884]">
                  <CheckCircle2 size={14} />
                  {savedMsg}
                </p>
              )}

              <Button type="submit" disabled={saving} className="mt-5 w-full">
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </form>

            <div className="rounded-3xl border border-[#F2E2DA] bg-white p-7 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A48E86]">
                    Saved Wishlist
                  </p>
                  <p className="mt-1 font-serif text-3xl text-[#40302D]">{wishlistCount}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE6E9] text-[#E87989]">
                  <Heart size={22} className="fill-[#E87989]" />
                </div>
              </div>
              <Button to="/wishlist" variant="secondary" size="sm" className="mt-5 w-full">
                View Wishlist
              </Button>
            </div>
          </div>

          {/* Recommendation History */}
          <div className="rounded-3xl border border-[#F2E2DA] bg-white p-7 shadow-sm lg:col-span-7">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-[#40302D]">
                Recommendation History
              </h2>
              <Button to="/gift-finder" variant="ghost" size="sm">
                <Sparkles size={14} />
                New Search
              </Button>
            </div>

            {history.length === 0 ? (
              <div className="rounded-2xl bg-[#FFF8F4] px-6 py-12 text-center">
                <Clock size={26} className="mx-auto mb-3 text-[#C9A49B]" />
                <p className="text-sm font-medium text-[#6E5751]">
                  No recommendation history yet.
                </p>
                <p className="mt-1 text-xs text-[#9C857D]">
                  Use the Gift Finder to generate personalized matches saved to your profile.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {history.map((entry) => (
                  <div
                    key={entry._id}
                    className="rounded-2xl border border-[#F2E2DA] bg-[#FFFAF7] p-4"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                      {entry.occasion && (
                        <span className="rounded-full bg-[#FDE6E9] px-3 py-1 text-[#C84E68]">
                          {entry.occasion}
                        </span>
                      )}
                      {entry.recipient && (
                        <span className="rounded-full bg-[#DCF3F6] px-3 py-1 text-[#2F7C8F]">
                          For {entry.recipient}
                        </span>
                      )}
                      {entry.interests?.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F4E6FC] px-3 py-1 text-[#8E39AC]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {entry.advisorSummary && (
                      <p className="mt-2.5 text-xs leading-5 text-[#6E5751]">
                        {entry.advisorSummary}
                      </p>
                    )}

                    {entry.suggestions?.length > 0 ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {entry.suggestions.slice(0, 3).map((sug, i) => (
                          <span
                            key={`${sug.title}-${i}`}
                            className="rounded-xl bg-white px-3 py-1.5 text-xs font-medium text-[#5E4842] shadow-sm"
                          >
                            {sug.title} ({sug.matchScore}%)
                          </span>
                        ))}
                      </div>
                    ) : entry.results?.length > 0 ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {entry.results.slice(0, 3).map((res) =>
                          res.gift ? (
                            <Link
                              key={res.gift._id || res.gift.slug}
                              to={`/gifts/${res.gift.slug || res.gift._id}`}
                              className="rounded-xl bg-white px-3 py-1.5 text-xs font-medium text-[#5E4842] shadow-sm hover:text-[#D95D7A]"
                            >
                              {res.gift.title} ({res.matchScore}%)
                            </Link>
                          ) : null
                        )}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
