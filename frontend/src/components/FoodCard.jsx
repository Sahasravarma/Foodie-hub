import { useState } from "react";

export default function FoodCard({ food, onAdd }) {
  const [liked, setLiked] = useState(false);
  const fallback = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='480'%3E%3Crect width='100%25' height='100%25' fill='%23fff1df'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.35em' font-size='52'%3E🍽️%3C/text%3E%3C/svg%3E";
  return (
    <article className="food-card">
      <div className="food-image-wrap">
        <img src={food.image} alt={food.name} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallback; }} />
        <span className={`type-badge ${food.name.includes("Chicken") ? "nonveg" : "veg"}`}>
          {food.name.includes("Chicken") ? "Non-Veg" : "Veg"}
        </span>
        <button className={`heart ${liked ? "active" : ""}`} onClick={() => setLiked((current) => !current)} aria-label="Toggle wishlist">♥</button>
      </div>
      <div className="food-info">
        <div className="food-title-row"><h3>{food.name}</h3><span className="rating">★ {food.rating}</span></div>
        <p>{food.description}</p>
        <div className="food-bottom">
          <strong>₹{food.price}</strong>
          <button onClick={() => onAdd(food)}>Add to Cart</button>
        </div>
      </div>
    </article>
  );
}
