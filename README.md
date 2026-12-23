# FoodieHub

A beginner-friendly full-stack food ordering application built with React, HTML, CSS, JavaScript, Python and Flask.

The menu uses real photographic dish images for all 54 dishes.

## Project location

`C:\Users\sahas\OneDrive\Desktop\food application`

## Run again

Terminal 1:

```powershell
cd backend
py -m pip install -r requirements.txt
py app.py
```

Terminal 2:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173/`. The backend runs at `http://127.0.0.1:5000`.

## Data and APIs

Cart items, customer details and order history are saved in browser LocalStorage. Flask provides `GET /api/menu`, `POST /api/orders`, and `GET /api/health`.
