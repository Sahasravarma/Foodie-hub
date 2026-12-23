import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Categories from "./components/Categories";
import FoodCard from "./components/FoodCard";
import Cart from "./components/Cart";
import Orders from "./components/Orders";
import Footer from "./components/Footer";
import Auth from "./components/Auth";
import Featured from "./components/Featured";
import Highlights from "./components/Highlights";
import { menuData } from "./menuData";
import { readStorage, writeStorage } from "./storage";
import { PHOTO_URLS } from "./photoUrls";

const categoryNames = ["South Indian", "North Indian", "Chinese", "Italian", "Fast Food", "Tiffins", "Desserts", "Beverages", "Biryani & Meals"];
const popularCategories = ["Biryani & Meals", "Italian", "Fast Food", "South Indian", "North Indian", "Chinese", "Desserts", "Beverages"];

export default function App() {
  const [menu, setMenu] = useState(() => readStorage("foodiehub-menu", menuData));
  const [cart, setCart] = useState(() => readStorage("foodiehub-cart", []));
  const [orders, setOrders] = useState(() => readStorage("foodiehub-orders", []));
  const [customer, setCustomer] = useState(() => readStorage("foodiehub-customer", { name: "", phone: "", address: "" }));
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [authPage, setAuthPage] = useState(null);
  const [users, setUsers] = useState(() => readStorage("foodiehub-users", []));
  const [currentUser, setCurrentUser] = useState(() => readStorage("foodiehub-current-user", null));

  useEffect(() => {
    fetch("/api/menu")
      .then((response) => {
        if (!response.ok) throw new Error("Menu API unavailable");
        return response.json();
      })
      .then((data) => {
        const menuWithPhotos = data.map((food) => ({ ...food, image: PHOTO_URLS[food.id - 1] }));
        setMenu(menuWithPhotos);
        writeStorage("foodiehub-menu", menuWithPhotos);
      })
      .catch(() => {
        writeStorage("foodiehub-menu", menuData);
      });
  }, []);

  useEffect(() => writeStorage("foodiehub-cart", cart), [cart]);
  useEffect(() => writeStorage("foodiehub-orders", orders), [orders]);
  useEffect(() => writeStorage("foodiehub-customer", customer), [customer]);
  useEffect(() => writeStorage("foodiehub-users", users), [users]);
  useEffect(() => writeStorage("foodiehub-current-user", currentUser), [currentUser]);

  const filteredMenu = useMemo(() => {
    const query = search.trim().toLowerCase();
    return menu.filter((food) =>
      (category === "All" || food.category === category) &&
      (!query || food.name.toLowerCase().includes(query)),
    );
  }, [menu, category, search]);

  const navigate = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const addToCart = (food) => {
    setCart((current) => {
      const exists = current.find((item) => item.id === food.id);
      if (exists) {
        return current.map((item) => item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...current, { ...food, quantity: 1 }];
    });
    setMessage(`${food.name} added to your cart`);
    window.setTimeout(() => setMessage(""), 2200);
  };

  const changeQuantity = (id, amount) => {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0));
  };

  const removeItem = (id) => setCart((current) => current.filter((item) => item.id !== id));

  const placeOrder = async () => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = {
      id: `FH-${Date.now()}`,
      date: new Date().toLocaleString(),
      items: cart,
      customer,
      total,
    };
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });
      if (!response.ok) throw new Error("Backend did not accept the order");
    } catch {
      // LocalStorage remains the primary database, so an offline backend does not block checkout.
    }
    setOrders((current) => [order, ...current]);
    setCart([]);
    setMessage(`Order ${order.id.slice(-6)} placed successfully!`);
    window.setTimeout(() => setMessage(""), 3200);
  };

  const selectCategory = (value) => {
    setCategory(value);
    navigate("menu");
  };

  const searchFromHome = (query) => {
    setSearch(query);
    navigate("menu");
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const authenticate = (account, action) => {
    if (action === "register") {
      setUsers((current) => [...current, account]);
      setCurrentUser({ name: account.name, email: account.email });
    } else {
      setCurrentUser(account);
    }
    setAuthPage(null);
    setMessage(action === "register" ? "Your account has been created!" : `Welcome back, ${account.name}!`);
    window.setTimeout(() => setMessage(""), 2600);
  };

  const logout = () => {
    setCurrentUser(null);
    setMessage("You have been signed out.");
    window.setTimeout(() => setMessage(""), 2200);
  };

  return (
    <>
      <Navbar
        cartCount={cartCount}
        onNavigate={navigate}
        currentUser={currentUser}
        onAuth={setAuthPage}
        onLogout={logout}
      />
      {authPage && (
        <Auth
          mode={authPage}
          users={users}
          onAuthenticate={authenticate}
          onSwitch={setAuthPage}
          onClose={() => setAuthPage(null)}
        />
      )}
      {!authPage && (
      <main>
        <Home onShop={() => navigate("menu")} onSearch={searchFromHome} heroImage={menu[48]?.image || menu[0]?.image} />
        <Categories categories={popularCategories} selected={category} onSelect={selectCategory} />
        <Featured menu={menu} onAdd={addToCart} />
        <Highlights onShop={() => navigate("menu")} />
        <section className="section menu-section" id="menu">
          <div className="section-heading"><span>Fresh from our kitchen</span><h2>Explore the Menu</h2></div>
          <div className="menu-tools">
            <label className="search"><span>🔎</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search for a dish..." /></label>
            <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
              <option value="All">All Categories</option>
              {categoryNames.map((name) => <option key={name}>{name}</option>)}
            </select>
          </div>
          <p className="result-count">{filteredMenu.length} delicious dishes found</p>
          <div className="food-grid">
            {filteredMenu.map((food) => <FoodCard key={food.id} food={food} onAdd={addToCart} />)}
          </div>
          {filteredMenu.length === 0 && <div className="empty-state"><span>🔎</span><h3>No dishes found</h3><p>Try another search or category.</p></div>}
        </section>
        <Cart cart={cart} onQuantity={changeQuantity} onRemove={removeItem} onPlaceOrder={placeOrder} customer={customer} setCustomer={setCustomer} />
        <Orders orders={orders} />
      </main>
      )}
      {!authPage && <Footer />}
      {message && <div className="toast" role="status">{message}</div>}
    </>
  );
}
