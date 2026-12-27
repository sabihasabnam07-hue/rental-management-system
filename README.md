# RentNest: Rental Management System (MERN)

Manage properties, tenants and rental bookings, with login, role-based access, search, filters,
pagination, image upload and a live dashboard.

**Stack:** React (Vite), React Router, Tailwind CSS, Axios, Context API, Lucide, React Hot Toast,
Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, express-rate-limit, Multer, Cloudinary, Zod (validation).

## 1. Run it locally

You need Node.js 22.12 or newer, and MongoDB (local, or a free MongoDB Atlas cluster).

```bash
# Terminal 1: backend
cd server
npm install
cp .env.example .env      # then fill in the values (Windows: copy .env.example .env)
npm run dev               # http://localhost:3000

# Terminal 2: frontend
cd client
npm install
cp .env.example .env
npm run dev               # http://localhost:5173
```

Make an admin: register in the app, then run `npm run make-admin -- you@example.com` inside `server/`.

## 2. Environment variables

| File | Name | Meaning |
|---|---|---|
| server/.env | PORT | API port (3000) |
| | MONGODB_URI | MongoDB connection string |
| | JWT_SECRET | Long random text used to sign tokens |
| | JWT_EXPIRES_IN | Optional, default 7d |
| | CLIENT_URL | Frontend address allowed by CORS (comma separated, no trailing slash) |
| | CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET | From cloudinary.com > Dashboard |
| client/.env | VITE_API_URL | API address ending in `/api` |

Without the Cloudinary values everything works except image upload, which shows a message. Never commit `.env`.

## 3. Who can do what

| Action | User | Admin |
|---|---|---|
| View all properties | Yes | Yes |
| Edit or delete a property | Own only | Any |
| See, edit or delete tenants | Own only | Any |
| Create a booking | Available property, own tenant | Same, any tenant |
| See a booking | Made by them, or on their property | All |
| Approve, reject, complete | Property owner | Any |
| Dashboard figures | Own records | Everything |
| List all accounts | No | Yes |

### Booking rules
- Status flow: `Pending -> Approved -> Completed`, or `Pending -> Rejected`.
- Approving sets the property to **Rented**. Completing, or cancelling an approved booking, sets it back to **Available**.
- A property can have only one Approved booking (atomic update plus a unique database index).
- Only Pending bookings can be edited. "Cancel" deletes the booking. Completed bookings can be deleted only by an admin.
- The rent is the listed rent unless the property owner or an admin changes it.
- A property or tenant with Approved or Completed bookings cannot be deleted.

## 4. API

Responses are `{ "success": true, "message": "...", "data": ... }` or `{ "success": false, "message": "..." }`.
Protected routes need the header `Authorization: Bearer <token>`.

| Method | Route | Notes |
|---|---|---|
| POST | /api/auth/register | name, email, password (8+) |
| POST | /api/auth/login | email, password |
| POST | /api/auth/logout | Cancels the user's tokens |
| GET | /api/auth/me | Logged-in user |
| PUT | /api/auth/me | name, profileImage (file) |
| GET | /api/users | Admin only |
| POST, GET | /api/properties | POST accepts multipart field `image` |
| GET, PUT, DELETE | /api/properties/:id | |
| POST, GET | /api/tenants | multipart field `profileImage` |
| GET, PUT, DELETE | /api/tenants/:id | |
| POST, GET | /api/bookings | property, tenant, moveInDate, moveOutDate?, securityDeposit, monthlyRent? |
| GET, PUT, DELETE | /api/bookings/:id | |
| PATCH | /api/bookings/:id/status | status: Approved, Rejected or Completed |
| GET | /api/dashboard/stats | |
| GET | /api/dashboard/recent-properties | |
| GET | /api/dashboard/recent-bookings | |

Query parameters (all optional; `page` and `limit` up to 100 on every list):

- Properties: `search` (title, address, city), `title`, `address`, `city`, `propertyType`, `status` (comma list), `minRent`, `maxRent`, `bedrooms`, `mine=true`, `sort` = `newest`, `rent_asc` or `rent_desc`
- Tenants: `search` (name, email, phone), `name`, `email`, `phone`
- Bookings: `status` (comma list), `property`, `from`, `to` (move-in date)

## 5. Tests

With MongoDB running: `cd server && npm test`. The tests use the database `rental_api_test` (cleared on each run)
and a fake Cloudinary, so they do not touch your data or account.

## 6. Deploy

**Database (MongoDB Atlas):** create a free cluster and a database user, allow network access
(`0.0.0.0/0` for Render's free plan), and copy the connection string. Add a database name such as `/rental_db` before the `?`.

**Backend (Render):** New > Web Service > your repository.
Root directory `server`, build command `npm install`, start command `npm start`.
Add the server environment variables, plus `NODE_VERSION=22.12.0`. Render sets `PORT` itself.

**Frontend (Vercel):** New Project > your repository. Root directory `client`, framework Vite.
Set `VITE_API_URL=https://YOUR-API.onrender.com/api`.
(Netlify: base `client`, build `npm run build`, publish `client/dist`.)

Then set `CLIENT_URL` on Render to the frontend address and redeploy. A free Render service sleeps when idle,
so open the site a minute before your demonstration.

## 7. Push to GitHub

Create an empty repository on GitHub, then in this folder:

```bash
git init
git add .
git status          # check that no .env file is listed
git commit -m "Rental Management System"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/rental-management-system.git
git push -u origin main
```

## 8. Viva notes

- **Request path:** route > middleware (protect, upload, validate) > controller > service > model.
- **Passwords:** stored only as bcrypt hashes; `select: false` keeps them out of queries.
- **Token storage:** localStorage keeps you logged in after refresh. Its weakness is that injected scripts could read it;
  an httpOnly cookie avoids that but needs extra setup when frontend and API are on different domains.
  Logout raises `tokenVersion`, so old tokens stop working (on all devices).
- **Double booking:** `findOneAndUpdate({ status: "Available" })` checks and changes in one step.
- **Search safety:** user text is escaped before it goes into `$regex`.
- **Rate limit:** 20 login/register attempts per 15 minutes per IP. Restart the server to reset it while practising.

See [FILE_GUIDE.md](FILE_GUIDE.md) for the purpose of every file.
