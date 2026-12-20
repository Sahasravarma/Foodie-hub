import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { storage, KEYS, formatCurrency } from '../utils/storage'

export function AdminLogin() {
  const { user, adminLogin } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  if (user?.role === 'admin') return <Navigate to="/admin/dashboard" replace />
  const submit = e => {
    e.preventDefault(); setError('')
    try { adminLogin(form.email, form.password); navigate('/admin/dashboard') } catch (err) { setError(err.message) }
  }
  return <section className="admin-login"><form className="auth-form" onSubmit={submit}><h1>Admin Login</h1><p>Demonstration role-based access</p>{error && <div className="error-banner">{error}</div>}<label>Email<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></label><label>Password<input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required /></label><button className="primary-button">Login to Dashboard</button><small>Demo: admin@foodiehub.com / admin123</small><div className="demo-warning">LocalStorage admin access is a demonstration only and is not production-grade security.</div></form></section>
}

export function AdminDashboard() {
  const [foods, setFoods] = useState(() => storage.get(KEYS.FOODS, []))
  const [orders, setOrders] = useState(() => storage.get(KEYS.ORDERS, []))
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyFood())
  const users = storage.get(KEYS.USERS, [])
  const sales = orders.reduce((sum, order) => sum + order.total, 0)
  const stats = useMemo(() => [['Users', users.length, '👥'], ['Food Items', foods.length, '🍽️'], ['Orders', orders.length, '📦'], ['Sales', formatCurrency(sales), '💰']], [users.length, foods.length, orders.length, sales])
  const saveFood = e => {
    e.preventDefault()
    const item = { ...form, id: editing || Date.now(), price: Number(form.price), rating: Number(form.rating) }
    const next = editing ? foods.map(food => food.id === editing ? item : food) : [...foods, item]
    setFoods(next); storage.set(KEYS.FOODS, next); setEditing(null); setForm(emptyFood())
  }
  const edit = food => { setEditing(food.id); setForm(food) }
  const remove = id => { const next = foods.filter(food => food.id !== id); setFoods(next); storage.set(KEYS.FOODS, next) }
  const updateStatus = (id, status) => { const next = orders.map(order => order.id === id ? { ...order, status } : order); setOrders(next); storage.set(KEYS.ORDERS, next) }
  return <section className="page admin-page"><div className="page-title"><span>CONTROL CENTER</span><h1>Admin Dashboard</h1></div><div className="stats-grid">{stats.map(([label, value, icon]) => <article key={label}><span>{icon}</span><div><b>{value}</b><p>{label}</p></div></article>)}</div><div className="admin-layout"><form className="form-panel" onSubmit={saveFood}><h2>{editing ? 'Edit Food' : 'Add Food Item'}</h2><label>Name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></label><label>Category<select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{['Biryani','Pizza','Burgers','South Indian','North Indian','Chinese','Desserts','Beverages'].map(i => <option key={i}>{i}</option>)}</select></label><label>Type<select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option>Veg</option><option>Non-Veg</option></select></label><label>Price<input type="number" min="1" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required /></label><label>Rating<input type="number" min="1" max="5" step="0.1" value={form.rating} onChange={e => setForm({ ...form, rating: e.target.value })} required /></label><label>Image URL<input value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} required /></label><label>Description<textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required /></label><button className="primary-button">{editing ? 'Update Item' : 'Add Item'}</button>{editing && <button type="button" className="outline-button" onClick={() => { setEditing(null); setForm(emptyFood()) }}>Cancel</button>}</form><div className="admin-table"><h2>Food Inventory</h2><div className="table-scroll"><table><thead><tr><th>Food</th><th>Category</th><th>Price</th><th>Actions</th></tr></thead><tbody>{foods.map(food => <tr key={food.id}><td><b>{food.name}</b></td><td>{food.category}</td><td>{formatCurrency(food.price)}</td><td><button onClick={() => edit(food)}>Edit</button><button className="danger" onClick={() => remove(food.id)}>Delete</button></td></tr>)}</tbody></table></div></div></div><div className="admin-orders"><h2>Customer Orders</h2>{orders.length ? <div className="table-scroll"><table><thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>{orders.slice().reverse().map(order => <tr key={order.id}><td>{order.id}</td><td>{order.customer}</td><td>{formatCurrency(order.total)}</td><td><select value={order.status} onChange={e => updateStatus(order.id, e.target.value)}>{['Pending','Confirmed','Preparing','Out for Delivery','Delivered','Cancelled'].map(status => <option key={status}>{status}</option>)}</select></td></tr>)}</tbody></table></div> : <p>No customer orders placed yet.</p>}</div></section>
}

function emptyFood() { return { name: '', category: 'Biryani', type: 'Veg', price: '', rating: '4.5', image: '', description: '' } }
