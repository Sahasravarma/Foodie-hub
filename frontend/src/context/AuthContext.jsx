import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { storage, KEYS, hashPassword } from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.get(KEYS.CURRENT_USER))

  useEffect(() => {
    if (user) storage.set(KEYS.CURRENT_USER, user)
    else storage.remove(KEYS.CURRENT_USER)
  }, [user])

  const register = async ({ name, email, phone, password }) => {
    const users = storage.get(KEYS.USERS, [])
    if (users.some(item => item.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with this email already exists.')
    }
    const account = {
      id: Date.now(),
      name,
      email: email.toLowerCase(),
      phone,
      passwordHash: await hashPassword(password),
      address: '',
      role: 'user',
      createdAt: new Date().toISOString()
    }
    storage.set(KEYS.USERS, [...users, account])
    const sessionUser = { ...account }
    delete sessionUser.passwordHash
    setUser(sessionUser)
    return sessionUser
  }

  const login = async (email, password) => {
    const users = storage.get(KEYS.USERS, [])
    const account = users.find(item => item.email.toLowerCase() === email.toLowerCase())
    if (!account || account.passwordHash !== await hashPassword(password)) {
      throw new Error('Invalid email or password.')
    }
    const sessionUser = { ...account }
    delete sessionUser.passwordHash
    setUser(sessionUser)
    return sessionUser
  }

  const adminLogin = (email, password) => {
    if (email.toLowerCase() !== 'admin@foodiehub.com' || password !== 'admin123') {
      throw new Error('Invalid admin credentials.')
    }
    const admin = { id: 'admin', name: 'FoodieHub Admin', email: 'admin@foodiehub.com', phone: '9999999999', role: 'admin', address: '' }
    setUser(admin)
    return admin
  }

  const updateProfile = updates => {
    const users = storage.get(KEYS.USERS, [])
    const updated = { ...user, ...updates }
    storage.set(KEYS.USERS, users.map(item => item.id === user.id ? { ...item, ...updates } : item))
    setUser(updated)
  }

  const logout = () => setUser(null)
  const value = useMemo(() => ({ user, isAuthenticated: !!user, register, login, adminLogin, logout, updateProfile }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
