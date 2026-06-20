# TaskPortal — Mini Project Management Portal

A full-stack web application for managing project tasks, built as part of the O2H Full Stack Developer Assessment.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js (Vite), Axios, React Router DOM |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Authentication | JWT + bcryptjs |
| Testing | Jest + Supertest (backend), Vitest + RTL (frontend) |

## Features

- JWT user authentication (register / login)
- Create, view, complete, and delete tasks
- Filter tasks by status (All / Pending / In Progress / Completed)
- Search tasks by title or description
- Sort by created date (newest / oldest)
- Pagination (9 tasks per page)
- Dashboard statistics (total, pending, in-progress, completed)
- Dark mode toggle with persistence
- Responsive mobile-friendly design
- Loading indicators and empty states
- Full validation on all forms
- Unit tests for frontend and backend

## Setup & Installation

### Prerequisites

- Node.js v18+
- MongoDB (local or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/vtu24779_o2h_full_stack.git
cd vtu24779_o2h_full_stack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Copy the example environment file and fill in your values:

```bash
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskportal
JWT_SECRET=your_very_strong_secret_here
JWT_EXPIRE=7d
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

The backend will run at `http://localhost:5000`.

### 3. Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

The frontend will run at `http://localhost:5173`.

## API Documentation

All task endpoints require a `Bearer <token>` Authorization header.

### Auth Endpoints

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | No |
| POST | `/auth/login` | Login and get JWT | No |
| GET | `/auth/me` | Get current user | Yes |

**Register / Login Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "securepassword"
}
```

**Auth Response:**
```json
{
  "_id": "user_id",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "token": "jwt_token_here"
}
```

### Task Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks (with filters) |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update task (status) |
| DELETE | `/tasks/:id` | Delete a task |

**GET /tasks Query Parameters:**

| Param | Type | Default | Description |
|---|---|---|---|
| `status` | String | All | Filter: `Pending`, `In Progress`, `Completed` |
| `search` | String | — | Search title/description |
| `page` | Number | 1 | Page number |
| `limit` | Number | 10 | Items per page |
| `sortBy` | String | createdAt | Sort field |
| `order` | String | desc | `asc` or `desc` |

**GET /tasks Response:**
```json
{
  "tasks": [...],
  "total": 25,
  "page": 1,
  "pages": 3,
  "stats": {
    "total": 25,
    "pending": 10,
    "inProgress": 8,
    "completed": 7
  }
}
```

**POST /tasks Request Body:**
```json
{
  "title": "Build Login Page",
  "description": "Create a responsive login page with form validation",
  "status": "Pending"
}
```

**PUT /tasks/:id Request Body:**
```json
{
  "status": "Completed"
}
```

## Running Tests

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

## Project Structure

```
project-root/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskFilter.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── Pagination.jsx
│   │   │   ├── StatsCards.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   └── AddTaskPage.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   └── taskService.js
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   └── tests/
│   │       ├── setup.js
│   │       ├── TaskCard.test.jsx
│   │       └── DashboardPage.test.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── tests/
│   │   ├── auth.test.js
│   │   └── tasks.test.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── README.md
```

## Assumptions Made

1. **Single-user tasks** — Each task belongs to the authenticated user who created it. Users cannot see each other's tasks.
2. **MongoDB local** — Default setup assumes a local MongoDB instance. For production, replace `MONGO_URI` with a MongoDB Atlas connection string.
3. **Status values** — Only three valid statuses: `Pending`, `In Progress`, `Completed`. New tasks can only be created with `Pending` or `In Progress` status.
4. **Task completion is one-way via the Complete button** — Status can be changed to any value via the API (PUT), but the UI "Complete" button only marks as Completed.
5. **Pagination** — Frontend uses 9 tasks per page for the 3-column grid layout.
6. **CORS** — Backend is configured to accept requests from `http://localhost:5173` (Vite dev server). Update for production deployment.

## Bonus Features Implemented

- JWT Authentication (register/login/logout)
- Search tasks (debounced, searches title & description)
- Pagination with page controls
- Sort by Created Date (asc/desc)
- Dashboard Statistics (total, pending, in-progress, completed)
- Dark Mode Toggle (persisted to localStorage)
- Unit Tests (backend: Jest/Supertest, frontend: Vitest/RTL)

## Git Commit History

See the commit history for a full breakdown of development steps:
- `Initial project setup with folder structure`
- `Set up MongoDB connection and environment config`
- `Created User and Task models`
- `Built auth controller with JWT login and register`
- `Implemented task CRUD API controllers`
- `Added auth and task routes with middleware protection`
- `Bootstrapped Express server with CORS and JSON support`
- `Added backend unit tests for auth and task APIs`
- `Initialized React frontend with Vite`
- `Set up global styles, theme system, and font`
- `Created AuthContext and ThemeContext providers`
- `Built Axios service layer with JWT interceptor`
- `Developed reusable UI components`
- `Implemented Login and Register pages`
- `Built Dashboard with stats, search, sort, and pagination`
- `Created Add Task page with form validation`
- `Added frontend unit tests`
- `Integrated frontend with backend API`
- `Polished dark mode, responsive design, and animations`
- `Added README with setup steps and API documentation`
