import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { storage, KEYS } from '../utils/storage'

export default function Profile() {
  const { user, updateProfile, logout } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: user.name, phone: user.phone, address: user.address || '' })
  const [message, setMessage] = useState('')
  const orders = storage.get(KEYS.ORDERS, []).filter(order => order.userId === user.id)
  const save = e => {
    e.preventDefault()
    if (form.name.trim().length < 2 || !/^[0-9]{10}$/.test(form.phone)) return setMessage('Enter a valid name and 10-digit phone.')
    updateProfile({ name: form.name.trim(), phone: form.phone, address: form.address.trim() })
    setMessage('Profile updated successfully.')
  }
  const logoutUser = () => { logout(); navigate('/') }
  return <section className="page profile-page"><div className="page-title"><span>MY ACCOUNT</span><h1>User Profile</h1></div><div className="profile-layout"><aside className="profile-card"><div className="avatar">{user.name.charAt(0).toUpperCase()}</div><h2>{user.name}</h2><p>{user.email}</p><div className="profile-stats"><span><b>{orders.length}</b> Orders</span><span><b>{user.role}</b> Account</span></div><button className="outline-button" onClick={logoutUser}>Logout</button></aside><form className="form-panel" onSubmit={save}><h2>Edit Profile</h2>{message && <div className={message.includes('successfully') ? 'success-banner' : 'error-banner'}>{message}</div>}<label>Full Name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label><label>Phone Number<input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></label><label>Default Delivery Address<textarea value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></label><button className="primary-button">Save Changes</button></form></div></section>
}
