# JobTrack – Job Application Tracker

A small MERN application for job seekers to keep their applications organized. A registered user can log in, add a job application, edit its status, view their job list, delete a record and see a dashboard summary.

## Features

- Registration and login with BCrypt password hashing and JWT.
- Job CRUD: company, job role, status.
- Five statuses: Applied, Assessment, Interview, Selected and Rejected.
- Dashboard with total and status counts.
- Validate inputs, handle common errors and restrict each user's access to their own jobs.

## Technologies

MongoDB, Express, React, Node.js, Mongoose, JWT, bcryptjs, Vite. ES modules (import/export) throughout.

## Structure

```
backend/
  middleware/auth.js
  models/user.js
  models/job.js
  routes/authRoutes.js
  routes/jobRoutes.js
  routes/server.js
  package.json
  .env.example
frontend/
  src/App.jsx
  src/api.js
  src/components/AuthForm.jsx
  src/components/ApplicationForm.jsx
  src/components/Dashboard.jsx
  src/main.jsx
  src/styles.css
  package.json
```

React → Express route → JWT check (protected routes) → Mongoose → MongoDB → JSON response → React.

## Setup and run (Windows PowerShell)

Install Node.js, npm, Git, VS Code and MongoDB (local or MongoDB Atlas).

Backend: open a terminal at the project root.

```powershell
cd backend
npm install
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Put the generated random value in JWT_SECRET in backend/.env. Set MONGO_URI to your own database connection string. Use a separate database for this project. Never share or commit your .env or actual passwords.

```powershell
npm start
```

Check http://localhost:5000/api/health. Keep this terminal running.

Frontend: open a second terminal at project root.

```powershell
cd frontend
npm install
npm run dev -- --port 5173 --strictPort
```

Open http://localhost:5173. Create a demo account with a password of at least eight characters.

## API endpoints

| Method | Path | Meaning |
|---|---|---|
| GET | /api/health | Health check |
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login and receive JWT |
| GET | /api/jobs | View my jobs |
| POST | /api/jobs | Add job |
| PUT | /api/jobs/:id | Update job (company, role and status) |
| DELETE | /api/jobs/:id | Delete job |

Job APIs require Authorization: Bearer <token>.

## Testing

Test with your own local/demo MongoDB and Postman or UI. Replace Pending with your actual observations, not assumed results.

| Test | Expected | Actual |
|---|---|---|
| Register valid account | 201 | Pending |
| Register duplicate email | 409 | Pending |
| Missing/invalid email or short password | 400 | Pending |
| Wrong password | 401 | Pending |
| Login with correct password | 200, JWT returned | Pending |
| Create valid job with token | 201, saved in MongoDB | Pending |
| Blank company/role or invalid status | 400 | Pending |
| Get jobs without or with invalid token | 401 | Pending |
| Update a job to Interview | 200, row and counts updated | Pending |
| Second account cannot see or change first account's job | 200 empty list / 404 | Pending |
| Delete job | 200, record removed | Pending |
| Reload, log in again | Saved data persists | Pending |

## Screenshots

Add your own screenshots after you run and test the app (login, dashboard, create/update/delete). Use fictional data and never show API tokens, .env files or credentials.

## Code0 AI development experience

Use the employer-required Code0 extension in VS Code. Record 3–5 activities you actually performed and verified. This section is a template and not a claim that these activities have been completed.

| Task | How Code0 helped | What I checked independently | Result |
|---|---|---|---|
| Pending | Pending | Pending | Pending |
| Pending | Pending | Pending | Pending |
| Pending | Pending | Pending | Pending |
| Pending | Pending | Pending | Pending |

## Known limitations

Local demonstration, no password reset or deployment. The JWT is held in React memory, so refreshing requires logging in again; tokens expire in one hour. Production would need HTTPS, stronger credential policies and additional security testing.
