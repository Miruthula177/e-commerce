# GoldenShop - Full-Stack E-Commerce Application

A premium, modern e-commerce platform built with the MERN stack (MongoDB, Express, React, Node.js).

## Features
- **Sleek UI**: Premium "Midnight & Gold" theme with smooth animations (Framer Motion).
- **Authentication**: Secure JWT-based login and signup.
- **Product Catalog**: 16+ sample products across Electronics, Men, Women, and Shoes.
- **Search & Filter**: Real-time product search and category filtering.
- **Shopping Cart**: Persistent cart with quantity management.
- **Checkout**: Multi-step checkout flow with order storage.
- **Responsive**: Fully optimized for mobile, tablet, and desktop.

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally on `mongodb://localhost:27017/ecommerce`

### Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed the database (important for products):
   ```bash
   node seed.js
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   The backend will run on `http://localhost:5000`.

### Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## Folder Structure
- `backend/`: Express server, MongoDB models, JWT auth, and API routes.
- `frontend/`: React + Vite application with Context API for state management and Vanilla CSS for styling.
