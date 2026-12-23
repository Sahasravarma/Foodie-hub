export default function Cart({ cart, onQuantity, onRemove, onPlaceOrder, customer, setCustomer }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <section className="section cart-section" id="cart">
      <div className="section-heading"><span>Your meal</span><h2>My Cart</h2></div>
      {cart.length === 0 ? (
        <div className="empty-state"><span>🛒</span><h3>Your cart is empty</h3><p>Add something delicious from the menu.</p></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} onError={(event) => { event.currentTarget.style.display = "none"; }} />
                <div className="cart-item-details"><h3>{item.name}</h3><p>₹{item.price} each</p></div>
                <div className="quantity">
                  <button onClick={() => onQuantity(item.id, -1)} aria-label={`Decrease ${item.name}`}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onQuantity(item.id, 1)} aria-label={`Increase ${item.name}`}>+</button>
                </div>
                <strong>₹{item.price * item.quantity}</strong>
                <button className="remove" onClick={() => onRemove(item.id)}>Remove</button>
              </div>
            ))}
          </div>
          <form className="checkout" onSubmit={(event) => { event.preventDefault(); onPlaceOrder(); }}>
            <h3>Delivery Details</h3>
            <label>Name<input required value={customer.name} onChange={(event) => setCustomer({ ...customer, name: event.target.value })} /></label>
            <label>Phone<input required pattern="[0-9]{10}" title="Enter a 10-digit phone number" value={customer.phone} onChange={(event) => setCustomer({ ...customer, phone: event.target.value })} /></label>
            <label>Address<textarea required value={customer.address} onChange={(event) => setCustomer({ ...customer, address: event.target.value })} /></label>
            <div className="total-row"><span>Total</span><strong>₹{total}</strong></div>
            <button className="primary" type="submit">Place Order</button>
          </form>
        </div>
      )}
    </section>
  );
}
