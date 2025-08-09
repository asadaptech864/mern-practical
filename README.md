## MERN Practical – Courses App

A simple MERN application to manage and browse courses with full-text search and filters. The backend exposes REST APIs to add and query courses; the React frontend provides a basic UI to search by title/description/price and filter by difficulty.

### Features
- Add a new course with title, description, price, and difficulty
- Search courses by title and description (case-insensitive)
- Numeric search that matches exact price (e.g., searching "99" will also match price 99)
- Filter by difficulty level: `beginner`, `medium`, `expert`
- Filter by price range (`minPrice` / `maxPrice`)

### Tech Stack
- Backend: Node.js, Express, Mongoose, MongoDB, CORS, dotenv
- Frontend: React (Vite)

### Project Structure
```
mern-practical/
  backend/
    Controllers/
      CourseController.mjs
    Models/
      CourseModel.mjs
    Routes/
      routes.mjs
    index.mjs
    package.json
  fronted/
    src/
      App.jsx
      main.jsx
    index.html
    vite.config.js
    package.json
  README.md
```

## Getting Started

### 1) Backend
Prerequisites: Node.js 18+, a running MongoDB, and a `.env` file.

Create `backend/.env`:
```
MONGO_URI=mongodb://localhost:27017/mern-practical
# Optional; defaults to 3000 if not set
PORT=3000
```

Install and run:
```
cd backend
npm install
npm run dev
```
Server will start at `http://localhost:3000` (unless you set a different `PORT`).

### 2) Frontend
Create `fronted/.env` (optional if backend runs on `http://localhost:3000`):
```
VITE_API_BASE=http://localhost:3000
```

Install and run:
```
cd fronted
npm install
npm run dev
```

Open the printed Vite URL (usually `http://localhost:5173`). Use the search box, difficulty dropdown, and price fields to query courses.

## API Reference
Base URL: `http://localhost:3000`

### List All Courses
- Method: GET
- Path: `/allcourses`

Response:
```
{
  "message": "Our Courses",
  "courses": [ { ...course }, ... ]
}
```

### Search & Filter Courses
- Method: GET
- Path: `/courses`
- Query params (all optional):
  - `search`: string. Matches `title` and `description` (case-insensitive). If numeric, also matches exact `price`.
  - `difficulty` or `difficultyLevel`: one of `beginner`, `medium`, `expert`.
  - `minPrice`: number. Minimum price (inclusive).
  - `maxPrice`: number. Maximum price (inclusive).

Example:
```
GET /courses?search=react&difficulty=beginner&minPrice=0&maxPrice=200
```

Sample cURL:
```
curl "http://localhost:3000/courses?search=javascript&difficulty=medium&minPrice=10&maxPrice=200"
```

Response:
```
{
  "message": "Courses fetched",
  "count": 2,
  "courses": [ { ...course }, { ...course } ]
}
```

### Add Course
- Method: POST
- Path: `/addcourse`
- Body (JSON):
```
{
  "title": "React Basics",
  "description": "Learn the fundamentals of React",
  "price": 99,
  "difficultyLevel": "beginner"
}
```

Sample cURL:
```
curl -X POST http://localhost:3000/addcourse \
  -H "Content-Type: application/json" \
  -d '{
        "title":"React Basics",
        "description":"Learn the fundamentals of React",
        "price":99,
        "difficultyLevel":"beginner"
      }'
```

## Data Model
`Course` (Mongoose):
```
{
  title: String (required),
  description: String,
  price: Number,
  difficultyLevel: String (enum: ['beginner', 'medium', 'expert']),
  createdAt: Date (default: now)
}
```

## Troubleshooting
- CORS errors: ensure the frontend `VITE_API_BASE` points to your backend URL and that the backend is running.
- Connection errors: verify `MONGO_URI` in `backend/.env` and that MongoDB is reachable.
- Ports: backend defaults to `3000`; Vite dev server is typically `5173`.

## Scripts
- Backend: `npm run dev` (nodemon), `npm start`
- Frontend: `npm run dev`, `npm run build`, `npm run preview`


