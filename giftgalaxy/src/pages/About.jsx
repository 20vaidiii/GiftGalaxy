import { Sparkles, Code2, Palette, Zap, Users, Heart, ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'

const techStack = [
  {
    icon: Code2,
    name: 'React.js',
    description:
      'Modular frontend architecture with reusable components, smart client-side routing, and persistent wishlist context.',
    color: 'bg-[#DCF3F6] text-[#3B8FA3]',
  },
  {
    icon: Palette,
    name: 'Tailwind CSS',
    description:
      'Responsive, pastel-first design system with smooth gradients, crisp typography, and airy editorial layouts.',
    color: 'bg-[#FDE6E9] text-[#D95D7A]',
  },
  {
    icon: Zap,
    name: 'GSAP Animations',
    description:
      'Silky floating gift boxes, scroll-triggered reveals, and gentle page transitions honoring reduced-motion settings.',
    color: 'bg-[#F4E6FC] text-[#9B51C4]',
  },
]

const audiences = [
  'People looking for unforgettable birthday surprises',
  'Couples celebrating anniversaries and milestones',
  'Friends and families searching for meaningful presents',
  'Festival and special-occasion shoppers',
  'Anyone seeking creative, personalized gift inspiration',
]

export default function About() {
  return (
    <main className="min-h-screen bg-[#FFF8F3] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        {/* Hero Banner */}
        <section className="rounded-[2rem] bg-gradient-to-br from-[#FAD6C8] via-[#F7C3C5] to-[#D8ECF7] px-7 py-16 text-center shadow-[0_18px_50px_rgba(95,60,50,0.06)] sm:px-14">
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#8C5B54]">
            <Sparkles size={14} className="text-[#E34B9D]" />
            About GiftGalaxy
          </div>
          <h1 className="mx-auto max-w-3xl font-serif text-4xl font-medium leading-tight text-[#40302D] sm:text-5xl lg:text-6xl">
            Discover the Perfect Gift, Beyond Imagination.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#634D47] sm:text-base">
            GiftGalaxy is a web-based gift recommendation application built to make finding meaningful presents easier, smarter, and more enjoyable. Instead of spending hours scrolling through generic ideas, users explore personalized recommendations through a warm, dreamy, and interactive experience.
          </p>
        </section>

        {/* Tech Stack */}
        <section className="mt-24">
          <SectionHeading
            eyebrow="Built with modern web craft"
            title="Our Technology Stack"
            subtitle="Thoughtful design meets clean frontend engineering to deliver a fast, joyful discovery platform."
            className="mb-12"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {techStack.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.name}
                  className="rounded-3xl border border-[#F2E2DA] bg-white p-8 shadow-sm transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className={`mb-5 flex h-13 w-13 items-center justify-center rounded-2xl ${item.color}`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#40302D]">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#806B65]">{item.description}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Target Users & Future Vision */}
        <section className="mt-24 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#F2E2DA] bg-white p-8 shadow-sm sm:p-10">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1DB] text-[#C98A32]">
              <Users size={22} />
            </div>
            <h2 className="font-serif text-3xl font-medium text-[#40302D]">
              Who GiftGalaxy Is For
            </h2>
            <ul className="mt-6 space-y-3">
              {audiences.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-6 text-[#6E5953]">
                  <Heart size={16} className="mt-1 shrink-0 text-[#E87989]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#F2E2DA] bg-gradient-to-br from-[#FFF4F0] to-[#F3EEFC] p-8 shadow-sm sm:p-10">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#9B51C4] shadow-sm">
              <Sparkles size={22} />
            </div>
            <h2 className="font-serif text-3xl font-medium text-[#40302D]">
              Future Roadmap
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#6E5953]">
              GiftGalaxy is designed to grow into a complete gifting companion — expanding with AI-powered personalized recommendations, user profiles, live product API integrations, side-by-side gift comparison, and direct shopping platform links.
            </p>
            <Button to="/gift-finder" variant="gradient" className="mt-8">
              Try the Gift Finder
              <ArrowRight size={17} />
            </Button>
          </div>
        </section>
      </div>
    </main>
  )
}
