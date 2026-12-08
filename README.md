# Student Management REST API (Node.js + Express + MySQL)

A REST API with a colourful dashboard to register, view, update and delete students.

## Setup
1. Install Node.js and MySQL, and make sure MySQL is running.
2. Open a terminal in this folder and run `npm install`.
3. Copy `.env.example` to `.env` and put your MySQL password in it.
4. Run `npm start`. The database and `students` table are created automatically.
5. Open http://localhost:3000 for the dashboard.

## Pages (public/)
- `index.html` - dashboard
- `students.html` - list, search, delete
- `add-student.html` - register
- `edit-student.html` - update

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Check server and database connection |
| POST | /api/students | Register a student |
| GET | /api/students?q=text | Retrieve all (optional search) |
| GET | /api/students/:id | Retrieve one |
| PUT | /api/students/:id | Update |
| DELETE | /api/students/:id | Delete |

Import `postman/Student-API.postman_collection.json` into Postman to test every endpoint.
