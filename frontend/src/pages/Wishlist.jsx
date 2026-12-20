import { Link } from 'react-router-dom'
import FoodCard from '../components/FoodCard'

export default function Wishlist({ wishlist, toggleWishlist, addToCart }) {
  return <section className="page"><div className="page-title"><span>YOUR FAVOURITES</span><h1>Wishlist</h1></div>{wishlist.length ? <div className="food-grid">{wishlist.map(food => <FoodCard key={food.id} food={food} onAdd={addToCart} onWishlist={toggleWishlist} wished />)}</div> : <div className="empty-state"><div className="empty-icon">♥</div><h2>No favourites yet</h2><p>Save dishes you love to find them here.</p><Link className="primary-button" to="/menu">Browse Menu</Link></div>}</section>
}
