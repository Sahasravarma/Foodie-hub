import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { storage, KEYS, formatCurrency } from '../utils/storage'

const statuses = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled']

export default function Orders() {
  const { user } = useAuth()
  const [params] = useSearchParams()
  const [orders] = useState(() => storage.get(KEYS.ORDERS, []).filter(order => order.userId === user.id))
  const placed = params.get('placed')
  return (
    <section className="page">
      <div className="page-title"><span>ORDER HISTORY</span><h1>My Orders</h1></div>
      {placed && <div className="success-banner">Order <b>{placed}</b> placed successfully! Your food is on the way.</div>}
      {orders.length ? <div className="orders-list">{orders.slice().reverse().map(order => <article className="order-card" key={order.id}>
        <header><div><span>ORDER ID</span><b>{order.id}</b></div><span className={`status status-${order.status.toLowerCase().replaceAll(' ', '-')}`}>{order.status}</span></header>
        <div className="order-info"><p><span>Date</span><b>{new Date(order.date).toLocaleString()}</b></p><p><span>Payment</span><b>{order.payment}</b></p><p><span>Total</span><b>{formatCurrency(order.total)}</b></p></div>
        <div className="order-items">{order.items.map(item => <span key={item.id}>{item.name} × {item.quantity}</span>)}</div>
        <p className="address"><b>Delivery address:</b> {order.address}</p>
        <div className="tracking">{statuses.map(status => <span className={statuses.indexOf(status) <= statuses.indexOf(order.status) ? 'done' : ''} key={status}><i></i>{status}</span>)}</div>
      </article>)}</div> : <div className="empty-state"><h2>No orders yet</h2><p>Your order history will appear here.</p><Link className="primary-button" to="/menu">Order Delicious Food</Link></div>}
    </section>
  )
}
