# Invoice Generator (MERN)

A web app for freelancers and small businesses to manage clients and create invoices.

## Live Links
- App: https://invoice-generator-app-alpha-eosin.vercel.app
- API: https://invoice-generator-api-zeta.vercel.app

## Features
- Register and login (JWT, hashed passwords)
- Admin role to view all users
- Add, edit and delete clients
- Create, edit and delete invoices with multiple items
- Automatic total with tax and discount
- Invoice status: Draft, Sent, Paid
- Dashboard with paid and unpaid amounts
- PDF download

## Tech Stack
React (Vite), Node.js, Express, MongoDB Atlas, Mongoose, Vercel

## Run Locally
Backend:
    cd backend
    npm install
    npm start

Frontend:
    cd frontend
    npm install
    npm run dev

## Environment Variables (backend/.env)
- MONGO_URI
- JWT_SECRET
- PORT

## API Routes
- POST /api/auth/register, /api/auth/login
- GET, POST /api/clients | PUT, DELETE /api/clients/:id
- GET, POST /api/invoices | PUT, DELETE /api/invoices/:id
- GET /api/admin/users (admin only)

## Deployment
Push to GitHub. Vercel deploys both projects automatically.
Backend root: backend. Frontend root: frontend (set VITE_API_URL).