# FoodieHub – Online Food Ordering System

A complete intermediate-level academic project built with React, Vite, Flask and browser localStorage. It includes authentication, menu browsing, cart, checkout, order tracking, wishlist, profile management and a localStorage-based admin dashboard.

## Project structure

```text
FoodieHub/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── utils/
│       ├── assets/
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
├── backend/
│   ├── app.py
│   ├── routes/
│   ├── services/
│   └── requirements.txt
└── README.md
```

## Prerequisites

- Node.js 18 or newer
- npm
- Python 3.10 or newer

## Install

Open a terminal in the project root (`FoodieHub`).

```powershell
cd frontend
npm install
cd ..\backend
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

If PowerShell blocks activation, use Command Prompt:

```cmd
.venv\Scripts\activate.bat
```

## Run

Start the backend in one terminal:

```powershell
cd backend
.venv\Scripts\Activate.ps1
python app.py
```

The Flask API runs at `http://localhost:5000`.

Start the frontend in another terminal:

```powershell
cd frontend
npm run dev
```

The website runs at `http://localhost:5173`.

## Demo accounts

- Customer: register a new account on `/register`.
- Admin: `admin@foodiehub.com` / `admin123`

## Storage and security explanation

All customer data, cart, wishlist, orders and profile changes are saved in browser localStorage. Passwords are not stored in plain text; the frontend stores a SHA-256 hash produced with Web Crypto. The Flask auth service uses an in-memory demonstration account list and is reset whenever the backend restarts.

The admin login and role checks are intentionally localStorage/browser-based demonstrations. They are not production-grade security. A real production application must use server-side authentication, secure HTTP-only cookies or tokens, authorization middleware and a secure database.

## API endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/menu`
- `GET /api/menu/categories`
- `POST /api/orders`
- `GET /api/orders/<order_id>/status`
- `GET /api/health`

The frontend uses Axios for Flask communication. Browser localStorage remains the browser-side persistence source.

## Demonstration notes

- First visit initializes sample food items.
- Cart and wishlist persist after refresh.
- Checkout creates a unique order ID, saves the order and clears the cart.
- Admin can add/edit/delete foods and update customer order status.
- The frontend still works with locally saved data if the Flask server is unavailable.
