import { storage, KEYS } from './storage'

export const sampleFoods = [
  { id: 1, name: 'Hyderabadi Chicken Biryani', category: 'Biryani', type: 'Non-Veg', price: 249, rating: 4.8, description: 'Fragrant basmati rice, tender chicken and signature spices.', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=700&q=80' },
  { id: 2, name: 'Margherita Pizza', category: 'Pizza', type: 'Veg', price: 299, rating: 4.6, description: 'Classic tomato sauce, mozzarella and fresh basil.', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80' },
  { id: 3, name: 'Classic Veg Burger', category: 'Burgers', type: 'Veg', price: 179, rating: 4.5, description: 'Crispy veggie patty, cheese and house sauce.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80' },
  { id: 4, name: 'Masala Dosa', category: 'South Indian', type: 'Veg', price: 149, rating: 4.7, description: 'Golden crispy dosa with potato masala and chutneys.', image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=700&q=80' },
  { id: 5, name: 'Butter Chicken', category: 'North Indian', type: 'Non-Veg', price: 329, rating: 4.9, description: 'Creamy tomato gravy with tender grilled chicken.', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80' },
  { id: 6, name: 'Veg Hakka Noodles', category: 'Chinese', type: 'Veg', price: 189, rating: 4.4, description: 'Wok-tossed noodles, vegetables and aromatic sauces.', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80' },
  { id: 7, name: 'Chocolate Lava Cake', category: 'Desserts', type: 'Veg', price: 159, rating: 4.8, description: 'Warm chocolate cake with a molten chocolate centre.', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80' },
  { id: 8, name: 'Fresh Mango Shake', category: 'Beverages', type: 'Veg', price: 129, rating: 4.6, description: 'Creamy mango shake chilled to perfection.', image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=700&q=80' },
  { id: 9, name: 'Paneer Tikka Pizza', category: 'Pizza', type: 'Veg', price: 349, rating: 4.7, description: 'Spiced paneer, peppers and mozzarella on a crisp base.', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80' },
  { id: 10, name: 'Chicken Zinger Burger', category: 'Burgers', type: 'Non-Veg', price: 229, rating: 4.7, description: 'Crunchy chicken fillet, fresh lettuce and creamy sauce.', image: 'https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=700&q=80' },
  { id: 11, name: 'Idli Sambar', category: 'South Indian', type: 'Veg', price: 119, rating: 4.5, description: 'Soft steamed idlis served with sambar and chutney.', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80' },
  { id: 12, name: 'Paneer Butter Masala', category: 'North Indian', type: 'Veg', price: 279, rating: 4.8, description: 'Paneer cubes in rich butter-tomato gravy.', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80' }
]

export function initializeData() {
  const savedFoods = storage.get(KEYS.FOODS)
  if (!savedFoods) {
    storage.set(KEYS.FOODS, sampleFoods)
  } else {
    const imageUpdates = {
      'Masala Dosa': 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=700&q=80',
      'Paneer Tikka Pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80'
    }
    const migratedFoods = savedFoods.map(food => imageUpdates[food.name]
      ? { ...food, image: imageUpdates[food.name] }
      : food)
    sampleFoods.forEach(sample => {
      if (!migratedFoods.some(food => food.id === sample.id || food.name === sample.name)) {
        migratedFoods.push(sample)
      }
    })
    storage.set(KEYS.FOODS, migratedFoods)
  }
  if (!storage.get(KEYS.USERS)) storage.set(KEYS.USERS, [])
  if (!storage.get(KEYS.CART)) storage.set(KEYS.CART, [])
  if (!storage.get(KEYS.WISHLIST)) storage.set(KEYS.WISHLIST, [])
  if (!storage.get(KEYS.ORDERS)) storage.set(KEYS.ORDERS, [])
}
