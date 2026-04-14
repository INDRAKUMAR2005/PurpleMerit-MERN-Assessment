# Purple Merit User Management System

A full-stack modern web application built with the MERN stack (MongoDB, Express, React, Node.js) featuring Role-Based Access Control (RBAC), sophisticated premium UI/UX, and complete user lifecycle capabilities.

## 🚀 Features

- **Authentication**: Secure JWT-based registration and login system with encrypted bcrypt passwords.
- **RBAC (Role Based Access Control)**:
  - **Admin**: Full control to create, modify, view, and delete any user and define their roles.
  - **Manager**: Ability to view users and modify non-admin profiles. Cannot assign Admin roles.
  - **User**: Restricted access; can only view and update their own credentials/profile on the secure dashboard.
- **Aesthetics & UI**: Utilizes modern glassmorphism UI, vibrant colors, custom gradients, and Framer Motion for smooth micro-animations. Developed exactly as per "Premium & High-End" UX constraints.
- **Security Checkpoints**: 
  - Express rate limiting for excessive requests over time (`express-rate-limit`)
  - Helmet for secure HTTP headers (`helmet`)
  - NoSQL injection prevention (`express-mongo-sanitize`)
  - Secure and HTTP-only cookie configuration for JWT.

## 🛠️ Technology Stack

**Frontend:**
- React (Vite)
- Zustand (Global State Management)
- Tailwind CSS (Premium glass container styling)
- Framer Motion (Smooth UI micro-interaction animations)
- Lucide React (Crisp iconography)
- React Router DOM (Navigation protection logic)
- Axios (Intercepting requests and cookies)

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose (ODM)
- JSON Web Token (Session Handling inside Cookies)
- Bcrypt.js (Password cryptography)

## 📦 Setting Up Locally

### Prerequisites
- Node.js (v18+)
- MongoDB server running locally or a MongoDB Atlas connection string.

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd user-management-system
```

### 2. Backend Setup
```bash
cd backend
npm install
```
- Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/nexus-db
JWT_SECRET=super_secret_jwt_key_you_should_change
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```
- Start the development server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```
- The frontend proxy is pointed automatically to `http://localhost:5000/api` via the `useAuthStore` default configuration.
- Start the Vite development server:
```bash
npm run dev
```

## 🗺️ Database Models

**User Collection Details:**
- `name` (String, required)
- `email` (String, unique, required)
- `password` (String, encrypted, required)
- `role` (Enum [Admin, Manager, User], default: User)
- `status` (Enum [active, inactive], default: active)
- `createdBy` / `updatedBy` (ObjectId ref User)
- `timestamps` (Boolean true)

*(Note: Passwords are automatically omitted in default API responses configured via schema `.toJSON()` methods).*

## 🚢 Deployment Guidelines

### Backend (Render / Railway / Heroku format)
1. Provision a free backend on a cloud platform like Render.
2. Put the root directly as `./backend`. Configure Node script: `npm install` for build, `node index.js` for execution.
3. Configure Environment Variables in the deployed host panel (use a real MongoDB Atlas URL and production secret).

### Frontend (Vercel / Netlify format)
1. Import the same repository to Vercel/Netlify.
2. Change the root folder to `./frontend`. 
3. Verify the API connection points directly to the deployed cloud backend URL! Instead of localhost, update `store/useAuthStore.js` `API_URL` to the publicly deployed backend URL (or pass it in `.env.production`).

## 🎥 Demonstration Video
Since this project is local at this stage, use a standard screen recording tool (Loom, OBS) while `npm run dev` handles the live preview. Capture the registration, Admin modifying privileges, Manager view capabilities, and User profile modification constraints!

---
*Developed securely and dynamically using optimal programming guidelines.*
