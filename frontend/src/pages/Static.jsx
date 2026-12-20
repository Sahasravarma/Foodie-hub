import { Link } from 'react-router-dom'

export function About() {
  return <section className="page static-page"><div className="page-banner"><span>OUR STORY</span><h1>About FoodieHub</h1></div><div className="about-grid"><img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85" alt="Table full of food" /><div><h2>Food made happy, delivered fast.</h2><p>FoodieHub is an academic demonstration of a modern online food ordering platform. It brings together a polished shopping experience, local browser persistence and a Python Flask REST API.</p><p>Our mission is to make discovering delicious food simple, reliable and enjoyable for every customer.</p><div className="values"><span>🍲 Fresh Choices</span><span>⚡ Quick Delivery</span><span>❤️ Customer First</span></div></div></div></section>
}

export function Contact() {
  return <section className="page static-page"><div className="page-banner"><span>WE'RE HERE</span><h1>Contact Us</h1></div><div className="contact-grid"><div><h2>Let’s talk food.</h2><p>Questions, feedback or help with an order? Reach out and our team will respond.</p><p><b>Email:</b> hello@foodiehub.demo</p><p><b>Phone:</b> +91 98765 43210</p><p><b>Hours:</b> Monday–Sunday, 8 AM–11 PM</p></div><form className="form-panel" onSubmit={e => e.preventDefault()}><label>Name<input required /></label><label>Email<input type="email" required /></label><label>Message<textarea required /></label><button className="primary-button">Send Message</button></form></div></section>
}

export function NotFound() {
  return <section className="empty-state page"><h1>404 — Page Not Found</h1><p>The page you requested does not exist.</p><Link className="primary-button" to="/">Go Home</Link></section>
}
