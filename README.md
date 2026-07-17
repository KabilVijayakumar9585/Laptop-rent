# 💻 LaptopRent Pro

A modern laptop rental booking web application built with React + Vite, Tailwind CSS, FastAPI, and PostgreSQL.

## Features

| Feature | Description |
|---------|-------------|
| 🏠 **Home Page** | Hero section, featured laptops, search bar, category browsing, latest offers |
| 💻 **Browse Laptops** | View all laptops with search, filter by brand/category/price range |
| 📄 **Laptop Details** | Full specifications, description, rental pricing, availability |
| 📅 **Rent Laptop** | Customer name, phone, rental date, days, auto-calculated total |
| 🔄 **Return Laptop** | Mark laptop as returned, auto-updates availability |
| 📜 **Rental History** | Full history with filters (All / Active / Returned) |
| 🛠 **Admin Panel** | Dashboard stats, total revenue, add/edit/delete laptops, view all rentals |

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Backend | Python FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| HTTP Client | Axios |

## Project Structure

```
laptop-rental-app/
├── backend/
│   ├── main.py          # FastAPI app + all endpoints
│   ├── database.py      # PostgreSQL connection + SQLAlchemy
│   ├── models.py        # Laptop & Rental ORM models
│   ├── schemas.py       # Pydantic request/response schemas
│   ├── seed.py          # 20 sample laptops across 5 categories
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx          # Routes
│   │   ├── api.js           # Axios API service
│   │   ├── index.css        # Tailwind import
│   │   ├── Navbar.jsx
│   │   ├── Home.jsx         # Hero + featured + categories
│   │   ├── BrowseLaptops.jsx # Search + filter
│   │   ├── LaptopDetails.jsx
│   │   ├── RentLaptop.jsx
│   │   ├── ReturnLaptop.jsx
│   │   ├── RentalHistory.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── AdminLaptops.jsx # Add/edit/delete
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Python 3.10+
- Node.js 18+
- PostgreSQL (running on localhost:5432)

### 1. Database Setup
```sql
CREATE DATABASE laptop_rental;
```
(Update credentials in `backend/database.py` if needed)

### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
python seed.py          # Seed 20 sample laptops
uvicorn main:app --reload --port 8000
```

API available at: http://localhost:8000
Swagger docs: http://localhost:8000/docs

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

App available at: http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/laptops` | List all laptops (supports search, brand, category, price_min, price_max, available filters) |
| GET | `/api/laptops/{id}` | Get laptop by ID |
| POST | `/api/laptops` | Create new laptop |
| PUT | `/api/laptops/{id}` | Update laptop |
| DELETE | `/api/laptops/{id}` | Delete laptop |
| POST | `/api/rent` | Rent a laptop |
| PUT | `/api/return/{id}` | Return a rented laptop |
| GET | `/api/rentals` | List rentals (supports status filter) |
| GET | `/api/dashboard` | Dashboard stats (total, available, rented, revenue, recent) |

## Sample Data
20 laptops across 5 categories:
- **Gaming** (4): ASUS ROG, Razer Blade, MSI Katana, Acer Nitro
- **Business** (4): Dell XPS, ThinkPad T14, HP EliteBook, Surface Laptop
- **Student** (4): Dell Inspiron, Acer Swift, ASUS Vivobook, IdeaPad
- **Creative** (4): MacBook Pro, HP Spectre, Galaxy Book, MacBook Air
- **Ultrabook** (4): LG Gram, Dell XPS 13, ASUS ZenBook, Acer Swift Edge
