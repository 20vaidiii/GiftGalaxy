export function formatPrice(amount, currency = 'INR') {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return ''

  return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getBudgetLabel(price) {
  if (price < 1000) return 'Under ₹1,000'
  if (price <= 2500) return '₹1,000 – ₹2,500'
  if (price <= 5000) return '₹2,500 – ₹5,000'
  return 'Luxury (₹5,000+)'
}
