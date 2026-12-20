import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { storage, KEYS, makeOrderId, formatCurrency } from '../utils/storage'
import { orderApi } from '../services/api'

export default function Checkout({ cart, setCart, setToast }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: user.name, phone: user.phone, address: user.address || '', payment: 'Cash on Delivery' })
  const [error, setError] = useState('')
  const [placing, setPlacing] = useState(false)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const delivery = subtotal >= 499 ? 0 : 49
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })
  const placeOrder = async e => {
    e.preventDefault()
    if (!form.name.trim() || !/^[0-9]{10}$/.test(form.phone) || form.address.trim().length < 10) return setError('Enter a valid name, 10-digit phone and complete delivery address.')
    if (!cart.length) return setError('Your cart is empty.')
    setError(''); setPlacing(true)
    const order = { id: makeOrderId(), userId: user.id, customer: form.name, phone: form.phone, address: form.address, payment: form.payment, items: cart, subtotal, delivery, total: subtotal + delivery, date: new Date().toISOString(), status: 'Pending' }
    try {
      await orderApi.create(order)
    } catch {
      // Local storage remains the source of truth for this browser demo.
    }
    storage.set(KEYS.ORDERS, [...storage.get(KEYS.ORDERS, []), order])
    setCart([]); setToast('Order placed successfully!')
    navigate(`/orders?placed=${order.id}`)
  }
  return (
    <section className="page checkout-page">
      <div className="page-title"><span>FINAL STEP</span><h1>Checkout</h1></div>
      <form className="checkout-layout" onSubmit={placeOrder}>
        <div className="form-panel">
          <h2>Customer & Delivery Details</h2>
          {error && <div className="error-banner">{error}</div>}
          <label>Full Name<input name="name" value={form.name} onChange={update} required /></label>
          <label>Phone Number<input name="phone" value={form.phone} onChange={update} inputMode="numeric" required /></label>
          <label>Delivery Address<textarea name="address" value={form.address} onChange={update} placeholder="House, street, area, city and PIN" required /></label>
          <h2>Payment Method</h2>
          <label className="radio-card"><input type="radio" name="payment" value="Cash on Delivery" checked={form.payment === 'Cash on Delivery'} onChange={update} /><span><b>Cash on Delivery</b><small>Pay when your food arrives</small></span></label>
          <label className="radio-card"><input type="radio" name="payment" value="Simulated Online Payment" checked={form.payment === 'Simulated Online Payment'} onChange={update} /><span><b>Simulated Online Payment</b><small>Demo payment — no real charge</small></span></label>
        </div>
        <aside className="summary"><h2>Your Order</h2>{cart.map(item => <p className="checkout-item" key={item.id}><span>{item.name} × {item.quantity}</span><b>{formatCurrency(item.price * item.quantity)}</b></p>)}<hr /><p><span>Subtotal</span><b>{formatCurrency(subtotal)}</b></p><p><span>Delivery</span><b>{delivery ? formatCurrency(delivery) : 'FREE'}</b></p><p className="total"><span>Total</span><b>{formatCurrency(subtotal + delivery)}</b></p><button className="primary-button" disabled={placing}>{placing ? 'Placing Order...' : 'Place Order'}</button></aside>
      </form>
    </section>
  )
}
