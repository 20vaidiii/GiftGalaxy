import { useEffect, useRef } from 'react'
import { CalendarHeart, SlidersHorizontal, Sparkles, ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { gsap } from '../animations/gsapConfig'
import { revealOnScroll } from '../animations/scrollAnimations'

const steps = [
  {
    number: '01',
    icon: CalendarHeart,
    title: 'Pick the Occasion & Person',
    description:
      'Tell us who you are celebrating and what makes the moment special — birthdays, anniversaries, milestones, or just because.',
    color: 'bg-[#FDE6E9] text-[#D95D7A]',
  },
  {
    number: '02',
    icon: SlidersHorizontal,
    title: 'Share Their Interests & Budget',
    description:
      'Choose their favorite vibes — cozy, artistic, tech-savvy, or gourmet — and pick a comfortable budget range.',
    color: 'bg-[#DCF3F6] text-[#3B8FA3]',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Discover Matched Gifts',
    description:
      'Instantly get ranked gift recommendations tailored to your choices, save favorites to your wishlist, and view full details.',
    color: 'bg-[#F4E6FC] text-[#9B51C4]',
  },
]

export default function HowItWorks() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealOnScroll('.step-card', sectionRef.current, { stagger: 0.14, y: 28 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#FDECE6] via-[#FFF6F1] to-[#ECF7FA] px-5 py-24 sm:px-10 lg:px-20"
    >
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#E8D5FA]/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#FAD6C8]/40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Simple & joyful"
          title="How GiftGalaxy Works"
          subtitle="Stop scrolling through endless generic lists. Find a thoughtful gift in three effortless steps."
          className="mb-16"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="step-card relative rounded-3xl border border-white/80 bg-white/85 p-8 shadow-[0_12px_35px_rgba(95,60,50,0.06)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="font-serif text-5xl font-medium text-[#F0D8D0]">
                  {step.number}
                </span>

                <div
                  className={`mt-4 flex h-14 w-14 items-center justify-center rounded-2xl ${step.color}`}
                >
                  <Icon size={25} />
                </div>

                <h3 className="mt-6 font-serif text-2xl font-medium text-[#40302D]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#806B65]">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-14 text-center">
          <Button to="/gift-finder" variant="gradient" size="lg">
            Launch Gift Finder
            <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  )
}
