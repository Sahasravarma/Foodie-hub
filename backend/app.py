from html import escape

from flask import Flask, Response, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

MENU = [
    {"id": 1, "name": "Masala Dosa", "category": "South Indian", "description": "Crispy dosa filled with spiced potato masala.", "price": 120, "rating": 4.8, "image": "https://loremflickr.com/640/480/masala,dosa?lock=1"},
    {"id": 2, "name": "Idli Sambar", "category": "South Indian", "description": "Soft steamed idlis with warm sambar.", "price": 90, "rating": 4.5, "image": "https://loremflickr.com/640/480/idli,sambar?lock=2"},
    {"id": 3, "name": "Plain Dosa", "category": "South Indian", "description": "Golden, crisp and classic plain dosa.", "price": 100, "rating": 4.3, "image": "https://loremflickr.com/640/480/plain,dosa?lock=3"},
    {"id": 4, "name": "Pesarattu", "category": "South Indian", "description": "Green gram dosa with ginger and chillies.", "price": 110, "rating": 4.4, "image": "https://loremflickr.com/640/480/pesarattu?lock=4"},
    {"id": 5, "name": "Pongal", "category": "South Indian", "description": "Comforting rice and lentil porridge.", "price": 95, "rating": 4.6, "image": "https://loremflickr.com/640/480/pongal?lock=5"},
    {"id": 6, "name": "Medu Vada", "category": "South Indian", "description": "Crispy lentil doughnuts served with chutney.", "price": 85, "rating": 4.2, "image": "https://loremflickr.com/640/480/medu,vada?lock=6"},
    {"id": 7, "name": "Paneer Butter Masala", "category": "North Indian", "description": "Paneer in a rich tomato and butter gravy.", "price": 220, "rating": 4.8, "image": "https://loremflickr.com/640/480/paneer,butter,masala?lock=7"},
    {"id": 8, "name": "Butter Naan", "category": "North Indian", "description": "Soft tandoor-baked naan brushed with butter.", "price": 55, "rating": 4.5, "image": "https://loremflickr.com/640/480/butter,naan?lock=8"},
    {"id": 9, "name": "Chole Bhature", "category": "North Indian", "description": "Spicy chickpea curry with fluffy bhature.", "price": 150, "rating": 4.7, "image": "https://loremflickr.com/640/480/chole,bhature?lock=9"},
    {"id": 10, "name": "Dal Makhani", "category": "North Indian", "description": "Slow-cooked black lentils with cream.", "price": 180, "rating": 4.6, "image": "https://loremflickr.com/640/480/dal,makhani?lock=10"},
    {"id": 11, "name": "Aloo Paratha", "category": "North Indian", "description": "Whole-wheat flatbread stuffed with spiced potato.", "price": 110, "rating": 4.4, "image": "https://loremflickr.com/640/480/aloo,paratha?lock=11"},
    {"id": 12, "name": "Palak Paneer", "category": "North Indian", "description": "Paneer cubes in a creamy spinach gravy.", "price": 210, "rating": 4.6, "image": "https://loremflickr.com/640/480/palak,paneer?lock=12"},
    {"id": 13, "name": "Veg Fried Rice", "category": "Chinese", "description": "Wok-tossed rice with fresh vegetables.", "price": 140, "rating": 4.5, "image": "https://loremflickr.com/640/480/vegetable,fried,rice?lock=13"},
    {"id": 14, "name": "Veg Noodles", "category": "Chinese", "description": "Stir-fried noodles loaded with vegetables.", "price": 130, "rating": 4.4, "image": "https://loremflickr.com/640/480/vegetable,noodles?lock=14"},
    {"id": 15, "name": "Gobi Manchurian", "category": "Chinese", "description": "Crispy cauliflower in a tangy Manchurian sauce.", "price": 160, "rating": 4.6, "image": "https://loremflickr.com/640/480/gobi,manchurian?lock=15"},
    {"id": 16, "name": "Spring Rolls", "category": "Chinese", "description": "Crunchy rolls with a savory vegetable filling.", "price": 120, "rating": 4.3, "image": "https://loremflickr.com/640/480/spring,rolls?lock=16"},
    {"id": 17, "name": "Schezwan Rice", "category": "Chinese", "description": "Spicy Schezwan rice with crisp vegetables.", "price": 150, "rating": 4.5, "image": "https://loremflickr.com/640/480/schezwan,rice?lock=17"},
    {"id": 18, "name": "Chilli Paneer", "category": "Chinese", "description": "Paneer tossed with peppers in chilli sauce.", "price": 190, "rating": 4.7, "image": "https://loremflickr.com/640/480/chilli,paneer?lock=18"},
    {"id": 19, "name": "Margherita Pizza", "category": "Italian", "description": "Classic pizza with tomato, mozzarella and basil.", "price": 240, "rating": 4.7, "image": "https://loremflickr.com/640/480/margherita,pizza?lock=19"},
    {"id": 20, "name": "Veg Cheese Pizza", "category": "Italian", "description": "Loaded vegetable pizza with extra cheese.", "price": 280, "rating": 4.8, "image": "https://loremflickr.com/640/480/veg,cheese,pizza?lock=20"},
    {"id": 21, "name": "White Sauce Pasta", "category": "Italian", "description": "Creamy pasta in a smooth white sauce.", "price": 210, "rating": 4.6, "image": "https://loremflickr.com/640/480/white,sauce,pasta?lock=21"},
    {"id": 22, "name": "Red Sauce Pasta", "category": "Italian", "description": "Pasta tossed in a tangy tomato sauce.", "price": 200, "rating": 4.5, "image": "https://loremflickr.com/640/480/red,sauce,pasta?lock=22"},
    {"id": 23, "name": "Garlic Bread", "category": "Italian", "description": "Toasted bread with garlic butter and herbs.", "price": 130, "rating": 4.4, "image": "https://loremflickr.com/640/480/garlic,bread?lock=23"},
    {"id": 24, "name": "Veg Lasagna", "category": "Italian", "description": "Layered pasta with vegetables and cheese.", "price": 260, "rating": 4.7, "image": "https://loremflickr.com/640/480/veg,lasagna?lock=24"},
    {"id": 25, "name": "Veg Burger", "category": "Fast Food", "description": "Crispy veggie patty with fresh salad.", "price": 140, "rating": 4.4, "image": "https://loremflickr.com/640/480/veg,burger?lock=25"},
    {"id": 26, "name": "Cheese Burger", "category": "Fast Food", "description": "Juicy burger with melted cheese.", "price": 170, "rating": 4.6, "image": "https://loremflickr.com/640/480/cheese,burger?lock=26"},
    {"id": 27, "name": "French Fries", "category": "Fast Food", "description": "Golden crispy potato fries.", "price": 100, "rating": 4.3, "image": "https://loremflickr.com/640/480/french,fries?lock=27"},
    {"id": 28, "name": "Veg Sandwich", "category": "Fast Food", "description": "Grilled sandwich with fresh vegetables.", "price": 120, "rating": 4.2, "image": "https://loremflickr.com/640/480/veg,sandwich?lock=28"},
    {"id": 29, "name": "Cheese Garlic Bread", "category": "Fast Food", "description": "Garlic bread topped with melted cheese.", "price": 145, "rating": 4.5, "image": "https://loremflickr.com/640/480/cheese,garlic,bread?lock=29"},
    {"id": 30, "name": "Wrap", "category": "Fast Food", "description": "A soft wrap packed with seasoned vegetables.", "price": 135, "rating": 4.4, "image": "https://loremflickr.com/640/480/vegetable,wrap?lock=30"},
    {"id": 31, "name": "Upma", "category": "Tiffins", "description": "Savory semolina cooked with vegetables.", "price": 80, "rating": 4.3, "image": "https://loremflickr.com/640/480/upma?lock=31"},
    {"id": 32, "name": "Poha", "category": "Tiffins", "description": "Light flattened rice with peanuts and herbs.", "price": 75, "rating": 4.2, "image": "https://loremflickr.com/640/480/poha?lock=32"},
    {"id": 33, "name": "Rava Dosa", "category": "Tiffins", "description": "Thin crisp dosa made from semolina.", "price": 115, "rating": 4.5, "image": "https://loremflickr.com/640/480/rava,dosa?lock=33"},
    {"id": 34, "name": "Onion Uttapam", "category": "Tiffins", "description": "Thick dosa topped with onion and herbs.", "price": 125, "rating": 4.6, "image": "https://loremflickr.com/640/480/onion,uttapam?lock=34"},
    {"id": 35, "name": "Mysore Bonda", "category": "Tiffins", "description": "Soft fried dumplings served with chutney.", "price": 90, "rating": 4.4, "image": "https://loremflickr.com/640/480/mysore,bonda?lock=35"},
    {"id": 36, "name": "Punugulu", "category": "Tiffins", "description": "Crispy fermented-rice fritters.", "price": 85, "rating": 4.3, "image": "https://loremflickr.com/640/480/punugulu?lock=36"},
    {"id": 37, "name": "Chocolate Brownie", "category": "Desserts", "description": "Rich fudgy chocolate brownie.", "price": 150, "rating": 4.8, "image": "https://loremflickr.com/640/480/chocolate,brownie?lock=37"},
    {"id": 38, "name": "Gulab Jamun", "category": "Desserts", "description": "Soft milk dumplings in rose syrup.", "price": 110, "rating": 4.7, "image": "https://loremflickr.com/640/480/gulab,jamun?lock=38"},
    {"id": 39, "name": "Rasmalai", "category": "Desserts", "description": "Chilled cottage cheese in sweet saffron milk.", "price": 140, "rating": 4.6, "image": "https://loremflickr.com/640/480/rasmalai?lock=39"},
    {"id": 40, "name": "Ice Cream", "category": "Desserts", "description": "Creamy chilled ice cream in a classic flavor.", "price": 100, "rating": 4.5, "image": "https://loremflickr.com/640/480/ice,cream?lock=40"},
    {"id": 41, "name": "Cheesecake", "category": "Desserts", "description": "Creamy baked cheesecake with a biscuit base.", "price": 180, "rating": 4.7, "image": "https://loremflickr.com/640/480/cheesecake?lock=41"},
    {"id": 42, "name": "Chocolate Lava Cake", "category": "Desserts", "description": "Warm chocolate cake with a molten center.", "price": 190, "rating": 4.8, "image": "https://loremflickr.com/640/480/chocolate,lava,cake?lock=42"},
    {"id": 43, "name": "Fresh Lime Juice", "category": "Beverages", "description": "Refreshing lime juice with a hint of salt.", "price": 70, "rating": 4.4, "image": "https://loremflickr.com/640/480/fresh,lime,juice?lock=43"},
    {"id": 44, "name": "Mango Milkshake", "category": "Beverages", "description": "Chilled mango shake with creamy milk.", "price": 130, "rating": 4.7, "image": "https://loremflickr.com/640/480/mango,milkshake?lock=44"},
    {"id": 45, "name": "Cold Coffee", "category": "Beverages", "description": "Chilled coffee blended until smooth.", "price": 120, "rating": 4.6, "image": "https://loremflickr.com/640/480/cold,coffee?lock=45"},
    {"id": 46, "name": "Strawberry Milkshake", "category": "Beverages", "description": "Creamy strawberry milkshake.", "price": 135, "rating": 4.5, "image": "https://loremflickr.com/640/480/strawberry,milkshake?lock=46"},
    {"id": 47, "name": "Badam Milk", "category": "Beverages", "description": "Chilled almond milk with saffron.", "price": 110, "rating": 4.4, "image": "https://loremflickr.com/640/480/badam,milk?lock=47"},
    {"id": 48, "name": "Watermelon Juice", "category": "Beverages", "description": "Freshly blended watermelon juice.", "price": 80, "rating": 4.3, "image": "https://loremflickr.com/640/480/watermelon,juice?lock=48"},
    {"id": 49, "name": "Chicken Biryani", "category": "Biryani & Meals", "description": "Fragrant basmati rice layered with spiced chicken.", "price": 260, "rating": 4.8, "image": "https://loremflickr.com/640/480/chicken,biryani?lock=49"},
    {"id": 50, "name": "Veg Biryani", "category": "Biryani & Meals", "description": "Aromatic rice cooked with vegetables and spices.", "price": 210, "rating": 4.6, "image": "https://loremflickr.com/640/480/veg,biryani?lock=50"},
    {"id": 51, "name": "Paneer Biryani", "category": "Biryani & Meals", "description": "Basmati rice layered with paneer and spices.", "price": 230, "rating": 4.7, "image": "https://loremflickr.com/640/480/paneer,biryani?lock=51"},
    {"id": 52, "name": "South Indian Meals", "category": "Biryani & Meals", "description": "A complete meal with rice, curries and sides.", "price": 180, "rating": 4.5, "image": "https://loremflickr.com/640/480/south,indian,meals?lock=52"},
    {"id": 53, "name": "North Indian Thali", "category": "Biryani & Meals", "description": "A balanced platter of North Indian favorites.", "price": 220, "rating": 4.7, "image": "https://loremflickr.com/640/480/north,indian,thali?lock=53"},
    {"id": 54, "name": "Egg Biryani", "category": "Biryani & Meals", "description": "Fragrant biryani with spiced boiled eggs.", "price": 200, "rating": 4.5, "image": "https://loremflickr.com/640/480/egg,biryani?lock=54"},
]

