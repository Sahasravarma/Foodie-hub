import { useState } from "react";

export default function Home({ onShop, onSearch, heroImage }) {
  const [query, setQuery] = useState("");

  const submitSearch = (event) => {
    event.preventDefault();
    onSearch(query);
  };

  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <span className="eyebrow">Fresh • Fast • Flavourful</span>
        <h1>Delicious Food,<br /><em>Delivered</em> to Your Doorstep.</h1>
        <p>Explore your favourite meals from top kitchens and enjoy a delightful dining experience at home.</p>
        <form className="search-box" onSubmit={submitSearch}>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pizza, biryani, burger..." aria-label="Search the menu" />
          <button type="submit">Explore Food</button>
        </form>
        <div className="hero-stats">
          <span><b>50+</b>Dishes</span>
          <span><b>30 min</b>Delivery</span>
          <span><b>4.8★</b>Rating</span>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-ring"></div>
        <img src={heroImage} alt="" />
        <span className="floating-tag">🔥 Hot & Fresh</span>
      </div>
    </section>
  );
}
