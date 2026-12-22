import { createContext, useContext, useEffect } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { useAuth } from './AuthContext'
import { wishlistAPI } from '../services/api'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useLocalStorage('giftgalaxy_wishlist', [])
  const { isAuthenticated } = useAuth()

  // Sync from backend when user signs in
  useEffect(() => {
    if (!isAuthenticated) return
    let active = true

    wishlistAPI
      .get()
      .then((data) => {
        if (!active || !Array.isArray(data.gifts)) return
        const serverSlugs = data.gifts.map((g) => g.slug || g._id || g.id).filter(Boolean)
        setWishlistIds(serverSlugs)
      })
      .catch(() => {
        // Keep localStorage wishlist when backend is unreachable
      })

    return () => {
      active = false
    }
  }, [isAuthenticated, setWishlistIds])

  const isWishlisted = (id) => wishlistIds.includes(id)

  const toggleWishlist = (id) => {
    const removing = wishlistIds.includes(id)
    setWishlistIds((prev) =>
      removing ? prev.filter((item) => item !== id) : [...prev, id]
    )

    if (isAuthenticated) {
      const request = removing ? wishlistAPI.remove(id) : wishlistAPI.add(id)
      request.catch(() => {
        // Keep optimistic local update if backend is unreachable
      })
    }
  }

  const removeFromWishlist = (id) => {
    setWishlistIds((prev) => prev.filter((item) => item !== id))
    if (isAuthenticated) {
      wishlistAPI.remove(id).catch(() => {})
    }
  }

  const clearWishlist = () => {
    const previous = [...wishlistIds]
    setWishlistIds([])
    if (isAuthenticated) {
      Promise.allSettled(previous.map((id) => wishlistAPI.remove(id)))
    }
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistCount: wishlistIds.length,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return ctx
}
