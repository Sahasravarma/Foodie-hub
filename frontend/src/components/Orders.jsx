export default function Orders({ orders }) {
  return (
    <section className="section" id="orders">
      <div className="section-heading"><span>Previous meals</span><h2>My Orders</h2></div>
      {orders.length === 0 ? (
        <div className="empty-state"><span>📦</span><h3>No orders yet</h3><p>Your completed orders will appear here.</p></div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-head"><div><strong>Order #{order.id.slice(-6)}</strong><p>{order.date}</p></div><span className="confirmed">Confirmed</span></div>
              <p>{order.items.map((item) => `${item.quantity}× ${item.name}`).join(", ")}</p>
              <div className="order-total"><span>{order.customer.name} • {order.customer.phone}</span><strong>₹{order.total}</strong></div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
