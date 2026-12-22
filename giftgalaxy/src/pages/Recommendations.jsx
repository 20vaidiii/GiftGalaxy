import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Sparkles,
  Bot,
  Search,
  RefreshCw,
  Lightbulb,
  MapPin,
  Copy,
  Check,
  Wand2,
} from 'lucide-react'
import { recommendationsAPI } from '../services/api'
import { buildDynamicAdvice } from '../utils/aiGiftAdvisor'
import { formatPrice } from '../utils/formatPrice'
import Button from '../components/Button'

const quickPrompts = [
  'Gift for my friend who loves footwears',
  'Birthday gift for my best friend who loves coffee and art under ₹1000',
  'Romantic anniversary surprise for my partner who loves jewelry over ₹5000',
  'Cozy housewarming gift for parents who love tea and decor',
]

export default function Recommendations() {
  const [searchParams] = useSearchParams()
  const resultsRef = useRef(null)

  const initialCategory = searchParams.get('category') || ''
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get('q') || (initialCategory ? `${initialCategory} gift ideas` : '')
  )
  const [variation, setVariation] = useState(0)
  const [loading, setLoading] = useState(false)
  const [advice, setAdvice] = useState(null)
  const [copiedTitle, setCopiedTitle] = useState('')
  const [validationMsg, setValidationMsg] = useState('')

  const scrollToResults = () => {
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  const runAIExplorer = async (promptText, nextVariation = 0) => {
    const cleaned = (promptText ?? searchQuery).trim()
    if (!cleaned) {
      setValidationMsg('Please type what kind of gift you are looking for.')
      return
    }

    setValidationMsg('')
    setLoading(true)

    const payload = {
      searchQuery: cleaned,
      variation: nextVariation,
    }

    try {
      const data = await recommendationsAPI.generate(payload)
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
      setAdvice(buildDynamicAdvice(payload))
    } finally {
      setLoading(false)
      scrollToResults()
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setVariation(0)
    runAIExplorer(searchQuery, 0)
  }

  const handleQuickPrompt = (promptText) => {
    setSearchQuery(promptText)
    setVariation(0)
    runAIExplorer(promptText, 0)
  }

  const handleRegenerate = () => {
    const next = variation + 1
    setVariation(next)
    runAIExplorer(searchQuery, next)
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
    <main className="min-h-screen bg-[#FFF8F3] pb-24 pt-28 sm:pt-32">
      <section className="mx-auto max-w-5xl px-5 sm:px-10">
        {/* AI Explorer Hero Banner */}
        <div className="mb-10 rounded-[2rem] bg-gradient-to-br from-[#FBE0D5] via-[#F7C5C8] to-[#DCECF7] px-6 py-12 text-center shadow-[0_14px_40px_rgba(95,60,50,0.06)] sm:px-12">
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#8C5B54]">
            <Sparkles size={14} className="text-[#E34B9D]" />
            AI Gift Explorer
          </div>
          <h1 className="font-serif text-4xl font-medium text-[#40302D] sm:text-5xl">
            Ask AI What to Gift
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#6E5751] sm:text-base">
            Describe who you are gifting, their interests, occasion, or budget in your own words — GiftGalaxy AI will instantly suggest unique, personalized gift ideas.
          </p>

          {/* Natural Language Prompt Bar */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-7 flex max-w-2xl flex-col gap-2.5 rounded-3xl border border-white/85 bg-white/95 p-2.5 shadow-lg sm:flex-row sm:items-center sm:rounded-full"
          >
            <div className="flex flex-1 items-center gap-2 pl-2">
              <Bot size={20} className="shrink-0 text-[#B85BD5]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  if (validationMsg) setValidationMsg('')
                }}
                placeholder="e.g., Gift for my friend who loves footwears..."
                className="w-full bg-transparent py-2.5 text-sm text-[#45312D] placeholder-[#A89189] outline-none"
              />
            </div>
            <Button
              type="submit"
              variant="gradient"
              disabled={loading}
              className="shrink-0"
            >
              <Wand2 size={16} />
              {loading ? 'Thinking...' : 'Ask AI'}
            </Button>
          </form>

          {validationMsg && (
            <p className="mt-3 text-xs font-semibold text-[#A22F4A]">{validationMsg}</p>
          )}

          {/* Quick Prompt Pills */}
          <div className="mx-auto mt-5 flex max-w-3xl flex-wrap items-center justify-center gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleQuickPrompt(prompt)}
                className="rounded-full border border-white/80 bg-white/75 px-3.5 py-1.5 text-xs font-medium text-[#604842] transition-all hover:bg-white hover:text-[#D95D7A]"
              >
                “{prompt}”
              </button>
            ))}
          </div>
        </div>

        {/* AI Response Area ONLY */}
        <div ref={resultsRef} className="scroll-mt-28">
          {loading && !advice && (
            <div className="rounded-[2rem] border border-[#F2E2DA] bg-white px-6 py-14 text-center shadow-sm">
              <Bot size={30} className="mx-auto mb-3 animate-bounce text-[#B85BD5]" />
              <p className="font-serif text-2xl text-[#40302D]">
                GiftGalaxy AI is thinking of great ideas...
              </p>
            </div>
          )}

          {advice && (
            <div>
              <div className="mb-8 rounded-[2rem] border border-[#F0D7CD] bg-gradient-to-br from-[#FFF4F0] via-white to-[#F2ECFD] p-6 shadow-[0_14px_38px_rgba(184,91,213,0.09)] sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F15B70] to-[#B85BD5] text-white shadow-md">
                      <Bot size={24} />
                    </div>
                    <div>
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <span className="font-serif text-xl font-medium text-[#40302D]">
                          GiftGalaxy AI recommends...
                        </span>
                        <span className="rounded-full bg-[#F4E6FC] px-3 py-0.5 text-[11px] font-semibold text-[#8E39AC]">
                          {advice.mode === 'gemini-ai'
                            ? 'Live Gemini AI'
                            : 'Smart Gift Advisor'}
                        </span>
                      </div>
                      <p className="text-sm leading-7 text-[#634C47]">
                        {advice.advisorSummary}
                      </p>
                    </div>
                  </div>

                  <Button
                    variant="gradient"
                    size="sm"
                    disabled={loading}
                    onClick={handleRegenerate}
                    className="shrink-0"
                  >
                    <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                    Fresh Ideas
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {advice.suggestions.map((idea, index) => (
                  <article
                    key={`${idea.title}-${index}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F2E2DA] bg-white shadow-[0_10px_30px_rgba(95,60,50,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(217,120,130,0.14)]"
                  >
                    {idea.image && (
                      <div className="relative h-56 w-full overflow-hidden bg-[#FBEFE9]">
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
                      {!idea.image && (
                        <div className="mb-3 flex items-start justify-between gap-3">
                          <span className="rounded-full bg-[#DCF3F6] px-3 py-1 text-[11px] font-semibold text-[#2F7C8F]">
                            {idea.category}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F15B70] to-[#B85BD5] px-3 py-1 text-[11px] font-semibold text-white">
                            <Sparkles size={11} />
                            {idea.matchScore}% Match
                          </span>
                        </div>
                      )}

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
      </section>
    </main>
  )
}
