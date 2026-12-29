# Kinetic Monolith — MERN portfolio

React/Vite + Tailwind 3 + GSAP, Express + MongoDB/Mongoose. Converted from the original HTML design. Contact messages are stored in MongoDB; email notifications are not configured.

## Run locally
Use Node.js 22.12+ and npm. Create a MongoDB Atlas database user and allow your IP (or use a local MongoDB URI).

```sh
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
```

In another terminal:
```sh
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173. On Windows PowerShell use `Copy-Item .env.example .env` instead of cp. Do not commit .env files. Install generates package-lock.json in each directory; commit those.

## Deploy
Deploy frontend on Vercel with root directory `frontend`, build `npm run build`, output `dist`. Set `VITE_API_URL` to the deployed backend origin before building. Deploy backend on Render with root `backend`, build `npm install`, start `npm start`. Set `MONGODB_URI`, `CLIENT_URL` (frontend origin), and optionally PORT (provided by host). Configure Atlas network access for the backend. Rate limiting is in-memory; configure a trusted proxy and shared rate-limit store for production scaling. Add spam protection and email notifications if needed.

Review profile metrics, project descriptions, links and education dates before publishing. GitHub modal links currently point to the profile, as in the original. Contact form stores messages in MongoDB; it does not send email. No admin dashboard is included.
