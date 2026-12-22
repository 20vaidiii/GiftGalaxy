import { createContext, useContext, useEffect, useState } from 'react'
import { authAPI } from '../services/api'

const AuthContext = createContext(null)
const TOKEN_KEY = 'giftgalaxy_token'

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    try {
      return window.localStorage.getItem(TOKEN_KEY)
    } catch {
      return null
    }
  })
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(token))

  useEffect(() => {
    let active = true
    if (!token) {
      setLoading(false)
      return
    }

    authAPI
      .getProfile()
      .then((data) => {
        if (active) setUser(data.user)
      })
      .catch(() => {
        if (active) {
          setToken(null)
          setUser(null)
          try {
            window.localStorage.removeItem(TOKEN_KEY)
          } catch {
            // ignore
          }
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [token])

  const persistAuth = (newToken, newUser) => {
    setToken(newToken)
    setUser(newUser)
    try {
      window.localStorage.setItem(TOKEN_KEY, newToken)
    } catch {
      // ignore
    }
  }

  const login = async (credentials) => {
    const data = await authAPI.login(credentials)
    persistAuth(data.token, data.user)
    return data.user
  }

  const register = async (payload) => {
    const data = await authAPI.register(payload)
    // Do not auto-login after registration; user should sign in on /login
    return data
  }

  const updateProfile = async (payload) => {
    const data = await authAPI.updateProfile(payload)
    setUser(data.user)
    return data.user
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    try {
      window.localStorage.removeItem(TOKEN_KEY)
    } catch {
      // ignore
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        login,
        register,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return ctx
}
