# Understand JobTrack

## Backend

1. **user.js** – schema for name, email and hashed password.
2. **job.js** – schema for company, job role, status and the logged-in user's ID.
3. **authRoutes.js** – registration and login. Register validates input, checks duplicate email, hashes password and saves user. Login finds the user, compares the hash and returns JWT.
4. **auth.js** – JWT middleware: gets Bearer token, verifies it and puts userId in req. If invalid, return 401.
5. **jobRoutes.js** – four CRUD routes. Each uses simple if conditions for input validation and try-catch for errors. Every database query uses the authenticated user's ID; other users cannot read/update/delete your jobs.
6. **server.js** – starts Express, parses JSON, enables CORS so React can call backend, mounts routes, and connects MongoDB.

## Frontend

- App.jsx: state for login, jobs and edit selection; GET after login; POST, PUT and DELETE on button actions.
- AuthForm.jsx: registration/login form.
- ApplicationForm.jsx: company, role and status inputs.
- Dashboard.jsx: counts jobs using array.length and filter().
- api.js: sends requests with fetch() and JWT.
- CSS: styling only.

## Practice with Code0 (actual work required)

Install https://marketplace.visualstudio.com/items?itemName=frigga.code0 in VS Code. Sign in, configure the provider, initialize Git in this project, and add only this new folder if indexing is required. Do not expose credentials or share unrelated repositories.

Try these four prompts one at a time in Code0:

1. Explain the POST /api/jobs request flow from React to MongoDB. Verify the files yourself.
2. Review the registration and job validation. Suggest a missing test case. Run the test using Postman and record actual behavior.
3. Review JWT and ownership. Test two separate accounts and confirm that neither can access the other's jobs.
4. Review the edit form or dashboard for a small bug or improvement. Verify the UI in your browser before and after any change.

Record real Code0 activities and your own observations in README. Do not claim use if you haven't done it.

## Simple Postman workflow

POST http://localhost:5000/api/auth/register with raw JSON:
```json
{"name":"Demo","email":"demo@example.com","password":"demoPass123"}
```
POST /api/auth/login:
```json
{"email":"demo@example.com","password":"demoPass123"}
```
Copy the returned token into Auth > Bearer Token for each job request. POST /api/jobs:
```json
{"company":"Demo Company","role":"Java Developer","status":"Applied"}
```
GET /api/jobs to see your record. Copy its _id; use PUT /api/jobs/<id> with all three fields and status Interview. DELETE /api/jobs/<id>. Test invalid cases in README.

## GitHub

After your local testing, screenshots and genuine Code0 documentation, create a new public GitHub repository and push:
```powershell
git init
git add .
git status
git commit -m "Build JobTrack MERN application"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```
Check that node_modules, dist and .env are ignored before committing. Verify the public repository and README before submitting the link.
