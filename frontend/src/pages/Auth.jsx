import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authApi } from '../services/api'

export function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  if (user) return <Navigate to="/" replace />
  const submit = async e => {
    e.preventDefault(); setError('')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.password.length < 6) return setError('Enter a valid email and a password of at least 6 characters.')
    setLoading(true)
    try {
      await authApi.login(form).catch(() => {})
      await login(form.email, form.password)
      navigate(location.state?.from?.pathname || '/', { replace: true })
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }
  return <AuthShell title="Welcome Back" subtitle="Login to continue your delicious journey">
    <form className="auth-form" onSubmit={submit}>
      {error && <div className="error-banner">{error}</div>}
      <label>Email Address<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></label>
      <label>Password<input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required /></label>
      <button className="primary-button" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
      <p>New to FoodieHub? <Link to="/register">Create an account</Link></p>
    </form>
  </AuthShell>
}

export function Register() {
  const { user, register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  if (user) return <Navigate to="/" replace />
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = async e => {
    e.preventEvent?.()
    e.preventDefault(); setError('')
    if (form.name.trim().length < 2) return setError('Enter your full name.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Enter a valid email.')
    if (!/^[0-9]{10}$/.test(form.phone)) return setError('Phone number must be 10 digits.')
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    setLoading(true)
    try {
      await authApi.register(form).catch(() => {})
      await register({ name: form.name.trim(), email: form.email.trim(), phone: form.phone, password: form.password })
      navigate('/')
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }
  return <AuthShell title="Create Account" subtitle="Join FoodieHub and start ordering">
    <form className="auth-form" onSubmit={submit}>
      {error && <div className="error-banner">{error}</div>}
      <label>Full Name<input name="name" value={form.name} onChange={update} required /></label>
      <label>Email Address<input name="email" type="email" value={form.email} onChange={update} required /></label>
      <label>Phone Number<input name="phone" inputMode="numeric" value={form.phone} onChange={update} required /></label>
      <label>Password<input name="password" type="password" value={form.password} onChange={update} required /></label>
      <label>Confirm Password<input name="confirm" type="password" value={form.confirm} onChange={update} required /></label>
      <button className="primary-button" disabled={loading}>{loading ? 'Creating...' : 'Register'}</button>
      <p>Already registered? <Link to="/login">Login</Link></p>
    </form>
  </AuthShell>
}

function AuthShell({ title, subtitle, children }) {
  return <section className="auth-page"><div className="auth-art"><span>🍲</span><h2>Good food is always<br />a good idea.</h2><p>Fast delivery • Fresh meals • Easy ordering</p></div><div className="auth-box"><h1>{title}</h1><p>{subtitle}</p>{children}</div></section>
}
