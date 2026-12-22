import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  RotateCcw,
  Check,
  Gift,
  RefreshCw,
  MapPin,
  Lightbulb,
  Bot,
  Search,
  Copy,
  Wand2,
  Send,
  Heart,
  Users,
  Briefcase,
  Home,
  Cake,
  Gem,
  GraduationCap,
  PartyPopper,
  Palette,
  Headphones,
  Coffee,
  Plane,
  Flame,
  Flower2,
  BookOpen,
  Music,
  Lamp,
  ShoppingBag,
  Footprints,
  Dumbbell,
  Cookie,
  Wallet,
} from 'lucide-react'
import {
  allOccasions,
  allInterests,
  budgetRanges,
} from '../data/occasions'
import { useGiftFinder } from '../context/GiftFinderContext'
import { recommendationsAPI } from '../services/api'
import { buildDynamicAdvice } from '../utils/aiGiftAdvisor'
import { formatPrice } from '../utils/formatPrice'
import { gsap, prefersReducedMotion } from '../animations/gsapConfig'
import Button from '../components/Button'

const steps = [
  { id: 0, label: 'Occasion', subtitle: 'What are we celebrating?' },
  { id: 1, label: 'Recipient', subtitle: 'Who is the lucky person?' },
  { id: 2, label: 'Interests', subtitle: 'What makes them smile?' },
  { id: 3, label: 'Budget & Vibe', subtitle: 'Fine-tune for AI magic' },
]

const occasionCards = [
  { name: 'Birthday', hint: 'Joyful & personal', icon: Cake, tint: 'bg-[#FDE6E9] text-[#D95D7A]' },
  { name: 'Anniversary', hint: 'Romantic keepsakes', icon: Heart, tint: 'bg-[#F9E3F3] text-[#C24B9B]' },
  { name: 'Wedding', hint: 'Timeless elegance', icon: Gem, tint: 'bg-[#FFF3D8] text-[#B88326]' },
  { name: 'Graduation', hint: 'Proud milestones', icon: GraduationCap, tint: 'bg-[#DCF3F6] text-[#2F7C8F]' },
  { name: "Valentine's Day", hint: 'Made with love', icon: Sparkles, tint: 'bg-[#FDE4EA] text-[#D4486D]' },
  { name: 'Festival', hint: 'Warm & festive', icon: PartyPopper, tint: 'bg-[#F4E6FC] text-[#8E39AC]' },
  { name: 'Housewarming', hint: 'Cozy new beginnings', icon: Home, tint: 'bg-[#E2F5EF] text-[#2E8570]' },
  { name: 'Just Because', hint: 'Sweet surprise', icon: Gift, tint: 'bg-[#FCEEE4] text-[#C26A46]' },
]

const recipientCards = [
  { name: 'Partner', hint: 'Girlfriend, boyfriend, spouse', icon: Heart, tint: 'bg-[#FDE6E9] text-[#D95D7A]' },
  { name: 'Friend', hint: 'Bestie, roommate, buddy', icon: Sparkles, tint: 'bg-[#DCF3F6] text-[#2F7C8F]' },
  { name: 'Parents', hint: 'Mom, dad, elders', icon: Home, tint: 'bg-[#FFF3D8] text-[#B88326]' },
  { name: 'Sibling', hint: 'Sister or brother', icon: PartyPopper, tint: 'bg-[#F4E6FC] text-[#8E39AC]' },
  { name: 'Family', hint: 'Cousins, relatives, home', icon: Users, tint: 'bg-[#E2F5EF] text-[#2E8570]' },
  { name: 'Colleague', hint: 'Coworker, mentor, team', icon: Briefcase, tint: 'bg-[#ECE8FA] text-[#6352B8]' },
]

