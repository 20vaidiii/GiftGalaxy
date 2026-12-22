import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Heart,
  Star,
  Sparkles,
  Check,
  Share2,
  Gift,
} from 'lucide-react'
import { gifts } from '../data/gifts'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice, getBudgetLabel } from '../utils/formatPrice'
import GiftCard from '../components/GiftCard'
import Button from '../components/Button'

export default function GiftDetails() {
  const { id } = useParams()
  const { isWishlisted, toggleWishlist } = useWishlist()
  const [copied, setCopied] = useState(false)
  const [giftNote, setGiftNote] = useState('')

  const gift = gifts.find((item) => item.id === id)

  const similarGifts = useMemo(() => {
    if (!gift) return []
    return gifts
      .filter(
        (item) =>
          item.id !== gift.id &&
          (item.category === gift.category ||
            item.occasions.some((o) => gift.occasions.includes(o)))
      )
      .slice(0, 3)
  }, [gift])

  if (!gift) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8F3] px-5 pt-24 text-center">
        <p className="font-serif text-4xl text-[#45312D]">Gift not found</p>
        <p className="mt-3 text-sm text-[#8A7770]">
          We couldn’t find that gift in our galaxy. Let’s get you back to exploring!
        </p>
        <Button to="/recommendations" className="mt-7">
          Explore Gifts
        </Button>
      </main>
    )
  }

  const saved = isWishlisted(gift.id)

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#FFF8F3] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <Link
          to="/recommendations"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#7A635C] transition-colors hover:text-[#D95D7A]"
        >
          <ArrowLeft size={16} />
          Back to Explore Gifts
        </Link>

        {/* Main Detail Card */}
        <div className="grid grid-cols-1 gap-10 rounded-[2rem] border border-[#F2E2DA] bg-white p-6 shadow-[0_18px_50px_rgba(95,60,50,0.06)] lg:grid-cols-12 lg:p-10">
          {/* Image */}
          <div className="relative overflow-hidden rounded-3xl bg-[#FBEFE9] lg:col-span-6">
            <img
              src={gift.image}
              alt={gift.title}
              className="h-[340px] w-full object-cover sm:h-[460px] lg:h-full"
            />
            {gift.badge && (
              <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-[#5C413C] shadow-sm">
                {gift.badge}
              </span>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#DCF3F6] px-3.5 py-1 text-xs font-semibold text-[#2F7C8F]">
                  {gift.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5E4842]">
                  <Star size={16} className="fill-[#E8B75E] text-[#E8B75E]" />
                  {gift.rating.toFixed(1)}
                  <span className="font-normal text-[#A48E86]">({gift.reviews} reviews)</span>
                </span>
              </div>

              <h1 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#40302D] sm:text-4xl">
                {gift.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-bold text-[#45312D]">
                  {formatPrice(gift.price)}
                </span>
                <span className="rounded-full bg-[#FFF1DB] px-3 py-1 text-xs font-semibold text-[#9A6F21]">
                  {getBudgetLabel(gift.price)}
                </span>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#6E5953] sm:text-base">
                {gift.description}
              </p>

              {/* Why It Fits */}
              <div className="mt-6 rounded-2xl border border-[#F6DFD7] bg-[#FFF6F2] p-4">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D95D7A]">
                  <Sparkles size={14} />
                  Why We Picked This
                </p>
                <p className="mt-1.5 text-sm text-[#6E524B]">{gift.whyItFits}</p>
              </div>

              {/* Highlights */}
              {gift.highlights && (
                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {gift.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-[#5E4842]"
                    >
                      <Check size={16} className="mt-0.5 shrink-0 text-[#48B8B4]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {gift.occasions.map((occ) => (
                  <span
                    key={occ}
                    className="rounded-full bg-[#FDE6E9] px-3 py-1 text-xs font-medium text-[#C84E68]"
                  >
                    {occ}
                  </span>
                ))}
                {gift.recipients.map((rec) => (
                  <span
                    key={rec}
                    className="rounded-full bg-[#F4E6FC] px-3 py-1 text-xs font-medium text-[#8E39AC]"
                  >
                    For {rec}
                  </span>
                ))}
              </div>
            </div>

            {/* Gift Note Preview */}
            <div className="mt-7 rounded-2xl border border-[#F2E2DA] bg-[#FFFAF7] p-4">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#7A635C]">
                <Gift size={14} className="text-[#D95D7A]" />
                Preview a Personal Gift Note (optional)
              </label>
              <input
                type="text"
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Write a sweet line for the card..."
                className="mt-2 w-full rounded-xl border border-[#EBD8D0] bg-white px-3.5 py-2.5 text-sm text-[#45312D] outline-none focus:border-[#E87989]"
              />
              {giftNote.trim() && (
                <p className="mt-3 rounded-xl bg-white p-3 font-serif text-sm italic text-[#604842] shadow-sm">
                  “{giftNote}”
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                variant={saved ? 'secondary' : 'gradient'}
                size="lg"
                onClick={() => toggleWishlist(gift.id)}
                className="flex-1"
              >
                <Heart size={18} className={saved ? 'fill-[#E87989] text-[#E87989]' : ''} />
                {saved ? 'Saved in Wishlist' : 'Save to Wishlist'}
              </Button>

              <Button variant="secondary" size="lg" onClick={handleShare}>
                <Share2 size={17} />
                {copied ? 'Link Copied!' : 'Share'}
              </Button>
            </div>
          </div>
        </div>

        {/* Similar Gifts */}
        {similarGifts.length > 0 && (
          <section className="mt-20">
            <h2 className="mb-8 font-serif text-3xl font-medium text-[#40302D]">
              You Might Also Love
            </h2>
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {similarGifts.map((item) => (
                <GiftCard key={item.id} gift={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
