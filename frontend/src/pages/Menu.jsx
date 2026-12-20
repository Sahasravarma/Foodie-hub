import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import FoodCard from '../components/FoodCard'
import { storage, KEYS } from '../utils/storage'
import { menuApi } from '../services/api'

const categories = ['All', 'Biryani', 'Pizza', 'Burgers', 'South Indian', 'North Indian', 'Chinese', 'Desserts', 'Beverages']

export default function Menu({ addToCart, toggleWishlist, wishlist }) {
  const [params] = useSearchParams()
  const [search, setSearch] = useState(params.get('search') || '')
  const [category, setCategory] = useState(params.get('category') || 'All')
  const [type, setType] = useState('All')
  const [sort, setSort] = useState('featured')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const foods = storage.get(KEYS.FOODS, [])

  const filtered = useMemo(() => {
    let result = foods.filter(food => (category === 'All' || food.category === category) && (type === 'All' || food.type === type) && food.name.toLowerCase().includes(search.toLowerCase()))
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)
    return result
  }, [foods, search, category, type, sort])

  const syncMenu = async () => {
    setLoading(true); setError('')
    try {
      const { data } = await menuApi.getAll({ search, category, type, sort })
      if (data.items?.length) storage.set(KEYS.FOODS, data.items)
    } catch { setError('Flask API is unavailable. Showing locally saved menu.') }
    finally { setLoading(false) }
  }

  return (
    <section className="page menu-page">
      <div className="page-banner"><span>EXPLORE TASTE</span><h1>Our Food Menu</h1><p>Freshly prepared dishes for every craving.</p></div>
      <div className="menu-controls">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dishes..." />
        <select value={category} onChange={e => setCategory(e.target.value)}>{categories.map(item => <option key={item}>{item}</option>)}</select>
        <select value={type} onChange={e => setType(e.target.value)}><option>All</option><option>Veg</option><option>Non-Veg</option></select>
        <select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="rating">Highest Rated</option></select>
        <button className="outline-button" onClick={syncMenu} disabled={loading}>{loading ? 'Loading...' : 'Sync Flask Menu'}</button>
      </div>
      {error && <div className="error-banner">{error}</div>}
      <p className="result-count">{filtered.length} delicious items found</p>
      {filtered.length ? <div className="food-grid">{filtered.map(food => <FoodCard key={food.id} food={food} onAdd={addToCart} onWishlist={toggleWishlist} wished={wishlist.some(item => item.id === food.id)} />)}</div> : <div className="empty-state"><h2>No dishes found</h2><p>Try a different search or filter.</p></div>}
    </section>
  )
}
