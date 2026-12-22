const isWithinBudget = (price, budget) => {
  if (!budget || budget === 'All') return true
  if (budget === 'under-1000') return price < 1000
  if (budget === '1000-2500') return price >= 1000 && price <= 2500
  if (budget === '2500-5000') return price >= 2500 && price <= 5000
  if (budget === 'over-5000') return price > 5000
  return true
}

const hashString = (str) => {
  let hash = 0
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) % 100000
  }
  return hash
}

export function filterGifts(gifts, filters = {}) {
  const {
    search = '',
    occasion = 'All',
    recipient = 'All',
    category = 'All',
    budget = 'All',
    interests = [],
    sortBy = 'featured',
  } = filters

  const query = search.trim().toLowerCase()

  const filtered = gifts.filter((gift) => {
    if (query) {
      const haystack = [
        gift.title,
        gift.shortDescription,
        gift.category,
        ...(gift.occasions || []),
        ...(gift.recipients || []),
        ...(gift.tags || []),
      ]
        .join(' ')
        .toLowerCase()

      if (!haystack.includes(query)) return false
    }

    if (occasion && occasion !== 'All') {
      const matchOccasion = gift.occasions.some(
        (item) => item.toLowerCase() === occasion.toLowerCase()
      )
      if (!matchOccasion) return false
    }

    if (recipient && recipient !== 'All') {
      const matchRecipient = gift.recipients.some(
        (item) => item.toLowerCase() === recipient.toLowerCase()
      )
      if (!matchRecipient) return false
    }

    if (category && category !== 'All') {
      if (gift.category.toLowerCase() !== category.toLowerCase()) return false
    }

    if (budget && budget !== 'All' && !isWithinBudget(gift.price, budget)) {
      return false
    }

    if (Array.isArray(interests) && interests.length > 0) {
      const matchInterest = interests.some((interest) =>
        gift.tags.some((tag) => tag.toLowerCase() === interest.toLowerCase())
      )
      if (!matchInterest) return false
    }

    return true
  })

  switch (sortBy) {
    case 'price-low':
      return [...filtered].sort((a, b) => a.price - b.price)
    case 'price-high':
      return [...filtered].sort((a, b) => b.price - a.price)
    case 'rating':
      return [...filtered].sort((a, b) => b.rating - a.rating)
    default:
      return [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating)
  }
}

export function getScoredRecommendations(gifts, preferences = {}) {
  const { occasion = '', recipient = '', interests = [], budget = 'All' } = preferences

  const scored = gifts
    .map((gift) => {
      let rawScore = 0
      let maxPossible = 0
      const reasons = []

      if (budget && budget !== 'All') {
        maxPossible += 35
        if (isWithinBudget(gift.price, budget)) {
          rawScore += 35
          reasons.push('Fits your budget')
        } else {
          rawScore -= 25
        }
      }

      if (Array.isArray(interests) && interests.length > 0) {
        const matched = interests.filter(
          (interest) =>
            gift.tags.some((tag) => tag.toLowerCase() === interest.toLowerCase()) ||
            gift.category.toLowerCase().includes(interest.toLowerCase())
        )
        maxPossible += interests.length * 28
        if (matched.length > 0) {
          rawScore += matched.length * 28
          reasons.unshift(`Matches ${matched.join(', ')}`)
        } else {
          rawScore -= 10
        }
      }

      if (occasion && occasion !== 'All') {
        maxPossible += 25
        if (gift.occasions.some((o) => o.toLowerCase() === occasion.toLowerCase())) {
          rawScore += 25
          reasons.push(`Ideal for ${occasion}`)
        }
      }

      if (recipient && recipient !== 'All') {
        maxPossible += 20
        if (gift.recipients.some((r) => r.toLowerCase() === recipient.toLowerCase())) {
          rawScore += 20
          reasons.push(`Loved by ${recipient.toLowerCase()}s`)
        }
      }

      rawScore += ((gift.rating || 4.5) - 4.0) * 6

      const seed = `${occasion}|${recipient}|${[...interests].sort().join(',')}|${budget}|${gift.id}`
      const tieBreaker = hashString(seed) / 100000

      const normalized =
        maxPossible > 0
          ? Math.round((Math.max(0, rawScore) / (maxPossible + 6)) * 100)
          : Math.round(65 + ((gift.rating || 4.5) - 4) * 20)

      return {
        ...gift,
        sortScore: rawScore + tieBreaker,
        matchScore: Math.min(99, Math.max(32, normalized)),
        matchReasons: reasons.length ? reasons : [gift.whyItFits],
      }
    })
    .sort((a, b) => b.sortScore - a.sortScore)

  // Ensure category variety across top picks
  const selected = []
  const categoryCounts = new Map()
  const leftovers = []

  for (const item of scored) {
    const count = categoryCounts.get(item.category) || 0
    if (count < 2 && selected.length < 6) {
      selected.push(item)
      categoryCounts.set(item.category, count + 1)
    } else {
      leftovers.push(item)
    }
  }

  return [...selected, ...leftovers]
}
