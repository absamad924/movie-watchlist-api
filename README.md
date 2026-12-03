# Movie Watchlist API

A RESTful backend API for managing personal movie watchlists, built with **Node.js**, **Express**, **Prisma ORM**, and **PostgreSQL**. Supports dual-mode JWT authentication (`httpOnly` cookies for web clients and `Authorization: Bearer` headers for mobile/API clients) alongside user-scoped CRUD operations.

## Features

- **Authentication & Security:** User registration, login, logout, and password reset secured with `bcryptjs` password hashing and JSON Web Tokens (JWT).
- **Dual-Mode Auth Middleware:** Authenticates requests seamlessly via `httpOnly` cookies (`sameSite: 'strict'`) or `Authorization: Bearer <token>` headers.
- **Relational Data Modeling:** PostgreSQL database schema managed via Prisma ORM with relational foreign keys (`User`, `Movie`, `WatchListItem`) and cascade deletes.
- **User-Scoped Watchlist Management:** Add movies to a personal watchlist, update watch status (`PLANNED`, `WATCHING`, `COMPLETED`, `DROPPED`), ratings, and notes, or remove items with strict ownership verification.

## Tech Stack

- **Runtime & Framework:** Node.js, Express.js
- **Database & ORM:** PostgreSQL, Prisma ORM
- **Authentication:** `jsonwebtoken`, `bcryptjs`, `cookie-parser`

## Project Structure

```text
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.js
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── movieController.js
│   │   └── watchlistController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── movieRoutes.js
│   │   └── watchlistRoute.js
│   ├── utils/
│   │   └── generateToken.js
│   └── server.js
└── package.json
```

## Getting Started

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd backend-course
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env` file in the root directory and add the following variables:
```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/movie_watchlist?schema=public"
JWT_SECRET="your_super_secret_jwt_key"
JWT_EXPIRES_IN="7d"
NODE_ENV="development"
PORT=3000
```

### 4. Run database migrations & seed data
```bash
npx prisma migrate dev
npx prisma generate
node prisma/seed.js
```

### 5. Start the server
```bash
npm run dev
```

## API Endpoints

### Auth (`/auth`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Register a new user account |
| `POST` | `/auth/login` | Public | Authenticate user and issue JWT cookie/token |
| `POST` | `/auth/logout` | Public | Clear authentication cookie |
| `PUT` | `/auth/reset-password/:id` | Public / Protected | Update user password |

### Movies (`/movies`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/movies` | Public | Retrieve all available movies |

### Watchlist (`/watchlist`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/watchlist` | Protected | Add a movie to the authenticated user's watchlist |
| `PUT` | `/watchlist/:id` | Protected | Update status, rating, or notes for a watchlist item |
| `DELETE` | `/watchlist/:id` | Protected | Remove an item from the user's watchlist |