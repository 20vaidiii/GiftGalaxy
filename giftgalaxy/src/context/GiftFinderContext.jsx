import { createContext, useContext, useState } from 'react'

const GiftFinderContext = createContext(null)

const initialPreferences = {
  occasion: '',
  recipient: '',
  interests: [],
  budget: 'All',
}

export function GiftFinderProvider({ children }) {
  const [preferences, setPreferences] = useState(initialPreferences)

  const updatePreference = (key, value) => {
    setPreferences((prev) => ({ ...prev, [key]: value }))
  }

  const toggleInterest = (interest) => {
    setPreferences((prev) => {
      const exists = prev.interests.includes(interest)
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((item) => item !== interest)
          : [...prev.interests, interest],
      }
    })
  }

  const resetPreferences = () => {
    setPreferences(initialPreferences)
  }

  return (
    <GiftFinderContext.Provider
      value={{
        preferences,
        setPreferences,
        updatePreference,
        toggleInterest,
        resetPreferences,
      }}
    >
      {children}
    </GiftFinderContext.Provider>
  )
}

export function useGiftFinder() {
  const ctx = useContext(GiftFinderContext)
  if (!ctx) {
    throw new Error('useGiftFinder must be used within a GiftFinderProvider')
  }
  return ctx
}
