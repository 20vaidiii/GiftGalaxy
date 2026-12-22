import { useEffect, useRef } from 'react'
import { HeartHandshake, Clock, Wand2, ShieldCheck } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { gsap } from '../animations/gsapConfig'
import { revealOnScroll } from '../animations/scrollAnimations'

const perks = [
  {
    icon: Wand2,
    title: 'Smart Personalized Matching',
    description:
      'Our recommendation engine scores gifts by occasion, recipient, interests, and budget so every suggestion feels spot-on.',
    accent: 'text-[#B85BD5] bg-[#F4E6FC]',
  },
  {
    icon: Clock,
    title: 'Save Hours of Searching',
    description:
      'Skip endless browser tabs and generic marketplaces. Find meaningful ideas in under a minute.',
    accent: 'text-[#3B8FA3] bg-[#DCF3F6]',
  },
  {
    icon: HeartHandshake,
    title: 'Curated With Emotion',
    description:
      'Every item is handpicked for story, craftsmanship, and the smile it brings when unwrapped.',
    accent: 'text-[#D95D7A] bg-[#FDE6E9]',
  },
  {
    icon: ShieldCheck,
    title: 'Save & Revisit Anytime',
    description:
      'Build your personal wishlist right in the browser so you never lose track of a brilliant gift idea.',
    accent: 'text-[#C98A32] bg-[#FFF1DB]',
  },
]

const stats = [
  { value: '24+', label: 'Curated Gift Ideas' },
  { value: '8', label: 'Occasions Covered' },
  { value: '12', label: 'Interest Themes' },
  { value: '100%', label: 'Interactive Experience' },
]

export default function WhyGiftGalaxy() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealOnScroll('.perk-card', sectionRef.current, { stagger: 0.1, y: 24 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-[#FFFAF6] px-5 py-24 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why GiftGalaxy"
              title="Discover the Perfect Gift, Beyond Imagination."
              subtitle="We blend dreamy design with thoughtful recommendation logic so choosing a present feels just as joyful as giving one."
              align="left"
            />

            <div className="mt-10 grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#F2E2DA] bg-white p-5 shadow-sm"
                >
                  <p className="font-serif text-3xl font-semibold text-[#D95D7A]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#8A7770]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {perks.map((perk) => {
              const Icon = perk.icon
              return (
                <div
                  key={perk.title}
                  className="perk-card rounded-3xl border border-[#F2E2DA] bg-white p-7 shadow-[0_8px_28px_rgba(95,60,50,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(217,120,130,0.12)]"
                >
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${perk.accent}`}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#40302D]">
                    {perk.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-[#8A7770]">
                    {perk.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