for item in MENU:
    item["image"] = f"/dish-images/{item['id']}.svg"

ITEM_ICONS = {
    "Masala Dosa": "🥞", "Idli Sambar": "🍲", "Plain Dosa": "🥞",
    "Pesarattu": "🫓", "Pongal": "🍚", "Medu Vada": "🍩",
    "Paneer Butter Masala": "🍛", "Butter Naan": "🫓", "Chole Bhature": "🥘",
    "Dal Makhani": "🥣", "Aloo Paratha": "🫓", "Palak Paneer": "🥬",
    "Veg Fried Rice": "🍚", "Veg Noodles": "🍜", "Gobi Manchurian": "🥦",
    "Spring Rolls": "🌯", "Schezwan Rice": "🍚", "Chilli Paneer": "🧀",
    "Margherita Pizza": "🍕", "Veg Cheese Pizza": "🍕", "White Sauce Pasta": "🍝",
    "Red Sauce Pasta": "🍝", "Garlic Bread": "🥖", "Veg Lasagna": "🍲",
    "Veg Burger": "🍔", "Cheese Burger": "🍔", "French Fries": "🍟",
    "Veg Sandwich": "🥪", "Cheese Garlic Bread": "🥖", "Wrap": "🌯",
    "Upma": "🥣", "Poha": "🍚", "Rava Dosa": "🥞",
    "Onion Uttapam": "🥞", "Mysore Bonda": "🍩", "Punugulu": "🍩",
    "Chocolate Brownie": "🍫", "Gulab Jamun": "🍩", "Rasmalai": "🥛",
    "Ice Cream": "🍨", "Cheesecake": "🍰", "Chocolate Lava Cake": "🍰",
    "Fresh Lime Juice": "🍋", "Mango Milkshake": "🥭", "Cold Coffee": "☕",
    "Strawberry Milkshake": "🍓", "Badam Milk": "🥛", "Watermelon Juice": "🍉",
    "Chicken Biryani": "🍛", "Veg Biryani": "🍚", "Paneer Biryani": "🍛",
    "South Indian Meals": "🍱", "North Indian Thali": "🍛", "Egg Biryani": "🍳",
}


