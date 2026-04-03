# 🚗 AutoBazaar — Car Selling Platform

A full-stack car marketplace web application inspired by PakWheels. Built with vanilla HTML, CSS, and JavaScript on the frontend, Express.js on the backend, and PostgreSQL as the database.

---

## 📌 Project Overview

AutoBazaar allows users to buy and sell cars online. Sellers can post detailed car listings with photos, and buyers can browse, filter, search, and save their favorite cars. The platform includes user authentication, image uploads, and a personal dashboard.

---

## ✨ Features

- **User Authentication** — Register, login, logout with JWT-based sessions
- **Post Car Ads** — Sell your car with title, specs, photos, price, and description
- **Browse & Search** — Filter cars by make, model, year, price, city, fuel type, transmission
- **Car Detail Page** — Full specs, image gallery, and seller contact info
- **Favorites** — Save cars to your personal favorites list
- **Dashboard** — Manage your listings and saved cars
- **Image Uploads** — Upload up to 10 photos per listing (5MB each)
- **Responsive Design** — Works on desktop and mobile

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| File Uploads | Multer |
| DB Driver | node-postgres (pg) |

---

## 📁 Project Structure

```
car_selling_app/
├── backend/
│   ├── config/
│   │   ├── db.js           # PostgreSQL connection pool
│   │   ├── schema.sql      # Database table definitions
│   │   └── seed.sql        # Sample data for testing
│   ├── controllers/
│   │   ├── authController.js   # Register, login, favorites logic
│   │   └── carController.js    # Car CRUD logic
│   ├── middleware/
│   │   ├── auth.js         # JWT verification middleware
│   │   └── upload.js       # Multer image upload middleware
│   ├── models/
│   │   ├── carModel.js     # All SQL queries for cars
│   │   └── userModel.js    # All SQL queries for users
│   ├── routes/
│   │   ├── authRoutes.js   # /api/auth/* endpoints
│   │   └── carRoutes.js    # /api/cars/* endpoints
│   ├── uploads/            # Uploaded car images stored here
│   └── server.js           # Entry point
├── frontend/
│   ├── css/
│   │   └── style.css       # All styles
│   ├── js/
│   │   ├── utils.js        # Shared utilities, API helper, auth state
│   │   ├── main.js         # Homepage logic
│   │   ├── listing.js      # Browse/filter page logic
│   │   ├── detail.js       # Car detail page logic
│   │   ├── auth.js         # Login/register logic
│   │   ├── post-ad.js      # Post ad form logic
│   │   └── dashboard.js    # User dashboard logic
│   ├── index.html          # Homepage
│   ├── listing.html        # Browse cars page
│   ├── detail.html         # Single car detail page
│   ├── post-ad.html        # Post a car ad page
│   ├── auth.html           # Login & register page
│   └── dashboard.html      # User dashboard page
├── .env                    # Environment variables
├── package.json
└── README.md
```

---

## ⚙️ Prerequisites

Make sure you have these installed before running the project:

- [Node.js](https://nodejs.org/) v18 or higher
- [PostgreSQL](https://www.postgresql.org/) v14 or higher
- [pgAdmin](https://www.pgadmin.org/) (optional, for managing the database visually)

---

## 🚀 How to Run

### 1. Clone or download the project

```bash
git clone <your-repo-url>
cd car_selling_app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Open the `.env` file and update it with your PostgreSQL credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=car_selling_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password
JWT_SECRET=any_random_secret_string
PORT=3001
```

### 4. Create the database

Open PowerShell or your terminal:

```bash
psql -U postgres -c "CREATE DATABASE car_selling_db;"
```

### 5. Run the schema to create tables

```bash
psql -U postgres -d car_selling_db -f backend/config/schema.sql
```

Or open **pgAdmin**, select `car_selling_db`, open the Query Tool, paste the contents of `backend/config/schema.sql` and press **F5**.

### 6. (Optional) Load sample data

```bash
psql -U postgres -d car_selling_db -f backend/config/seed.sql
```

### 7. Start the server

```bash
node backend/server.js
```

You should see:
```
Server running on http://localhost:3001
Connected to PostgreSQL database
```

### 8. Open the app

Visit `http://localhost:3001` in your browser.

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login and get token | No |
| GET | `/api/auth/profile` | Get logged-in user profile | Yes |
| GET | `/api/auth/favorites` | Get saved cars | Yes |
| POST | `/api/auth/favorites/toggle` | Save or unsave a car | Yes |

### Cars
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| GET | `/api/cars` | Get all cars with filters | No |
| GET | `/api/cars/featured` | Get latest 8 cars for homepage | No |
| GET | `/api/cars/:id` | Get single car details | No |
| POST | `/api/cars` | Post a new car listing | Yes |
| PUT | `/api/cars/:id` | Update your listing | Yes |
| DELETE | `/api/cars/:id` | Delete your listing | Yes |
| GET | `/api/cars/my-listings` | Get your own listings | Yes |

### Query Parameters for `GET /api/cars`
```
make, model, year_min, year_max, price_min, price_max,
city, fuel_type, transmission, condition, sort, page, limit
```

---

## 🗄️ Database Schema

```
users         → id, name, email, password, phone, city
cars          → id, user_id, title, make, model, year, price, mileage,
                fuel_type, transmission, body_type, color, city,
                description, condition, status
car_images    → id, car_id, image_url, is_primary
favorites     → id, user_id, car_id
```

---

## 🔐 Authentication Flow

1. User registers or logs in → backend returns a JWT token
2. Token is stored in `localStorage` on the browser
3. Every protected API request sends the token in the `Authorization: Bearer <token>` header
4. Backend middleware verifies the token before allowing access

---

## 🐛 Common Issues

**`password authentication failed for user "postgres"`**
→ Update `DB_PASSWORD` in your `.env` file with your correct PostgreSQL password.

**`relation "users" does not exist`**
→ You haven't run the schema yet. Follow Step 5 above.

**`EADDRINUSE: address already in use :::3001`**
→ Another process is using the port. Kill it:
```powershell
netstat -ano | findstr :3001
taskkill /PID <PID_NUMBER> /F
```

**`Failed to fetch` on the frontend**
→ Make sure the server is running and the port in `frontend/js/utils.js` matches your `.env` PORT value.

---

## 👤 Author

Built as a learning project demonstrating full-stack MVC architecture with Node.js, Express, PostgreSQL, and vanilla JavaScript.
