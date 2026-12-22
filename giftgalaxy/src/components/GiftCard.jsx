import { Link } from 'react-router-dom'
import { Heart, Star, ArrowUpRight, Sparkles } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice } from '../utils/formatPrice'

export default function GiftCard({ gift, showMatchScore = false }) {
  const { isWishlisted, toggleWishlist } = useWishlist()
  const saved = isWishlisted(gift.id)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F2E2DA] bg-white shadow-[0_8px_28px_rgba(95,60,50,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(217,120,130,0.14)]">
      <div className="relative h-60 overflow-hidden bg-[#FBEFE9]">
        <Link to={`/gifts/${gift.id}`} className="block h-full w-full">
          <img
            src={gift.image}
            alt={gift.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/25 to-transparent" />

        {/* Badge or Match Score */}
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {showMatchScore && gift.matchScore ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F15B70] to-[#B85BD5] px-3 py-1 text-[11px] font-semibold text-white shadow-md">
              <Sparkles size={12} />
              {gift.matchScore}% Match
            </span>
          ) : gift.badge ? (
            <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#5C413C] shadow-sm backdrop-blur-sm">
              {gift.badge}
            </span>
          ) : null}
        </div>

        {/* Wishlist button */}
        <button
          type="button"
          onClick={() => toggleWishlist(gift.id)}
          aria-label={saved ? `Remove ${gift.title} from wishlist` : `Save ${gift.title} to wishlist`}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ${
            saved
              ? 'bg-[#E87989] text-white shadow-md scale-105'
              : 'bg-white/88 text-[#634C47] hover:bg-white hover:text-[#E45D7A]'
          }`}
        >
          <Heart size={18} className={saved ? 'fill-white' : ''} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#4B9DB1]">{gift.category}</span>
          <span className="inline-flex items-center gap-1 font-medium text-[#7D655E]">
            <Star size={13} className="fill-[#E8B75E] text-[#E8B75E]" />
            {gift.rating.toFixed(1)}
            <span className="text-[#B39D95]">({gift.reviews})</span>
          </span>
        </div>

        <Link to={`/gifts/${gift.id}`} className="group/title">
          <h3 className="font-serif text-xl font-medium leading-snug text-[#40302D] transition-colors group-hover/title:text-[#D96578]">
            {gift.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#8A7770]">
          {gift.shortDescription}
        </p>

        {showMatchScore && gift.matchReasons && gift.matchReasons.length > 0 && (
          <p className="mt-3 rounded-xl bg-[#FFF5F1] px-3 py-2 text-xs font-medium text-[#98645B]">
            {gift.matchReasons[0]}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-[#F4E6DF] pt-4 mt-5">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#A48E86]">Est. Price</p>
            <p className="text-lg font-bold text-[#45312D]">{formatPrice(gift.price)}</p>
          </div>

          <Link
            to={`/gifts/${gift.id}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0EB] px-4 py-2 text-xs font-semibold text-[#D95D7A] transition-all duration-300 hover:bg-[#E87989] hover:text-white"
          >
            Details
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  )
}
