import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar({ cartCount }) {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const logoutUser = () => { logout(); setOpen(false); navigate('/') }
  const close = () => setOpen(false)
  return (
    <header className="navbar">
      <Link className="brand" to="/" onClick={close}><span>🍲</span> FoodieHub</Link>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>☰</button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        <NavLink to="/" onClick={close}>Home</NavLink>
        <NavLink to="/menu" onClick={close}>Menu</NavLink>
        <NavLink to="/about" onClick={close}>About</NavLink>
        <NavLink to="/contact" onClick={close}>Contact</NavLink>
        {user ? <>
          <NavLink to="/wishlist" onClick={close}>Wishlist</NavLink>
          <NavLink to="/orders" onClick={close}>My Orders</NavLink>
          <NavLink to="/profile" onClick={close}>Profile</NavLink>
          <button className="link-button" onClick={logoutUser}>Logout</button>
        </> : <>
          <NavLink to="/login" onClick={close}>Login</NavLink>
          <NavLink className="nav-register" to="/register" onClick={close}>Register</NavLink>
        </>}
        <Link className="cart-pill" to="/cart" onClick={close}>🛒 Cart <b>{cartCount}</b></Link>
      </nav>
    </header>
  )
}
