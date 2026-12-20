import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FoodCard from '../components/FoodCard'
import { storage, KEYS } from '../utils/storage'

const categories = ['Biryani', 'Pizza', 'Burgers', 'South Indian', 'North Indian', 'Chinese', 'Desserts', 'Beverages']
const reviews = [
  ['Aarav Mehta', 'Amazing taste and lightning-fast delivery!', '★★★★★'],
  ['Riya Sharma', 'The easiest food ordering experience I have used.', '★★★★★'],
  ['Kabir Singh', 'Fresh, hot and perfectly packed every time.', '★★★★☆']
]

export default function Home({ addToCart, toggleWishlist, wishlist }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const foods = storage.get(KEYS.FOODS, [])
  const featured = foods.slice(0, 4)
  const explore = e => { e.preventDefault(); navigate(`/menu${query ? `?search=${encodeURIComponent(query)}` : ''}`) }
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Fresh • Fast • Flavourful</span>
          <h1>Delicious Food,<br /><em>Delivered</em> to Your Doorstep.</h1>
          <p>Explore your favourite meals from top kitchens and enjoy a delightful dining experience at home.</p>
          <form className="search-box" onSubmit={explore}>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search pizza, biryani, burger..." />
            <button>Explore Food</button>
          </form>
          <div className="hero-stats"><span><b>50+</b> Dishes</span><span><b>30 min</b> Delivery</span><span><b>4.8★</b> Rating</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-ring"></div>
          <img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=90" alt="Delicious healthy meal" />
          <span className="floating-tag">🔥 Hot & Fresh</span>
        </div>
      </section>
      <section className="section">
        <div className="section-heading"><div><span>OUR MENU</span><h2>Popular Categories</h2></div><Link to="/menu">View full menu →</Link></div>
        <div className="category-grid">{categories.map((category, i) => <Link className="category-card" to={`/menu?category=${encodeURIComponent(category)}`} key={category}><span>{['🍛','🍕','🍔','🥘','🍲','🥡','🍰','🥤'][i]}</span><b>{category}</b></Link>)}</div>
      </section>
      <section className="section featured-section">
        <div className="section-heading"><div><span>CHEF'S PICK</span><h2>Featured Dishes</h2></div></div>
        <div className="food-grid">{featured.map(food => <FoodCard key={food.id} food={food} onAdd={addToCart} onWishlist={toggleWishlist} wished={wishlist.some(item => item.id === food.id)} />)}</div>
      </section>
      <section className="promo"><div><span>LIMITED OFFER</span><h2>Get 20% off your first order</h2><p>Use code <b>FIRSTBITE</b> at checkout.</p></div><Link to="/menu">Order Now</Link></section>
      <section className="section"><div className="section-heading"><div><span>HAPPY CUSTOMERS</span><h2>What People Say</h2></div></div><div className="reviews">{reviews.map(([name, text, stars]) => <article key={name}><div className="stars">{stars}</div><p>“{text}”</p><b>{name}</b></article>)}</div></section>
    </>
  )
}
