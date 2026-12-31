# JobTrack – Job Application Tracker

JobTrack is a MERN web application that helps job seekers organize their applications and track progress from application to assessment, interview, selection or rejection. Each registered user can manage their own job records and see a summary on a dashboard.

## Features

- User registration and login with bcrypt password hashing and JWT authentication.
- Create, view, update and delete job applications.
- Track company name, job role and application status.
- Dashboard showing totals and counts for Applied, Assessment, Interview, Selected and Rejected.
- Input validation, error handling and user-specific access to job records.
- Responsive interface built with React and CSS.

## Technologies

- Frontend: React, Vite, JavaScript, CSS
- Backend: Node.js, Express.js, REST APIs
- Database: MongoDB Atlas, Mongoose
- Authentication: JWT, bcryptjs
- Tools: VS Code, CodeZero, Postman, Git and GitHub

## Application architecture

```
React UI → Express API → JWT middleware → Mongoose → MongoDB
        ← JSON response ←
```

Registration and login are public endpoints. Job routes require a valid JWT. The backend uses the authenticated user's ID to scope job records.

```
backend/
  middleware/auth.js
  models/user.js
  models/job.js
  routes/authRoutes.js
  routes/jobRoutes.js
  routes/server.js
  .env.example
  package.json
frontend/
  src/App.jsx
  src/api.js
  src/components/
  src/styles.css
  package.json
screenshots/
README.md
```

## Setup and run

Prerequisites: Node.js 20.19 or later, npm, Git and access to a local MongoDB instance or MongoDB Atlas.

Clone the public repository and open the project directory:

```powershell
git clone https://github.com/rakshitar26-hue/JobTrack-Assessment.git
cd JobTrack-Assessment
```

### Backend

```powershell
cd backend
npm install
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Create `.env` from the example only if it does not already exist. Set `JWT_SECRET` to the generated value. Configure `MONGO_URI` for your own database (local or Atlas). Keep the port at 5000 and the frontend origin at `http://localhost:5173`. Never share or commit the real `.env` file.

```powershell
npm start
```

The backend runs at http://localhost:5000. Keep it running.

### Frontend

Open another terminal at the project root.

```powershell
cd frontend
npm install
npm run dev -- --port 5173 --strictPort
```

Open http://localhost:5173, register a demo account, log in and add your first application.

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /api/health | Health check |
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Log in and receive JWT |
| POST | /api/jobs | Add a job |
| GET | /api/jobs | List the current user's jobs |
| PUT | /api/jobs/:id | Update a job |
| DELETE | /api/jobs/:id | Delete a job |

Job endpoints require the header `Authorization: Bearer <token>`.

## Testing

The application was manually tested using Postman, MongoDB Atlas and the React frontend.

| Test | Observed result |
| --- | --- |
| Register and log in | Successful |
| JWT generation | Token returned |
| Create, view, update and delete jobs | Successful |
| MongoDB Atlas storage | Records visible in Atlas |
| Dashboard and application counts | Correct in UI |
| Missing registration fields | 400 Bad Request |
| Invalid email | 400 Bad Request |
| Invalid application status | Rejected by validation |
| Request without authentication | 401 Unauthorized |

Validation test evidence: [Missing fields](screenshots/test-missing-fields.png) · [Invalid email](screenshots/test-invalid-email.png).

## Screenshots

The screenshots show the application running locally with demo records.

### Login

![Login page](screenshots/login.png)

### Application dashboard

![JobTrack dashboard](screenshots/dashboard.png)

### Edit application

![Edit application page](screenshots/edit-application.png)

## AI development experience

I used AI assistance for initial scaffolding, learning and debugging, and the required CodeZero VS Code extension (OpenRouter free provider) to review the implemented project. I verified the workflow through source-code review and manual testing rather than accepting AI output blindly. No CodeZero code edits were needed for the following review tasks.

| Activity | How CodeZero helped | Independent checks and outcome |
| --- | --- | --- |
| 1. Application workflow | Traced the React form, API helper, JWT middleware and MongoDB job creation. | Tested job creation in Postman and React, and verified the database records. The JWT is stored in React memory, not localStorage. |
| 2. Input validation and testing | Reviewed registration and job validation and suggested missing-field, bad-email and unauthorized-request test cases. | Ran the suggested Postman requests and observed the expected 400, 400 and 401 status codes. |
| 3. Authentication and ownership review | Explained how verified JWTs supply the user ID and how queries restrict jobs to that user. | Reviewed the use of `req.userId` and owner-scoped queries in the backend. A cross-account runtime test is a suggested next security check. |

CodeZero screenshots:

- [Activity 1 prompt](screenshots/code0-activity-1-prompt.png) · [Workflow explanation](screenshots/code0-activity-1.png)
- [Activity 2: Validation review](screenshots/code0-activity-2.png)
- [Activity 3: Security review](screenshots/code0-activity-3.png)

## Known limitations

- This is a local demonstration; deployment is not included.
- The JWT expires after one hour, and the frontend stores it in memory, so refreshing the page requires login again.
- Password reset, email verification and advanced filtering are not included.
- Additional automated tests and cross-account security tests would be useful before production deployment.

