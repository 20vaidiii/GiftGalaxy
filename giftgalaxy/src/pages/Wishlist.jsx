import { useMemo } from 'react'
import { Heart, Trash2, Sparkles, ArrowRight } from 'lucide-react'
import { gifts } from '../data/gifts'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice } from '../utils/formatPrice'
import GiftCard from '../components/GiftCard'
import Button from '../components/Button'

export default function Wishlist() {
  const { wishlistIds, clearWishlist } = useWishlist()

  const savedGifts = useMemo(
    () => gifts.filter((gift) => wishlistIds.includes(gift.id)),
    [wishlistIds]
  )

  const totalEstimate = useMemo(
    () => savedGifts.reduce((sum, gift) => sum + gift.price, 0),
    [savedGifts]
  )

  return (
    <main className="min-h-screen bg-[#FFF8F3] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#FDE6E9] px-4 py-1.5 text-xs font-semibold text-[#C84E68]">
              <Heart size={13} className="fill-[#C84E68]" />
              Saved Collection
            </div>
            <h1 className="font-serif text-4xl font-medium text-[#40302D] sm:text-5xl">
              My Wishlist
            </h1>
            <p className="mt-2 text-sm text-[#8A7770]">
              {savedGifts.length}{' '}
              {savedGifts.length === 1 ? 'thoughtful gift' : 'thoughtful gifts'} saved for later.
            </p>
          </div>

          {savedGifts.length > 0 && (
            <div className="flex flex-wrap items-center gap-4">
              <div className="rounded-2xl border border-[#F2E2DA] bg-white px-5 py-3 text-right shadow-sm">
                <p className="text-[11px] uppercase tracking-wider text-[#A48E86]">
                  Estimated Total
                </p>
                <p className="text-xl font-bold text-[#45312D]">{formatPrice(totalEstimate)}</p>
              </div>
              <Button variant="secondary" size="sm" onClick={clearWishlist}>
                <Trash2 size={15} />
                Clear All
              </Button>
            </div>
          )}
        </div>

        {savedGifts.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {savedGifts.map((gift) => (
              <GiftCard key={gift.id} gift={gift} />
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] border border-[#F2E2DA] bg-white px-6 py-20 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#FDE6E9] text-[#E87989]">
              <Heart size={30} />
            </div>
            <h2 className="font-serif text-3xl text-[#40302D]">Your wishlist is waiting</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#8A7770]">
              Tap the heart icon on any gift you love to save it here and compare ideas before the big day.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/gift-finder" variant="gradient" size="lg">
                <Sparkles size={17} />
                Try Gift Finder
              </Button>
              <Button to="/recommendations" variant="secondary" size="lg">
                Explore Gifts
                <ArrowRight size={17} />
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
