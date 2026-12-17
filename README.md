# FitZone — Gym Membership Management Platform

FitZone is a full-stack gym membership management platform built with the MERN stack and TypeScript, featuring a dark high-contrast athletic UI, membership plan management, user and admin dashboards, and Razorpay payment integration.

## Technology Stack

### Frontend (`client/`)
- React.js + Vite
- TypeScript
- Tailwind CSS (configured with FitZone design tokens)
- React Router DOM
- Axios
- Lucide React

### Backend (`server/`)
- Node.js + Express.js
- TypeScript
- MongoDB Atlas + Mongoose ODM
- Zod (request & environment validation)
- Helmet, CORS, Cookie Parser, dotenv

## Project Structure

```text
fitzone/
├── client/                  # React + Vite + TypeScript frontend
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/        # Axios client (/api/v1 with credentials)
│   │   ├── types/
│   │   └── utils/
│   ├── index.html
│   ├── tailwind.config.ts
│   └── vite.config.ts       # /api proxy -> http://localhost:5000
├── server/                  # Express + TypeScript backend
│   ├── src/
│   │   ├── config/          # Zod env validation & MongoDB connection
│   │   ├── controllers/
│   │   ├── middlewares/     # Error & 404 handlers
│   │   ├── models/
│   │   ├── routes/          # API v1 routes (/api/v1/health)
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/           # ApiError, asyncHandler
│   │   ├── validators/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   └── tsconfig.json
├── design-perference/       # Google Stitch UI/UX design references
├── prd.md                   # Product Requirements Document
├── .gitignore
└── README.md
```

## Prerequisites

- **Node.js** `v20+` (tested on `v22.16.0`)
- **npm** `v10+`
- **MongoDB Atlas** cluster URI (or local MongoDB instance)

## Installation

Install dependencies separately for both `server` and `client`:

```bash
# 1. Install backend dependencies
cd server
npm install

# 2. Install frontend dependencies
cd ../client
npm install
```

## Environment Variable Setup

Create your backend `.env` file from the example template:

```bash
cd server
cp .env.example .env
```

On Windows PowerShell:

```powershell
cd server
Copy-Item .env.example .env
```

Update `server/.env` with your actual values:

| Variable | Description |
|---|---|
| `PORT` | Backend server port (default: `5000`) |
| `NODE_ENV` | `development`, `production`, or `test` |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `CLIENT_URL` | Frontend origin allowed by CORS (default: `http://localhost:5173`) |
| `JWT_SECRET` | Secret key used to sign JWT auth cookies |
| `RAZORPAY_KEY_ID` | Razorpay Test/Live Key ID |
| `RAZORPAY_KEY_SECRET` | Razorpay Secret Key (backend only) |
| `RAZORPAY_WEBHOOK_SECRET` | Razorpay Webhook signing secret |
| `ADMIN_EMAIL` | Initial admin email used by `npm run seed:admin` |
| `ADMIN_PASSWORD` | Initial admin password used by `npm run seed:admin` |

> Never commit `.env` files or real credentials to version control.

## Running the Application

Run the backend and frontend in two separate terminals:

### 1. Start the Backend (`server/`)

```bash
cd server
npm run dev
```

The API server runs at `http://localhost:5000`. Verify the health endpoint:
- `GET http://localhost:5000/api/v1/health`

### 2. Start the Frontend (`client/`)

```bash
cd client
npm run dev
```

The frontend runs at `http://localhost:5173` and automatically proxies `/api/*` requests to `http://localhost:5000`.

## Useful Scripts

- **Backend (`server/`):** `npm run dev`, `npm run typecheck`, `npm run build`, `npm start`
- **Frontend (`client/`):** `npm run dev`, `npm run typecheck`, `npm run build`, `npm run preview`
