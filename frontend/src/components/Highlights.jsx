export default function Highlights({ onShop }) {
  return (
    <>
      <section className="promo" id="about">
        <div>
          <span>Limited Offer</span>
          <h2>Get 20% off your first order</h2>
          <p>Use code FIRSTBITE at checkout.</p>
        </div>
        <button onClick={onShop}>Order Now</button>
      </section>
      <section className="section reviews-section">
        <div className="section-heading">
          <div><span>Happy Customers</span><h2>What People Say</h2></div>
        </div>
        <div className="reviews">
          <article><div className="stars">★★★★★</div><p>“Amazing taste and lightning-fast delivery!”</p><b>Aarav Mehta</b></article>
          <article><div className="stars">★★★★★</div><p>“The easiest food ordering experience I have used.”</p><b>Riya Sharma</b></article>
          <article><div className="stars">★★★★☆</div><p>“Fresh, hot and perfectly packed every time.”</p><b>Kabir Singh</b></article>
        </div>
      </section>
    </>
  );
}
