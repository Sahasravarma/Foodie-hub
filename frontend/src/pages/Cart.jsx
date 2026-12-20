import { Link } from 'react-router-dom'
import { formatCurrency } from '../utils/storage'

export default function Cart({ cart, updateQuantity, removeFromCart }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const delivery = subtotal === 0 ? 0 : subtotal >= 499 ? 0 : 49
  return (
    <section className="page">
      <div className="page-title"><span>YOUR BAG</span><h1>Shopping Cart</h1></div>
      {cart.length ? <div className="cart-layout">
        <div className="cart-items">{cart.map(item => <article className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} />
          <div><h3>{item.name}</h3><p>{item.category} • {item.type}</p><b>{formatCurrency(item.price)}</b></div>
          <div className="quantity"><button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button></div>
          <strong>{formatCurrency(item.price * item.quantity)}</strong>
          <button className="remove" onClick={() => removeFromCart(item.id)}>Remove</button>
        </article>)}</div>
        <aside className="summary"><h2>Order Summary</h2><p><span>Subtotal</span><b>{formatCurrency(subtotal)}</b></p><p><span>Delivery</span><b>{delivery ? formatCurrency(delivery) : 'FREE'}</b></p><hr /><p className="total"><span>Total</span><b>{formatCurrency(subtotal + delivery)}</b></p><Link className="primary-button" to="/checkout">Proceed to Checkout</Link><Link className="text-link" to="/menu">Continue Shopping</Link></aside>
      </div> : <div className="empty-state"><div className="empty-icon">🛒</div><h2>Your cart is empty</h2><p>Add some delicious food to begin.</p><Link className="primary-button" to="/menu">Explore Menu</Link></div>}
    </section>
  )
}