const interestIconMap = {
  Art: { icon: Palette, color: 'text-[#D95D7A] bg-[#FDE6E9]' },
  Tech: { icon: Headphones, color: 'text-[#2F7C8F] bg-[#DCF3F6]' },
  Coffee: { icon: Coffee, color: 'text-[#B86A42] bg-[#FCEAE0]' },
  Travel: { icon: Plane, color: 'text-[#3F7EB8] bg-[#E3F0FC]' },
  Cozy: { icon: Flame, color: 'text-[#C47C30] bg-[#FFF1DB]' },
  Wellness: { icon: Flower2, color: 'text-[#9B51C4] bg-[#F4E6FC]' },
  Books: { icon: BookOpen, color: 'text-[#6859B8] bg-[#ECE8FA]' },
  Music: { icon: Music, color: 'text-[#C24B9B] bg-[#F9E3F3]' },
  Decor: { icon: Lamp, color: 'text-[#2E8570] bg-[#E2F5EF]' },
  Personalized: { icon: Sparkles, color: 'text-[#D4486D] bg-[#FDE4EA]' },
  Gourmet: { icon: Cookie, color: 'text-[#B86D36] bg-[#FDEEE1]' },
  Jewelry: { icon: Gem, color: 'text-[#B88326] bg-[#FFF4D6]' },
  Footwear: { icon: Footprints, color: 'text-[#3B8FA3] bg-[#E0F4F7]' },
  Fashion: { icon: ShoppingBag, color: 'text-[#C94D7A] bg-[#FDE6EE]' },
  Fitness: { icon: Dumbbell, color: 'text-[#3D8E6E] bg-[#E2F5EC]' },
}

const budgetHints = {
  All: 'Best mix across every price range',
  'under-1000': 'Thoughtful pocket-friendly picks',
  '1000-2500': 'Sweet spot for standout gifts',
  '2500-5000': 'Elevated & memorable surprises',
  'over-5000': 'Show-stopping luxury gifts',
}

const quickVibes = [
  'Pastel aesthetic',
  'Minimalist & classy',
  'Handmade feel',
  'Useful every day',
  'Cute & playful',
  'Luxury unboxing',
]

const refineChips = [
  'Make them more budget-friendly',
  'Suggest something personalized',
  'Focus on trendy & aesthetic picks',
  'Include cozy & relaxing gifts',
]

const thinkingMessages = [
  'Reading their personality & occasion...',
  'Matching interests with your budget...',
  'Curating unique ideas with photos...',
  'Adding personalization tips...',
]

