export default function Categories({ categories, selected, onSelect }) {
  return (
    <section className="section" id="categories">
      <div className="section-heading">
        <div><span>Our Menu</span><h2>Popular Categories</h2></div>
        <button className="text-button" onClick={() => onSelect("All")}>View full menu →</button>
      </div>
      <div className="category-grid">
        {categories.map((category) => (
          <button key={category} className={selected === category ? "category-card active" : "category-card"} onClick={() => onSelect(category)}>
            <span>{category === "South Indian" ? "🥘" : category === "North Indian" ? "🍲" : category === "Chinese" ? "🥡" : category === "Italian" ? "🍕" : category === "Fast Food" ? "🍔" : category === "Desserts" ? "🍰" : category === "Beverages" ? "🥤" : "🍛"}</span>
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}
