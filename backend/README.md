# GiftGalaxy Backend (Node.js + Express + MongoDB)

REST API backend for the **GiftGalaxy** personalized gift recommendation platform.

## Setup

```bash
cd backend
npm install
cp .env.example .env
```

Update `.env` with your `MONGO_URI` (local MongoDB or MongoDB Atlas) and a strong `JWT_SECRET`.

## Seed Database

Loads the 24 curated gifts from the frontend plus a default admin account:

```bash
npm run seed
```

## Run Server

```bash
npm run dev
```

Health check: `http://localhost:5000/api/health`

## API Endpoints

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Login and receive JWT |
| `GET` | `/api/auth/profile` | User | Get current user profile |
| `PUT` | `/api/auth/profile` | User | Update name / preferences |
| `GET` | `/api/gifts` | Public | List/filter/search/sort gifts |
| `GET` | `/api/gifts/:id` | Public | Get gift by Mongo ID or slug |
| `POST` | `/api/recommendations` | Optional | Score & rank personalized gifts |
| `GET` | `/api/recommendations/history` | User | View saved recommendation history |
| `GET` | `/api/wishlist` | User | Get user wishlist |
| `POST` | `/api/wishlist` | User | Add gift to wishlist |
| `DELETE` | `/api/wishlist/:id` | User | Remove gift from wishlist |
| `GET` | `/api/admin/stats` | Admin | Dashboard stats |
| `POST` | `/api/admin/gifts` | Admin | Add a gift |
| `PUT` | `/api/admin/gifts/:id` | Admin | Update a gift |
| `DELETE` | `/api/admin/gifts/:id` | Admin | Delete a gift |