export default function GiftFinder() {
  const [searchParams] = useSearchParams()
  const stepPanelRef = useRef(null)
  const resultsRef = useRef(null)

  const {
    preferences,
    updatePreference,
    toggleInterest,
    resetPreferences,
  } = useGiftFinder()

  const [step, setStep] = useState(0)
  const [customNote, setCustomNote] = useState('')
  const [followUp, setFollowUp] = useState('')
  const [variation, setVariation] = useState(0)
  const [showResults, setShowResults] = useState(false)
  const [loadingResults, setLoadingResults] = useState(false)
  const [thinkingIdx, setThinkingIdx] = useState(0)
  const [advice, setAdvice] = useState(null)
  const [copiedTitle, setCopiedTitle] = useState('')

  useEffect(() => {
    const paramOcc = searchParams.get('occasion')
    if (paramOcc && allOccasions.includes(paramOcc)) {
      updatePreference('occasion', paramOcc)
      setStep(1)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  // Animate step transitions smoothly
  useEffect(() => {
    if (showResults || prefersReducedMotion() || !stepPanelRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stepPanelRef.current,
        { opacity: 0.7, y: 14 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', clearProps: 'transform,opacity' }
      )
    }, stepPanelRef)
    return () => ctx.revert()
  }, [step, showResults])

  // Cycle AI thinking phrases while loading
  useEffect(() => {
    if (!loadingResults) return
    const timer = setInterval(() => {
      setThinkingIdx((i) => (i + 1) % thinkingMessages.length)
    }, 900)
    return () => clearInterval(timer)
  }, [loadingResults])

  const completionScore = [
    Boolean(preferences.occasion),
    Boolean(preferences.recipient),
    preferences.interests.length > 0,
    preferences.budget !== 'All' || customNote.trim().length > 0,
  ].filter(Boolean).length

  const appendVibe = (vibe) => {
    setCustomNote((prev) => {
      if (prev.toLowerCase().includes(vibe.toLowerCase())) return prev
      return prev.trim() ? `${prev.trim()}, ${vibe}` : vibe
    })
  }

  const fetchAdvice = async ({ nextVariation = 0, extraInstruction = '' } = {}) => {
    setLoadingResults(true)
    setThinkingIdx(0)
    setShowResults(true)

    const combinedNote = [customNote.trim(), extraInstruction.trim()]
      .filter(Boolean)
      .join(' | ')

    const payload = {
      ...preferences,
      customNote: combinedNote,
      searchQuery: extraInstruction.trim(),
      variation: nextVariation,
    }

    try {
      const [data] = await Promise.all([
        recommendationsAPI.generate(payload),
        new Promise((resolve) => setTimeout(resolve, 650)),
      ])
      if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
        setAdvice({
          advisorSummary: data.advisorSummary,
          suggestions: data.suggestions,
          mode: data.mode || 'smart-advisor',
        })
      } else {
        setAdvice(buildDynamicAdvice(payload))
      }
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 450))
      setAdvice(buildDynamicAdvice(payload))
    } finally {
      setLoadingResults(false)
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
    }
  }

  const handleRevealMatches = () => {
    setVariation(0)
    fetchAdvice({ nextVariation: 0 })
  }

  const handleRegenerate = () => {
    const next = variation + 1
    setVariation(next)
    fetchAdvice({ nextVariation: next, extraInstruction: followUp })
  }

  const handleRefineSubmit = (e) => {
    e.preventDefault()
    if (!followUp.trim()) return
    const next = variation + 1
    setVariation(next)
    fetchAdvice({ nextVariation: next, extraInstruction: followUp })
    setFollowUp('')
  }

  const handleRefineChip = (chip) => {
    const next = variation + 1
    setVariation(next)
    fetchAdvice({ nextVariation: next, extraInstruction: chip })
  }

  const handleRestart = () => {
    resetPreferences()
    setCustomNote('')
    setFollowUp('')
    setVariation(0)
    setAdvice(null)
    setStep(0)
    setShowResults(false)
  }

  const handleCopyIdea = async (idea) => {
    try {
      await navigator.clipboard.writeText(
        `${idea.title} (Est. ${formatPrice(idea.estimatedPrice)}) — ${idea.reason} Tip: ${idea.personalizationTip}`
      )
      setCopiedTitle(idea.title)
      setTimeout(() => setCopiedTitle(''), 2000)
    } catch {
      setCopiedTitle('')
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#FDECE6] via-[#FFF8F3] to-[#ECF6FB] pb-24 pt-28 sm:pt-32">
      {/* Dreamy background glows */}
      <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-[#F8C6D0]/35 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-40 h-96 w-96 rounded-full bg-[#D8C6F8]/35 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-10">
        {/* Heading */}
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#8E5673] shadow-sm backdrop-blur">
            <Sparkles size={14} className="text-[#E34B9D]" />
            GiftGalaxy AI Studio
          </div>
          <h1 className="font-serif text-4xl font-medium text-[#40302D] sm:text-5xl">
            {showResults
              ? 'Your AI-Curated Gift Picks'
              : 'Craft the Perfect Gift with AI'}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#7A645E] sm:text-base">
            {showResults
              ? 'Tailored suggestions with photos, personalization tips, and a live AI bar to refine them until they feel just right.'
              : 'Answer a few dreamy visual prompts and watch our AI build a personalized gift brief with unique, photo-rich suggestions.'}
          </p>
        </div>

        {!showResults ? (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* LEFT: Interactive Wizard */}
            <div className="rounded-[2rem] border border-white/90 bg-white/92 p-6 shadow-[0_22px_55px_rgba(95,60,50,0.08)] backdrop-blur-xl sm:p-9 lg:col-span-8">
              {/* Step Pills */}
              <div className="mb-8 flex flex-wrap gap-2">
                {steps.map((s) => {
                  const active = s.id === step
                  const done = s.id < step
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setStep(s.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                        active
                          ? 'bg-gradient-to-r from-[#F15B70] to-[#B85BD5] text-white shadow-md'
                          : done
                          ? 'bg-[#FDECEF] text-[#C84E68]'
                          : 'bg-[#F8EFEA] text-[#806B65] hover:bg-[#F3E4DC]'
                      }`}
                    >
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/25 text-[10px]">
                        {done ? <Check size={11} /> : s.id + 1}
                      </span>
                      {s.label}
                    </button>
                  )
                })}
              </div>

              {/* Animated Step Body */}
              <div ref={stepPanelRef} className="min-h-[340px]">
                {step === 0 && (
                  <div>
                    <h2 className="font-serif text-3xl font-medium text-[#40302D]">
                      What’s the occasion?
                    </h2>
                    <p className="mt-1.5 text-sm text-[#8A7770]">
                      Pick the celebration so AI matches the right emotional tone.
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {occasionCards.map((item) => {
                        const Icon = item.icon
                        const active = preferences.occasion === item.name
                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => updatePreference('occasion', item.name)}
                            className={`group flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all duration-300 ${
                              active
                                ? 'border-[#E87989] bg-[#FFF2EE] shadow-[0_8px_22px_rgba(232,121,137,0.16)]'
                                : 'border-[#F3E5DE] bg-[#FFFAF7] hover:-translate-y-0.5 hover:border-[#E8C2BA]'
                            }`}
                          >
                            <div
                              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform group-hover:scale-105 ${item.tint}`}
                            >
                              <Icon size={22} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-semibold text-[#45312D]">{item.name}</p>
                              <p className="text-xs text-[#8A7770]">{item.hint}</p>
                            </div>
                            {active && (
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E87989] text-white">
                                <Check size={14} />
                              </span>
                            )}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <h2 className="font-serif text-3xl font-medium text-[#40302D]">
                      Who is this gift for?
                    </h2>
                    <p className="mt-1.5 text-sm text-[#8A7770]">
                      Knowing your bond helps AI balance sentiment and practicality.
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {recipientCards.map((item) => {
                        const Icon = item.icon
                        const active = preferences.recipient === item.name
                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => updatePreference('recipient', item.name)}
                            className={`group flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all duration-300 ${
                              active
                                ? 'border-[#4B9DB1] bg-[#EDF8FA] shadow-[0_8px_22px_rgba(75,157,177,0.16)]'
                                : 'border-[#F3E5DE] bg-[#FFFAF7] hover:-translate-y-0.5 hover:border-[#A4CFD9]'
                            }`}
                          >
                            <div
                              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform group-hover:scale-105 ${item.tint}`}
                            >
                              <Icon size={22} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-semibold text-[#45312D]">{item.name}</p>
                              <p className="text-xs text-[#8A7770]">{item.hint}</p>
                            </div>
                            {active && (
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4B9DB1] text-white">
                                <Check size={14} />
                              </span>
                            )}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="font-serif text-3xl font-medium text-[#40302D]">
                      What do they love?
                    </h2>
                    <p className="mt-1.5 text-sm text-[#8A7770]">
                      Tap one or more interests — the more you pick, the smarter the AI gets.
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {allInterests.map((interest) => {
                        const meta = interestIconMap[interest] || {
                          icon: Sparkles,
                          color: 'text-[#B85BD5] bg-[#F4E6FC]',
                        }
                        const Icon = meta.icon
                        const active = preferences.interests.includes(interest)
                        return (
                          <button
                            key={interest}
                            type="button"
                            onClick={() => toggleInterest(interest)}
                            className={`flex items-center gap-3 rounded-2xl border-2 px-3.5 py-3 text-left text-sm font-semibold transition-all duration-300 ${
                              active
                                ? 'border-[#B85BD5] bg-[#F6ECFC] text-[#7D2E9B] shadow-sm'
                                : 'border-[#F3E5DE] bg-[#FFFAF7] text-[#5E4842] hover:border-[#D4A7E5]'
                            }`}
                          >
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${meta.color}`}
                            >
                              <Icon size={17} />
                            </span>
                            <span className="truncate">{interest}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h2 className="font-serif text-3xl font-medium text-[#40302D]">
                      Budget & personal vibe
                    </h2>
                    <p className="mt-1.5 text-sm text-[#8A7770]">
                      Choose your budget and optionally tell AI a little secret about their taste.
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {budgetRanges.map((range) => {
                        const active = preferences.budget === range.id
                        return (
                          <button
                            key={range.id}
                            type="button"
                            onClick={() => updatePreference('budget', range.id)}
                            className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition-all ${
                              active
                                ? 'border-[#D6A34B] bg-[#FFF8E8] shadow-sm'
                                : 'border-[#F3E5DE] bg-[#FFFAF7] hover:border-[#E8CB92]'
                            }`}
                          >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0CF] text-[#B88326]">
                              <Wallet size={18} />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-[#45312D]">{range.label}</p>
                              <p className="text-[11px] text-[#8A7770]">
                                {budgetHints[range.id]}
                              </p>
                            </div>
                            {active && <Check size={16} className="text-[#B88326]" />}
                          </button>
                        )
                      })}
                    </div>

                    <div className="mt-6">
                      <span className="mb-2 block text-xs font-semibold text-[#6E5751]">
                        Quick vibe tags (tap to add)
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {quickVibes.map((vibe) => (
                          <button
                            key={vibe}
                            type="button"
                            onClick={() => appendVibe(vibe)}
                            className="rounded-full border border-[#EBD8D0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#6C544D] transition hover:border-[#E87989] hover:text-[#D95D7A]"
                          >
                            + {vibe}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="mt-5 block">
                      <span className="mb-2 block text-xs font-semibold text-[#6E5751]">
                        Extra hint for GiftGalaxy AI (optional)
                      </span>
                      <textarea
                        rows={2}
                        value={customNote}
                        onChange={(e) => setCustomNote(e.target.value)}
                        placeholder="e.g., Loves pastel lavender, obsessed with white sneakers, avoids perfumes..."
                        className="w-full resize-none rounded-2xl border border-[#EBD8D0] bg-[#FFFAF7] px-4 py-3 text-sm text-[#45312D] placeholder-[#A89189] outline-none focus:border-[#E87989]"
                      />
                    </label>
                  </div>
                )}
              </div>

              {/* Navigation Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#F4E6DF] pt-6">
                <Button
                  variant="secondary"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                >
                  <ArrowLeft size={16} />
                  Back
                </Button>

                {step < steps.length - 1 ? (
                  <Button variant="gradient" onClick={() => setStep((s) => s + 1)}>
                    Continue
                    <ArrowRight size={16} />
                  </Button>
                ) : (
                  <Button variant="gradient" size="lg" onClick={handleRevealMatches}>
                    <Wand2 size={17} />
                    Ask AI Gift Advisor
                  </Button>
                )}
              </div>
            </div>

            {/* RIGHT: Live AI Brief Sidebar */}
            <aside className="rounded-[2rem] border border-white/90 bg-gradient-to-br from-[#FFF6F2] via-white to-[#F3ECFD] p-6 shadow-[0_20px_48px_rgba(184,91,213,0.09)] lg:sticky lg:top-28 lg:col-span-4">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F15B70] to-[#B85BD5] text-white shadow-md">
                  <Bot size={22} />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#40302D]">
                    AI Gift Brief
                  </h3>
                  <p className="text-xs text-[#8A7770]">Live preview as you choose</p>
                </div>
              </div>

              {/* Progress meter */}
              <div className="mb-6">
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#7A635C]">
                  <span>Personalization power</span>
                  <span>{Math.round((completionScore / 4) * 100)}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#F1E2DC]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#F15B70] via-[#E34B9D] to-[#428ED0] transition-all duration-500"
                    style={{ width: `${Math.max(12, (completionScore / 4) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="rounded-2xl bg-white/90 p-3.5 shadow-sm">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#A48E86]">
                    Occasion
                  </p>
                  <p className="mt-0.5 font-semibold text-[#45312D]">
                    {preferences.occasion || 'Not picked yet'}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/90 p-3.5 shadow-sm">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#A48E86]">
                    Recipient
                  </p>
                  <p className="mt-0.5 font-semibold text-[#45312D]">
                    {preferences.recipient || 'Not picked yet'}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/90 p-3.5 shadow-sm">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#A48E86]">
                    Interests
                  </p>
                  {preferences.interests.length > 0 ? (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {preferences.interests.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F4E6FC] px-2.5 py-0.5 text-[11px] font-semibold text-[#8E39AC]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-0.5 font-semibold text-[#45312D]">Pick favorites</p>
                  )}
                </div>

                <div className="rounded-2xl bg-white/90 p-3.5 shadow-sm">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#A48E86]">
                    Budget
                  </p>
                  <p className="mt-0.5 font-semibold text-[#45312D]">
                    {budgetRanges.find((b) => b.id === preferences.budget)?.label || 'Any Budget'}
                  </p>
                </div>
              </div>

              <Button
                variant="gradient"
                className="mt-6 w-full"
                onClick={handleRevealMatches}
              >
                <Sparkles size={16} />
                Generate AI Ideas Now
              </Button>
            </aside>
          </div>
        ) : loadingResults ? (
          /* Animated AI Thinking State */
          <div className="mx-auto max-w-2xl rounded-[2rem] border border-white/90 bg-white/92 px-8 py-20 text-center shadow-[0_24px_60px_rgba(184,91,213,0.12)]">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#F15B70] via-[#E34B9D] to-[#428ED0] text-white shadow-xl animate-pulse">
              <Bot size={38} />
            </div>
            <h2 className="font-serif text-3xl font-medium text-[#40302D]">
              Crafting Personalized Gifts...
            </h2>
            <p className="mt-3 text-sm font-medium text-[#8E39AC]">
              {thinkingMessages[thinkingIdx]}
            </p>
            <div className="mx-auto mt-6 flex max-w-[200px] justify-center gap-2">
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#F15B70] to-[#B85BD5] animate-bounce"
                  style={{ animationDelay: `${dot * 150}ms` }}
                />
              ))}
            </div>
          </div>
        ) : (
          <div ref={resultsRef} className="scroll-mt-28">
            {/* AI Summary + Follow-Up Chat Refine Bar */}
            {advice && (
              <div className="mb-9 rounded-[2rem] border border-white/90 bg-gradient-to-br from-[#FFF4F0] via-white to-[#F2ECFD] p-6 shadow-[0_18px_45px_rgba(184,91,213,0.1)] sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F15B70] to-[#B85BD5] text-white shadow-lg">
                    <Bot size={28} />
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="font-serif text-2xl font-medium text-[#40302D]">
                        GiftGalaxy AI says...
                      </span>
                      <span className="rounded-full bg-[#F4E6FC] px-3 py-0.5 text-[11px] font-semibold text-[#8E39AC]">
                        {advice.mode === 'gemini-ai' ? 'Live Gemini AI' : 'Smart AI Advisor'}
                      </span>
                    </div>
                    <p className="text-sm leading-7 text-[#5E4943] sm:text-base">
                      {advice.advisorSummary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
                      {preferences.occasion && (
                        <span className="rounded-full bg-[#FDE6E9] px-3 py-1 text-[#C84E68]">
                          {preferences.occasion}
                        </span>
                      )}
                      {preferences.recipient && (
                        <span className="rounded-full bg-[#DCF3F6] px-3 py-1 text-[#2F7C8F]">
                          For {preferences.recipient}
                        </span>
                      )}
                      {preferences.interests.map((interest) => (
                        <span
                          key={interest}
                          className="rounded-full bg-[#F4E6FC] px-3 py-1 text-[#8E39AC]"
                        >
                          {interest}
                        </span>
                      ))}
                      {preferences.budget !== 'All' && (
                        <span className="rounded-full bg-[#FFF1DB] px-3 py-1 text-[#9A6F21]">
                          {budgetRanges.find((b) => b.id === preferences.budget)?.label}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Follow-Up AI Refine Bar */}
                <form
                  onSubmit={handleRefineSubmit}
                  className="mt-6 flex flex-col gap-2.5 rounded-3xl border border-[#EDD8F5] bg-white p-2 shadow-sm sm:flex-row sm:items-center sm:rounded-full"
                >
                  <div className="flex flex-1 items-center gap-2 pl-3">
                    <Sparkles size={17} className="shrink-0 text-[#B85BD5]" />
                    <input
                      type="text"
                      value={followUp}
                      onChange={(e) => setFollowUp(e.target.value)}
                      placeholder="Ask AI to refine (e.g., 'show sneaker gifts', 'make it cheaper', 'more romantic')..."
                      className="w-full bg-transparent py-2 text-sm text-[#45312D] placeholder-[#A89189] outline-none"
                    />
                  </div>
                  <Button type="submit" variant="gradient" size="sm" className="shrink-0">
                    <Send size={14} />
                    Refine
                  </Button>
                </form>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {refineChips.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => handleRefineChip(chip)}
                        className="rounded-full border border-[#EDDCD4] bg-white/80 px-3 py-1 text-[11px] font-medium text-[#6C544D] transition hover:border-[#B85BD5] hover:text-[#8E39AC]"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button variant="secondary" size="sm" onClick={handleRegenerate}>
                      <RefreshCw size={13} />
                      Fresh Ideas
                    </Button>
                    <Button variant="secondary" size="sm" onClick={() => setShowResults(false)}>
                      Edit Choices
                    </Button>
                    <Button variant="ghost" size="sm" onClick={handleRestart}>
                      <RotateCcw size={13} />
                      Start Over
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Photo-Rich AI Gift Cards */}
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
              {advice?.suggestions?.map((idea, index) => (
                <article
                  key={`${idea.title}-${index}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F2E2DA] bg-white shadow-[0_12px_32px_rgba(95,60,50,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_42px_rgba(217,120,130,0.16)]"
                >
                  {idea.image && (
                    <div className="relative h-60 w-full overflow-hidden bg-[#FBEFE9]">
                      <img
                        src={idea.image}
                        alt={idea.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/30 to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#2F7C8F] shadow-sm backdrop-blur-sm">
                        {idea.category}
                      </span>
                      <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F15B70] to-[#B85BD5] px-3 py-1 text-[11px] font-semibold text-white shadow-md">
                        <Sparkles size={11} />
                        {idea.matchScore}% Match
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-2xl font-medium leading-snug text-[#40302D]">
                      {idea.title}
                    </h3>

                    <p className="mt-2 text-lg font-bold text-[#D95D7A]">
                      Est. {formatPrice(idea.estimatedPrice)}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-[#6E5953]">{idea.reason}</p>

                    <div className="mt-4 space-y-2.5 rounded-2xl bg-[#FFF7F3] p-4 text-xs leading-5 text-[#6E524B]">
                      <p className="flex items-start gap-2">
                        <Lightbulb size={15} className="mt-0.5 shrink-0 text-[#D6A34B]" />
                        <span>
                          <strong>Personalization tip:</strong> {idea.personalizationTip}
                        </span>
                      </p>
                      <p className="flex items-start gap-2">
                        <MapPin size={15} className="mt-0.5 shrink-0 text-[#4B9DB1]" />
                        <span>
                          <strong>Where to find:</strong> {idea.whereToFind}
                        </span>
                      </p>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
                      <a
                        href={`https://www.google.com/search?q=${encodeURIComponent(`${idea.title} gift India`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#E87989] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#D96578]"
                      >
                        <Search size={14} />
                        Search This Gift
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyIdea(idea)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E8CFC5] bg-white px-4 py-2.5 text-xs font-semibold text-[#604842] transition-all hover:border-[#E87989]"
                      >
                        {copiedTitle === idea.title ? (
                          <>
                            <Check size={14} className="text-[#3D9884]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={14} />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
