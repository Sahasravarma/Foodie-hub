import { useEffect, useMemo, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import Wishlist from './pages/Wishlist'
import Profile from './pages/Profile'
import { Login, Register } from './pages/Auth'
import { AdminLogin, AdminDashboard } from './pages/Admin'
import { About, Contact, NotFound } from './pages/Static'
import { storage, KEYS } from './utils/storage'
import { initializeData } from './utils/sampleData'

export default function App() {
  const [cart, setCart] = useState(() => storage.get(KEYS.CART, []))
  const [wishlist, setWishlist] = useState(() => storage.get(KEYS.WISHLIST, []))
  const [toast, setToast] = useState('')

  useEffect(() => { initializeData(); setCart(storage.get(KEYS.CART, [])); setWishlist(storage.get(KEYS.WISHLIST, [])) }, [])
  useEffect(() => { storage.set(KEYS.CART, cart) }, [cart])
  useEffect(() => { storage.set(KEYS.WISHLIST, wishlist) }, [wishlist])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(timer)
  }, [toast])

  const addToCart = food => {
    setCart(current => {
      const existing = current.find(item => item.id === food.id)
      return existing ? current.map(item => item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...food, quantity: 1 }]
    })
    setToast(`${food.name} added to cart`)
  }
  const updateQuantity = (id, quantity) => setCart(current => quantity < 1 ? current.filter(item => item.id !== id) : current.map(item => item.id === id ? { ...item, quantity } : item))
  const removeFromCart = id => setCart(current => current.filter(item => item.id !== id))
  const toggleWishlist = food => {
    setWishlist(current => {
      const exists = current.some(item => item.id === food.id)
      setToast(exists ? 'Removed from wishlist' : 'Added to wishlist')
      return exists ? current.filter(item => item.id !== food.id) : [...current, food]
    })
  }
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])
  const shared = { cart, setCart, wishlist, toggleWishlist, addToCart, updateQuantity, removeFromCart, setToast }

  return (
    <>
      <Navbar cartCount={cartCount} />
      {toast && <div className="toast" role="status">{toast}</div>}
      <main>
        <Routes>
          <Route path="/" element={<Home {...shared} />} />
          <Route path="/menu" element={<Menu {...shared} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart {...shared} />} />
          <Route path="/checkout" element={<ProtectedRoute><Checkout {...shared} /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
          <Route path="/wishlist" element={<ProtectedRoute><Wishlist {...shared} /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<ProtectedRoute admin><AdminDashboard /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
