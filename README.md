# E-Commerce Web Application

A basic full-stack online store with product management, cart, checkout, login, role-based access, and order tracking.

## Features

- Product catalog with search and product details
- User authentication with JWT
- Admin and user roles
- Cart and checkout workflow
- Order history and status tracking
- MongoDB database integration

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file based on `.env.example`.
3. Start the server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5000` in your browser.

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` (admin)
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)
- `POST /api/orders`
- `GET /api/orders`
- `GET /api/orders/:id`
- `PUT /api/orders/:id/status` (admin)

## Seed Data

Run `npm run seed` to create a default admin user and sample products.
