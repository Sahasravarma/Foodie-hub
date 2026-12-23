const descriptions = {
  "Masala Dosa": "Crispy dosa filled with spiced potato masala.",
  "Idli Sambar": "Soft steamed idlis with warm sambar.",
  "Plain Dosa": "Golden, crisp and classic plain dosa.",
  "Pesarattu": "Green gram dosa with ginger and chillies.",
  "Pongal": "Comforting rice and lentil porridge.",
  "Medu Vada": "Crispy lentil doughnuts served with chutney.",
  "Paneer Butter Masala": "Paneer in a rich tomato and butter gravy.",
  "Butter Naan": "Soft tandoor-baked naan brushed with butter.",
  "Chole Bhature": "Spicy chickpea curry with fluffy bhature.",
  "Dal Makhani": "Slow-cooked black lentils with cream.",
  "Aloo Paratha": "Whole-wheat flatbread stuffed with spiced potato.",
  "Palak Paneer": "Paneer cubes in a creamy spinach gravy.",
  "Veg Fried Rice": "Wok-tossed rice with fresh vegetables.",
  "Veg Noodles": "Stir-fried noodles loaded with vegetables.",
  "Gobi Manchurian": "Crispy cauliflower in a tangy Manchurian sauce.",
  "Spring Rolls": "Crunchy rolls with a savory vegetable filling.",
  "Schezwan Rice": "Spicy Schezwan rice with crisp vegetables.",
  "Chilli Paneer": "Paneer tossed with peppers in chilli sauce.",
  "Margherita Pizza": "Classic pizza with tomato, mozzarella and basil.",
  "Veg Cheese Pizza": "Loaded vegetable pizza with extra cheese.",
  "White Sauce Pasta": "Creamy pasta in a smooth white sauce.",
  "Red Sauce Pasta": "Pasta tossed in a tangy tomato sauce.",
  "Garlic Bread": "Toasted bread with garlic butter and herbs.",
  "Veg Lasagna": "Layered pasta with vegetables and cheese.",
  "Veg Burger": "Crispy veggie patty with fresh salad.",
  "Cheese Burger": "Juicy burger with melted cheese.",
  "French Fries": "Golden crispy potato fries.",
  "Veg Sandwich": "Grilled sandwich with fresh vegetables.",
  "Cheese Garlic Bread": "Garlic bread topped with melted cheese.",
  "Wrap": "A soft wrap packed with seasoned vegetables.",
  "Upma": "Savory semolina cooked with vegetables.",
  "Poha": "Light flattened rice with peanuts and herbs.",
  "Rava Dosa": "Thin crisp dosa made from semolina.",
  "Onion Uttapam": "Thick dosa topped with onion and herbs.",
  "Mysore Bonda": "Soft fried dumplings served with chutney.",
  "Punugulu": "Crispy fermented-rice fritters.",
  "Chocolate Brownie": "Rich fudgy chocolate brownie.",
  "Gulab Jamun": "Soft milk dumplings in rose syrup.",
  "Rasmalai": "Chilled cottage cheese in sweet saffron milk.",
  "Ice Cream": "Creamy chilled ice cream in a classic flavor.",
  "Cheesecake": "Creamy baked cheesecake with a biscuit base.",
  "Chocolate Lava Cake": "Warm chocolate cake with a molten center.",
  "Fresh Lime Juice": "Refreshing lime juice with a hint of salt.",
  "Mango Milkshake": "Chilled mango shake with creamy milk.",
  "Cold Coffee": "Chilled coffee blended until smooth.",
  "Strawberry Milkshake": "Creamy strawberry milkshake.",
  "Badam Milk": "Chilled almond milk with saffron.",
  "Watermelon Juice": "Freshly blended watermelon juice.",
  "Chicken Biryani": "Fragrant basmati rice layered with spiced chicken.",
  "Veg Biryani": "Aromatic rice cooked with vegetables and spices.",
  "Paneer Biryani": "Basmati rice layered with paneer and spices.",
  "South Indian Meals": "A complete meal with rice, curries and sides.",
  "North Indian Thali": "A balanced platter of North Indian favorites.",
  "Egg Biryani": "Fragrant biryani with spiced boiled eggs.",
};

const categories = [
  ["South Indian", ["Masala Dosa", "Idli Sambar", "Plain Dosa", "Pesarattu", "Pongal", "Medu Vada"]],
  ["North Indian", ["Paneer Butter Masala", "Butter Naan", "Chole Bhature", "Dal Makhani", "Aloo Paratha", "Palak Paneer"]],
  ["Chinese", ["Veg Fried Rice", "Veg Noodles", "Gobi Manchurian", "Spring Rolls", "Schezwan Rice", "Chilli Paneer"]],
  ["Italian", ["Margherita Pizza", "Veg Cheese Pizza", "White Sauce Pasta", "Red Sauce Pasta", "Garlic Bread", "Veg Lasagna"]],
  ["Fast Food", ["Veg Burger", "Cheese Burger", "French Fries", "Veg Sandwich", "Cheese Garlic Bread", "Wrap"]],
  ["Tiffins", ["Upma", "Poha", "Rava Dosa", "Onion Uttapam", "Mysore Bonda", "Punugulu"]],
  ["Desserts", ["Chocolate Brownie", "Gulab Jamun", "Rasmalai", "Ice Cream", "Cheesecake", "Chocolate Lava Cake"]],
  ["Beverages", ["Fresh Lime Juice", "Mango Milkshake", "Cold Coffee", "Strawberry Milkshake", "Badam Milk", "Watermelon Juice"]],
  ["Biryani & Meals", ["Chicken Biryani", "Veg Biryani", "Paneer Biryani", "South Indian Meals", "North Indian Thali", "Egg Biryani"]],
];

const prices = [120, 90, 100, 110, 95, 85, 220, 55, 150, 180, 110, 210, 140, 130, 160, 120, 150, 190, 240, 280, 210, 200, 130, 260, 140, 170, 100, 120, 145, 135, 80, 75, 115, 125, 90, 85, 150, 110, 140, 100, 180, 190, 70, 130, 120, 135, 110, 80, 260, 210, 230, 180, 220, 200];
const ratings = [4.8, 4.5, 4.3, 4.4, 4.6, 4.2, 4.8, 4.5, 4.7, 4.6, 4.4, 4.6, 4.5, 4.4, 4.6, 4.3, 4.5, 4.7, 4.7, 4.8, 4.6, 4.5, 4.4, 4.7, 4.4, 4.6, 4.3, 4.2, 4.5, 4.4, 4.3, 4.2, 4.5, 4.6, 4.4, 4.3, 4.8, 4.7, 4.6, 4.5, 4.7, 4.8, 4.4, 4.7, 4.6, 4.5, 4.4, 4.3, 4.8, 4.6, 4.7, 4.5, 4.7, 4.5];

let id = 0;
export const menuData = categories.flatMap(([category, names]) =>
  names.map((name) => {
    id += 1;
    return {
      id,
      name,
      category,
      description: descriptions[name],
      price: prices[id - 1],
      rating: ratings[id - 1],
      image: PHOTO_URLS[id - 1],
    };
  }),
);
import { PHOTO_URLS } from "./photoUrls";

