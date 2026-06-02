# Task Manager

Full-stack task management system with Admin and Employee roles.

## Features

- Admin: assign tasks, view all tasks, manage employees
- Employee: view assigned tasks and update status
- JWT-based authentication
- Unified dev command to run frontend and backend together

## Tech Stack

- Frontend: React (Vite), Axios, React Router, React Hot Toast
- Backend: Node.js, Express, MongoDB (Mongoose)

## Project Structure

```
Task Manager/
  backend/
  frontend/
  package.json
```

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Start frontend and backend together

```bash
npm run dev
```

The frontend runs on Vite and the backend runs on Express with Nodemon.

## API Routes

### Auth

- POST /api/v1/user/signup
- POST /api/v1/user/login
- GET /api/v1/user/getAllEmployees (Admin)

### Tasks

- POST /api/v1/task/assignTask (Admin)
- GET /api/v1/task/getAllTasks (Admin)
- GET /api/v1/task/getMyTasks (Employee)
- PUT /api/v1/task/updateTaskStatus/:taskId (Employee)
- DELETE /api/v1/task/deleteTask/:taskId (Admin)
- DELETE /api/v1/task/deleteEmployee/:employeeId (Admin)

## Environment Variables

Create a .env file inside backend/:

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_jwt_secret
```

## Notes

- Ensure MongoDB is running before starting the backend.
- Update the frontend API base URL in frontend/src/services/api.js if needed.
