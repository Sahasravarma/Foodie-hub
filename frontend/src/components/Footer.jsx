import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div><h3>🍲 FoodieHub</h3><p>Delicious food, delivered fresh and fast.</p></div>
      <div><h4>Quick Links</h4><Link to="/menu">Menu</Link><Link to="/about">About Us</Link><Link to="/contact">Contact</Link></div>
      <div><h4>Customer Care</h4><Link to="/orders">Track Order</Link><Link to="/profile">My Profile</Link><Link to="/admin/login">Admin</Link></div>
      <div><h4>Contact</h4><p>+91 98765 43210</p><p>hello@foodiehub.demo</p><p>Mon–Sun: 8 AM–11 PM</p></div>
      <small>© {new Date().getFullYear()} FoodieHub. Academic demonstration project.</small>
    </footer>
  )
}
