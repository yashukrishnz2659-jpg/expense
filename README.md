# Expense & Subscription Tracker (MERN)

## One-time setup

### 1. Install Node.js
Download the LTS version from https://nodejs.org and install it.
Check: open a terminal and run `node -v` (should print a version number).

### 2. Create a free MongoDB Atlas database
1. Sign up at https://www.mongodb.com/atlas and create a free (M0) cluster.
2. Database Access -> Add a database user (remember username + password).
3. Network Access -> Add IP Address -> "Allow access from anywhere" (0.0.0.0/0).
4. Clusters -> Connect -> Drivers -> copy the connection string.
5. Open `backend/.env` and replace MONGO_URI with your string.
   Replace <username> and <password> with yours, and keep `/expenses` before the `?`.
   (If your password has special characters like @ or #, URL-encode them.)

## Run it (two terminals)

Terminal 1 - backend:
    cd backend
    npm install
    npm run dev
You should see: "Server running on port 5000" and "MongoDB Connected".

Terminal 2 - frontend:
    cd frontend
    npm install
    npm run dev
Open http://localhost:5173 in your browser.

## Troubleshooting
- "Could not load expenses": backend is not running, or MONGO_URI is wrong.
- "DB Connection Error": check username/password and Atlas Network Access.
- Port in use: change PORT in backend/.env and VITE_API_URL in frontend/.env.

## Deploy (optional)
- Backend -> Render/Railway: set MONGO_URI as an environment variable.
- Frontend -> Vercel/Netlify: set VITE_API_URL to your deployed backend URL + /api/expenses.
