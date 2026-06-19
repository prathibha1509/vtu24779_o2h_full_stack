# Task Manager — Full Stack MERN Application

A full-stack task management web application built with the MERN stack.
Built as part of the o2h Full Stack Developer Assessment.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js (Vite), Axios, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Auth | JWT (JSON Web Tokens) |

## Setup

### Prerequisites
- Node.js >= 18.x
- MongoDB running locally on port 27017

### Backend
```bash
cd backend
npm install
cp .env.example .env   # fill in your values
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173` · Backend: `http://localhost:5000`

## Environment Variables

### backend/.env
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_secret_here
JWT_EXPIRES_IN=7d
```

### frontend/.env
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## API Reference

### Auth

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/auth/me` | Get current user |

### Tasks (all require `Authorization: Bearer <token>`)

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/tasks` | List tasks (filter/search/sort/paginate) |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task status |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/tasks/stats` | Dashboard statistics |

#### GET /api/tasks — Query Parameters
| Param | Description |
|-------|-------------|
| `status` | `Pending` / `In Progress` / `Completed` |
| `search` | Full-text search in title and description |
| `sort` | `asc` or `desc` by createdAt |
| `page` | Page number (default 1) |
| `limit` | Items per page (default 8) |

## Features

- JWT authentication (register / login)
- Full task CRUD — create, view, update, delete
- Filter by status, search by keyword, sort by date
- Server-side pagination
- Dashboard statistics
- Dark mode toggle
- Responsive, mobile-friendly UI

## Assumptions

- MongoDB runs locally; override `MONGO_URI` in `.env` for Atlas
- Users can only manage their own tasks
- Description must be at least 20 characters
- Status values: `Pending`, `In Progress`, `Completed`
