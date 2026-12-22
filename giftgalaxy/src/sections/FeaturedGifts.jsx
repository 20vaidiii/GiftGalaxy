import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { gifts } from '../data/gifts'
import { categories } from '../data/categories'
import SectionHeading from '../components/SectionHeading'
import GiftCard from '../components/GiftCard'
import CategoryCard from '../components/CategoryCard'
import Button from '../components/Button'

const filterTabs = ['All', 'Personalized', 'Cozy & Home', 'Tech & Gadgets', 'Beauty & Self-Care', 'Gourmet & Treats']

export default function FeaturedGifts() {
  const [activeTab, setActiveTab] = useState('All')

  const displayedGifts = useMemo(() => {
    const base =
      activeTab === 'All'
        ? gifts.filter((g) => g.featured)
        : gifts.filter((g) => g.category === activeTab)
    return base.slice(0, 6)
  }, [activeTab])

  return (
    <section className="bg-[#FFF8F3] px-5 py-24 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Handpicked favorites"
          title="Featured Gifts"
          subtitle="Thoughtful, beautifully crafted gift ideas loved by our community — ready to spark joy for every personality."
          className="mb-10"
        />

        {/* Category filter pills */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2.5">
          {filterTabs.map((tab) => {
            const active = activeTab === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  active
                    ? 'bg-[#E87989] text-white shadow-[0_8px_20px_rgba(232,121,137,0.28)]'
                    : 'border border-[#EDDCD4] bg-white text-[#6C544D] hover:border-[#E87989] hover:text-[#D95D7A]'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>

        {/* Gifts Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {displayedGifts.map((gift) => (
            <GiftCard key={gift.id} gift={gift} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button to="/recommendations" variant="secondary" size="lg">
            Explore All {gifts.length} Gifts
            <ArrowRight size={17} />
          </Button>
        </div>

        {/* Category Discovery Grid */}
        <div className="mt-28">
          <SectionHeading
            eyebrow="Browse by vibe"
            title="Explore Gift Categories"
            subtitle="From sentimental keepsakes to cozy self-care rituals, wander through curated worlds of gifting."
            className="mb-12"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
