# TalentMatch

A full-stack talent matching platform built with Next.js and Express.

## Architecture

- **Frontend**: Next.js 16 with TypeScript, React 19, and Tailwind CSS
- **Backend**: Express.js with TypeScript, MongoDB, and JWT authentication
- **Authentication**: Cookie-based JWT with httpOnly cookies
- **Middleware**: Dual-layer protection (Next.js middleware + Express middleware)

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Local installation or MongoDB Atlas account
- **npm** or **yarn** - Package manager (comes with Node.js)

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd TalentMatch
```

### 2. Install Dependencies

#### Frontend Dependencies
```bash
npm install
```

This installs:
- `next` - Next.js framework
- `react` & `react-dom` - React library
- `jsonwebtoken` & `jose` - JWT handling
- `framer-motion` - Animations
- `tailwindcss` - CSS framework
- `typescript` - Type safety
- `concurrently` - Run multiple commands

#### Backend Dependencies
```bash
cd backend
npm install
```

This installs:
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `cors` - Cross-origin resource sharing
- `cookie-parser` - Cookie handling
- `jsonwebtoken` - JWT authentication
- `dotenv` - Environment variables
- `tsx` - TypeScript execution for development

### 3. Environment Configuration

#### Root Directory `.env`
Create a `.env` file in the root directory:

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:3001

# JWT Secret (use a strong random string)
JWT_SECRET=your-secret-key-here
```

#### Backend Directory `.env`
Create a `.env` file in the `backend` directory:

```env
# Server Configuration
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/talentmatch
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/talentmatch

# JWT Secret (must match the root .env)
JWT_SECRET=your-secret-key-here

# Cookie Settings
AUTH_COOKIE_NAME=auth-token
```

---

## Running the Application

### Option 1: Run Both Frontend & Backend Together (Recommended)

```bash
npm run dev:all
```

This starts:
- Frontend on `http://localhost:3000`
- Backend on `http://localhost:3001`

### Option 2: Run Frontend & Backend Separately

#### Terminal 1 - Frontend
```bash
npm run dev
```

#### Terminal 2 - Backend
```bash
npm run dev:backend
# OR
cd backend
npm run dev
```

### Option 3: Individual Commands

#### Frontend Only
```bash
npm run dev
```

#### Backend Only
```bash
cd backend
npm run dev
```

---


## Project Structure

```
TalentMatch/
├── src/                      # Frontend source
│   └── app/                  # Next.js App Router pages
├── backend/
│   └── src/
│       ├── server.ts         # Express server entry
│       ├── config/           # Database configuration
│       ├── middleware/       # Express middleware (auth)
│       ├── models/           # MongoDB models
│       ├── routes/           # API routes
│       └── lib/              # Utilities (JWT, etc.)
├── middleware.ts             # Next.js middleware (route protection)
├── lib/                      # Frontend utilities
├── data/                     # Mock data
└── public/                   # Static assets
```

---

## Available Scripts

### Frontend Scripts
```bash
npm run dev              # Start Next.js dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
```

### Backend Scripts
```bash
npm run dev:backend      # Start backend dev server
npm run build:backend    # Build backend for production
npm run start:backend    # Start backend production server
```

### Combined Scripts
```bash
npm run dev:all          # Run both frontend and backend
```

---

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod` (for local installation)
- Check your `MONGODB_URI` in `backend/.env`
- For Atlas: Verify IP whitelist and credentials



### CORS Errors
- Verify `FRONTEND_URL` in `backend/.env` matches your frontend URL
- Check that `credentials: true` is set in CORS config

### Authentication Not Working
- Ensure JWT_SECRET matches in both `.env` files
- Clear browser cookies and try again
- Check browser console for errors

---


