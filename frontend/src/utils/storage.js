export const storage = {
  get(key, fallback = null) {
    try {
      const value = localStorage.getItem(key)
      return value === null ? fallback : JSON.parse(value)
    } catch {
      return fallback
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value))
  },
  update(key, updater, fallback = []) {
    const current = storage.get(key, fallback)
    const next = typeof updater === 'function' ? updater(current) : updater
    storage.set(key, next)
    return next
  },
  remove(key) {
    localStorage.removeItem(key)
  }
}

export const KEYS = {
  USERS: 'foodiehub_users',
  CURRENT_USER: 'foodiehub_current_user',
  FOODS: 'foodiehub_foods',
  CART: 'foodiehub_cart',
  WISHLIST: 'foodiehub_wishlist',
  ORDERS: 'foodiehub_orders',
  ADMIN: 'foodiehub_admin'
}

export async function hashPassword(password, salt = 'foodiehub-demo-salt') {
  const bytes = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('')
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
}

export function makeOrderId() {
  return `FH${Date.now().toString().slice(-8)}${Math.floor(100 + Math.random() * 900)}`
}
