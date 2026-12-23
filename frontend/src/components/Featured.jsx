import FoodCard from "./FoodCard";

const featuredNames = [
  "Chicken Biryani",
  "Margherita Pizza",
  "Veg Burger",
  "Masala Dosa",
];

export default function Featured({ menu, onAdd }) {
  const dishes = featuredNames
    .map((name) => menu.find((food) => food.name === name))
    .filter(Boolean);

  return (
    <section className="section featured-section" id="featured">
      <div className="section-heading">
        <div><span>Chef's Pick</span><h2>Featured Dishes</h2></div>
      </div>
      <div className="food-grid">
        {dishes.map((food) => <FoodCard key={food.id} food={food} onAdd={onAdd} />)}
      </div>
    </section>
  );
}
