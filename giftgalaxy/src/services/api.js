const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api'

const getToken = () => {
  try {
    return window.localStorage.getItem('giftgalaxy_token')
  } catch {
    return null
  }
}

async function request(path, options = {}) {
  const token = getToken()
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`)
  }

  return data
}

export const authAPI = {
  register: (payload) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  getProfile: () => request('/auth/profile'),
  updateProfile: (payload) =>
    request('/auth/profile', { method: 'PUT', body: JSON.stringify(payload) }),
}

export const giftsAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString()
    return request(`/gifts${query ? `?${query}` : ''}`)
  },
  getById: (id) => request(`/gifts/${encodeURIComponent(id)}`),
}

export const recommendationsAPI = {
  generate: (preferences) =>
    request('/recommendations', {
      method: 'POST',
      body: JSON.stringify(preferences),
    }),
  getHistory: () => request('/recommendations/history'),
}

export const wishlistAPI = {
  get: () => request('/wishlist'),
  add: (giftId) =>
    request('/wishlist', { method: 'POST', body: JSON.stringify({ giftId }) }),
  remove: (giftId) =>
    request(`/wishlist/${encodeURIComponent(giftId)}`, { method: 'DELETE' }),
}

export const adminAPI = {
  getStats: () => request('/admin/stats'),
  createGift: (payload) =>
    request('/admin/gifts', { method: 'POST', body: JSON.stringify(payload) }),
  updateGift: (id, payload) =>
    request(`/admin/gifts/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteGift: (id) =>
    request(`/admin/gifts/${encodeURIComponent(id)}`, { method: 'DELETE' }),
}

export const contactAPI = {
  submit: (payload) =>
    request('/contact', { method: 'POST', body: JSON.stringify(payload) }),
  getMessages: () => request('/contact'),
  deleteMessage: (id) =>
    request(`/contact/${encodeURIComponent(id)}`, { method: 'DELETE' }),
}
