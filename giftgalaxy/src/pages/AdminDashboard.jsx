import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import {
  ShieldCheck,
  Users,
  Gift,
  Sparkles,
  Plus,
  Pencil,
  Trash2,
  X,
  Mail,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { adminAPI, contactAPI, giftsAPI } from '../services/api'
import { formatPrice } from '../utils/formatPrice'
import Button from '../components/Button'

const emptyForm = {
  title: '',
  shortDescription: '',
  description: '',
  price: '',
  category: 'Personalized',
  image: '',
  occasions: 'Birthday',
  recipients: 'Friend',
  tags: 'Art, Cozy',
  badge: '',
  whyItFits: '',
  featured: false,
}

export default function AdminDashboard() {
  const { isAuthenticated, isAdmin, loading } = useAuth()
  const [stats, setStats] = useState(null)
  const [giftList, setGiftList] = useState([])
  const [messages, setMessages] = useState([])
  const [activeTab, setActiveTab] = useState('gifts')
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  const loadData = async () => {
    setFetching(true)
    setError('')
    try {
      const [statsRes, giftsRes, messagesRes] = await Promise.all([
        adminAPI.getStats(),
        giftsAPI.getAll(),
        contactAPI.getMessages(),
      ])
      setStats(statsRes.stats)
      setGiftList(giftsRes.gifts || [])
      setMessages(messagesRes.messages || [])
    } catch (err) {
      setError(err.message || 'Could not load admin data. Ensure backend & MongoDB are running.')
    } finally {
      setFetching(false)
    }
  }

  useEffect(() => {
    if (isAuthenticated && isAdmin) {
      loadData()
    }
  }, [isAuthenticated, isAdmin])

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFF8F3] pt-24 text-sm text-[#8A7770]">
        Checking admin access...
      </main>
    )
  }

  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/login" replace />
  }

  const openCreate = () => {
    setEditingId(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  const openEdit = (gift) => {
    setEditingId(gift._id)
    setForm({
      title: gift.title || '',
      shortDescription: gift.shortDescription || '',
      description: gift.description || '',
      price: String(gift.price ?? ''),
      category: gift.category || 'Personalized',
      image: gift.image || '',
      occasions: (gift.occasions || []).join(', '),
      recipients: (gift.recipients || []).join(', '),
      tags: (gift.tags || []).join(', '),
      badge: gift.badge || '',
      whyItFits: gift.whyItFits || '',
      featured: Boolean(gift.featured),
    })
    setModalOpen(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    const splitCsv = (val) =>
      val
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)

    const payload = {
      title: form.title.trim(),
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category.trim(),
      image: form.image.trim(),
      occasions: splitCsv(form.occasions),
      recipients: splitCsv(form.recipients),
      tags: splitCsv(form.tags),
      badge: form.badge.trim(),
      whyItFits: form.whyItFits.trim(),
      featured: Boolean(form.featured),
    }

    try {
      if (editingId) {
        await adminAPI.updateGift(editingId, payload)
      } else {
        await adminAPI.createGift(payload)
      }
      setModalOpen(false)
      await loadData()
    } catch (err) {
      setError(err.message || 'Failed to save gift.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}" from the catalog?`)) return
    try {
      await adminAPI.deleteGift(id)
      setGiftList((prev) => prev.filter((g) => g._id !== id))
      setStats((prev) =>
        prev ? { ...prev, totalGifts: Math.max(0, prev.totalGifts - 1) } : prev
      )
    } catch (err) {
      setError(err.message || 'Failed to delete gift.')
    }
  }

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Delete this contact message?')) return
    try {
      await contactAPI.deleteMessage(id)
      setMessages((prev) => prev.filter((m) => m._id !== id))
    } catch (err) {
      setError(err.message || 'Failed to delete message.')
    }
  }

  const statCards = [
    { label: 'Total Gifts', value: stats?.totalGifts ?? '–', icon: Gift, color: 'bg-[#FDE6E9] text-[#D95D7A]' },
    { label: 'Total Users', value: stats?.totalUsers ?? '–', icon: Users, color: 'bg-[#DCF3F6] text-[#3B8FA3]' },
    { label: 'Recommendations', value: stats?.totalRecommendations ?? '–', icon: Sparkles, color: 'bg-[#F4E6FC] text-[#9B51C4]' },
    { label: 'Contact Messages', value: messages.length, icon: Mail, color: 'bg-[#FFF1DB] text-[#C98A32]' },
  ]

  return (
    <main className="min-h-screen bg-[#FFF8F3] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#F4E6FC] px-3.5 py-1 text-xs font-semibold text-[#8E39AC]">
              <ShieldCheck size={14} />
              Admin Panel
            </div>
            <h1 className="font-serif text-4xl font-medium text-[#40302D]">
              Manage GiftGalaxy
            </h1>
          </div>
          <Button variant="gradient" onClick={openCreate}>
            <Plus size={17} />
            Add New Gift
          </Button>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl bg-[#FDE6E9] px-5 py-3 text-sm font-medium text-[#B83B55]">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statCards.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.label}
                className="rounded-3xl border border-[#F2E2DA] bg-white p-6 shadow-sm"
              >
                <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl ${card.color}`}>
                  <Icon size={20} />
                </div>
                <p className="font-serif text-3xl font-semibold text-[#40302D]">
                  {card.value}
                </p>
                <p className="mt-1 text-xs font-medium text-[#8A7770]">{card.label}</p>
              </div>
            )
          })}
        </div>

        {/* Tabs */}
        <div className="mb-5 flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('gifts')}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-all ${
              activeTab === 'gifts'
                ? 'bg-[#D95D7A] text-white shadow-sm'
                : 'border border-[#EDDCD4] bg-white text-[#6C544D] hover:border-[#E87989]'
            }`}
          >
            Gift Catalog ({giftList.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('messages')}
            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition-all ${
              activeTab === 'messages'
                ? 'bg-[#D95D7A] text-white shadow-sm'
                : 'border border-[#EDDCD4] bg-white text-[#6C544D] hover:border-[#E87989]'
            }`}
          >
            <Mail size={14} />
            Contact Messages ({messages.length})
          </button>
        </div>

        {activeTab === 'messages' ? (
          <div className="overflow-hidden rounded-3xl border border-[#F2E2DA] bg-white shadow-sm">
            <div className="border-b border-[#F4E6DF] px-6 py-4">
              <h2 className="font-serif text-2xl text-[#40302D]">Inbox Messages</h2>
            </div>

            {fetching ? (
              <p className="p-8 text-center text-sm text-[#8A7770]">Loading messages...</p>
            ) : messages.length === 0 ? (
              <p className="p-8 text-center text-sm text-[#8A7770]">
                No contact messages yet. Messages sent from the Contact page will appear here.
              </p>
            ) : (
              <div className="divide-y divide-[#F4E6DF]">
                {messages.map((msg) => (
                  <div
                    key={msg._id}
                    className="flex flex-col justify-between gap-4 px-6 py-5 hover:bg-[#FFFAF7] sm:flex-row sm:items-start"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-[#45312D]">{msg.name}</p>
                        <a
                          href={`mailto:${msg.email}`}
                          className="rounded-full bg-[#DCF3F6] px-2.5 py-0.5 text-xs font-medium text-[#2F7C8F] hover:underline"
                        >
                          {msg.email}
                        </a>
                        {msg.createdAt && (
                          <span className="text-xs text-[#A48E86]">
                            {new Date(msg.createdAt).toLocaleString()}
                          </span>
                        )}
                      </div>
                      <p className="whitespace-pre-wrap text-sm leading-6 text-[#6E5751]">
                        {msg.message}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteMessage(msg._id)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FDE6E9] text-[#C84E68] hover:bg-[#F9CED5]"
                      aria-label={`Delete message from ${msg.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
        /* Gifts Table */
        <div className="overflow-hidden rounded-3xl border border-[#F2E2DA] bg-white shadow-sm">
          <div className="border-b border-[#F4E6DF] px-6 py-4">
            <h2 className="font-serif text-2xl text-[#40302D]">Gift Catalog</h2>
          </div>

          {fetching ? (
            <p className="p-8 text-center text-sm text-[#8A7770]">Loading gifts...</p>
          ) : giftList.length === 0 ? (
            <p className="p-8 text-center text-sm text-[#8A7770]">
              No gifts found in MongoDB. Run `npm run seed` in `backend/` or add one above.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-[#FFF8F5] text-xs uppercase tracking-wider text-[#99847C]">
                  <tr>
                    <th className="px-6 py-3.5">Gift</th>
                    <th className="px-6 py-3.5">Category</th>
                    <th className="px-6 py-3.5">Price</th>
                    <th className="px-6 py-3.5">Rating</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4E6DF]">
                  {giftList.map((gift) => (
                    <tr key={gift._id} className="hover:bg-[#FFFAF7]">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={gift.image}
                            alt={gift.title}
                            className="h-11 w-11 rounded-xl object-cover"
                          />
                          <div>
                            <p className="font-semibold text-[#45312D]">{gift.title}</p>
                            <p className="text-xs text-[#9C857D]">{gift.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[#6E5751]">{gift.category}</td>
                      <td className="px-6 py-4 font-semibold text-[#45312D]">
                        {formatPrice(gift.price)}
                      </td>
                      <td className="px-6 py-4 text-[#6E5751]">{gift.rating?.toFixed(1)}</td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openEdit(gift)}
                            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCF3F6] text-[#2F7C8F] hover:bg-[#BFE8EE]"
                            aria-label={`Edit ${gift.title}`}
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(gift._id, gift.title)}
                            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDE6E9] text-[#C84E68] hover:bg-[#F9CED5]"
                            aria-label={`Delete ${gift.title}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[2rem] bg-white p-7 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-[#40302D]">
                {editingId ? 'Edit Gift' : 'Add New Gift'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EDE7] text-[#5E4842]"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                required
                placeholder="Gift Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-2.5 text-sm outline-none focus:border-[#E87989]"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  type="number"
                  min="0"
                  placeholder="Price (INR)"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full rounded-xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-2.5 text-sm outline-none focus:border-[#E87989]"
                />
                <input
                  required
                  placeholder="Category"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-2.5 text-sm outline-none focus:border-[#E87989]"
                />
              </div>
              <input
                required
                placeholder="Image URL (https://...)"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full rounded-xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-2.5 text-sm outline-none focus:border-[#E87989]"
              />
              <input
                required
                placeholder="Short Description"
                value={form.shortDescription}
                onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                className="w-full rounded-xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-2.5 text-sm outline-none focus:border-[#E87989]"
              />
              <textarea
                required
                rows={3}
                placeholder="Full Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-2.5 text-sm outline-none focus:border-[#E87989]"
              />
              <input
                placeholder="Occasions (comma-separated, e.g. Birthday, Anniversary)"
                value={form.occasions}
                onChange={(e) => setForm({ ...form, occasions: e.target.value })}
                className="w-full rounded-xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-2.5 text-sm outline-none focus:border-[#E87989]"
              />
              <input
                placeholder="Recipients (comma-separated, e.g. Friend, Partner)"
                value={form.recipients}
                onChange={(e) => setForm({ ...form, recipients: e.target.value })}
                className="w-full rounded-xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-2.5 text-sm outline-none focus:border-[#E87989]"
              />
              <input
                placeholder="Interest Tags (comma-separated, e.g. Art, Cozy, Tech)"
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                className="w-full rounded-xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-2.5 text-sm outline-none focus:border-[#E87989]"
              />
              <label className="flex items-center gap-2 text-sm text-[#5E4842]">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                />
                Feature on homepage
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <Button variant="secondary" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="gradient" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Update Gift' : 'Create Gift'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}
