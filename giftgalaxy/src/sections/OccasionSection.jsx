import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { occasions } from '../data/occasions'
import SectionHeading from '../components/SectionHeading'
import { gsap } from '../animations/gsapConfig'
import { revealOnScroll } from '../animations/scrollAnimations'

export default function OccasionSection() {
  const [selected, setSelected] = useState('')
  const navigate = useNavigate()
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealOnScroll('.occasion-card', sectionRef.current, { stagger: 0.08, y: 26 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-[#FFFAF6] px-5 py-24 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The perfect gift starts here"
          title="Shop by Occasion"
          subtitle="Every celebration tells a story. Choose your occasion and discover a gift that makes it unforgettable."
          className="mb-14"
        />

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {occasions.map((occasion) => {
            const isSelected = selected === occasion.title

            return (
              <button
                key={occasion.title}
                type="button"
                onClick={() => setSelected(occasion.title)}
                aria-pressed={isSelected}
                className={`occasion-card group relative h-[320px] overflow-hidden rounded-3xl border-[3px] text-left transition-all duration-300 sm:h-[360px] ${
                  isSelected
                    ? 'border-[#D97882] shadow-[0_12px_32px_rgba(217,120,130,0.22)]'
                    : 'border-transparent hover:-translate-y-1'
                }`}
              >
                <img
                  src={occasion.image}
                  alt={occasion.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=900&q=85'
                  }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                {isSelected && (
                  <div className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#D97882] text-white shadow-md">
                    <Check size={19} />
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-7">
                  <h3 className="font-serif text-3xl text-white sm:text-4xl">
                    {occasion.title}
                  </h3>

                  <p className="mt-2 text-sm text-white/85">
                    {occasion.subtitle}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white">
                    {isSelected ? 'Selected' : 'Select occasion'}
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-2"
                    />
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Selection button */}
        <div className="mt-12 flex flex-col items-center">
          <button
            type="button"
            onClick={() =>
              navigate(
                selected
                  ? `/gift-finder?occasion=${encodeURIComponent(selected)}`
                  : '/gift-finder'
              )
            }
            className="flex items-center gap-3 rounded-full bg-gradient-to-r from-[#E87989] via-[#D9638A] to-[#B85BD5] px-9 py-4 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(217,120,130,0.3)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(217,120,130,0.38)]"
          >
            {selected ? `Find Gifts for ${selected}` : 'Find My Perfect Gift'}
            <ArrowRight size={18} />
          </button>

          <p className="mt-4 text-xs text-[#99847C]">
            {selected
              ? `Selected occasion: ${selected} — click to continue`
              : 'Tip: Pick an occasion above or jump straight into the AI Gift Finder'}
          </p>
        </div>
      </div>
    </section>
  )
}