@app.get("/dish-images/<int:item_id>.svg")
def dish_image(item_id):
    item = next((food for food in MENU if food["id"] == item_id), None)
    if item is None:
        return jsonify({"error": "Dish not found"}), 404

    icon = ITEM_ICONS[item["name"]]
    name = escape(item["name"])
    category = escape(item["category"])
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480">
    <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff4e7"/><stop offset="1" stop-color="#f5c59e"/></linearGradient></defs>
    <rect width="640" height="480" rx="28" fill="url(#bg)"/>
    <circle cx="320" cy="205" r="120" fill="#fff" opacity=".9"/>
    <text x="320" y="235" text-anchor="middle" font-size="115">{icon}</text>
    <rect x="55" y="350" width="530" height="88" rx="20" fill="#ffffff" opacity=".94"/>
    <text x="320" y="385" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" font-weight="700" fill="#34281f">{name}</text>
    <text x="320" y="416" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" fill="#776d64">{category}</text>
    </svg>"""
    return Response(svg, mimetype="image/svg+xml")


@app.get("/api/menu")
def get_menu():
    return jsonify(MENU)


@app.post("/api/orders")
def receive_order():
    order = request.get_json(silent=True)
    if not order:
        return jsonify({"error": "Order details are required"}), 400
    return jsonify({"message": "Order received", "order": order}), 201


@app.get("/api/health")
def health():
    return jsonify({"status": "ok"})


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
