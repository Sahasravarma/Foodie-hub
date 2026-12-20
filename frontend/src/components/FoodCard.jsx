import { formatCurrency } from '../utils/storage'

export default function FoodCard({ food, onAdd, onWishlist, wished }) {
  return (
    <article className="food-card">
      <div className="food-image-wrap">
        <img src={food.image} alt={food.name} loading="lazy" />
        <span className={`type-badge ${food.type === 'Veg' ? 'veg' : 'nonveg'}`}>{food.type}</span>
        <button className={`heart ${wished ? 'active' : ''}`} onClick={() => onWishlist(food)} aria-label="Toggle wishlist">♥</button>
      </div>
      <div className="food-card-body">
        <div className="card-title"><h3>{food.name}</h3><span>★ {food.rating}</span></div>
        <p>{food.description}</p>
        <div className="card-footer"><strong>{formatCurrency(food.price)}</strong><button onClick={() => onAdd(food)}>Add to Cart</button></div>
      </div>
    </article>
  )
}
