# Student Task Manager

A full-stack Student Task Manager application built using the MERN stack. This application helps students organize their tasks, manage priorities, track completion status, and monitor their daily work through a dashboard.

## Project Overview

The Student Task Manager is a web application developed using React.js, Node.js, Express.js, and MongoDB.

Users can create, view, edit, delete, and update tasks. The application also provides dashboard statistics, search functionality, and filters to manage tasks efficiently.

## Features

- Add new tasks with title and description.
- Edit existing tasks.
- Delete tasks with confirmation.
- Mark tasks as Pending or Completed.
- Set task priority: Low, Medium, or High.
- Add task due dates.
- Dashboard showing total, completed, pending, and high-priority tasks.
- Search tasks by title and description.
- Filter tasks by status and priority.
- Form validation to prevent empty task titles.
- Success and error messages.
- Responsive user interface.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

### Development Tools
- Visual Studio Code
- Postman
- Git
- GitHub
- Code0

## Project Structure

```text
Student-Task-Manager/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── taskApi.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd Student-Task-Manager
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string.

Start the backend:

```bash
npm run dev
```

The backend server runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend application in your browser:

`http://localhost:5173`

Make sure the backend and MongoDB connection are running.

## REST API Endpoints

Base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Task Data Model

Each task contains the following fields:

| Field | Type | Description |
|---|---|---|
| title | String | Task title (required) |
| description | String | Task description |
| priority | String | Low, Medium, or High |
| status | String | Pending or Completed |
| dueDate | Date | Task deadline |
| timestamps | Date | Created and updated dates |

## Code0 Usage and Development Activities

Code0 was used to review the project structure, backend logic, frontend API integration, validation, and dashboard functionality.

| No. | Activity | What Code0 helped with | Outcome |
|---|---|---|---|
| 1 | Backend Code Review | Reviewed Express routes, controllers, MongoDB model, and backend architecture. | Identified possible improvements in route configuration, validation, and error handling. |
| 2 | Axios API Integration Review | Reviewed GET, POST, PUT, and DELETE requests and frontend-backend communication. | Confirmed that frontend API methods match the Express routes. |
| 3 | Form Validation and UX Review | Reviewed title validation, task creation, editing, deletion, status updates, and feedback messages. | Identified possible improvements in validation consistency, error handling, and pending states. |
| 4 | Dashboard, Search and Filter Review | Reviewed dashboard calculations, search, status filters, priority filters, and combined filtering. | Confirmed the core calculations and filtering logic and identified possible improvements. |

**Note:** These four activities were Code0 review activities. Code0 did not modify project files during these reviews. Findings and recommendations were reviewed separately.

## Testing

The application was tested manually using the following methods:

- Created tasks using the React frontend.
- Retrieved tasks from the Express API.
- Updated existing tasks.
- Changed task status.
- Deleted tasks.
- Tested REST API endpoints using Postman.
- Checked dashboard statistics.
- Tested search and filtering functionality.

## Security

- MongoDB credentials are stored in the backend `.env` file.
- Environment files should not be uploaded to GitHub.
- The `.env.example` file provides a template for environment configuration.

## Future Improvements

- User authentication and authorization.
- Individual student accounts.
- Task reminders and notifications.
- Pagination for large task lists.
- Automated frontend and backend tests.
- Deployment to cloud hosting.

## Author

**Student Task Manager Project**

Developed as a MERN Stack project to practice full-stack web development, REST API integration, MongoDB database operations, and React application development.


## Screenshots

### 1. Student Task Manager Dashboard
![Dashboard](screenshots/dashboard.png)

### 2. Add New Task
![Add New Task](screenshots/add-task.png)

### 3. Task List
![Task List](screenshots/task-list.png)

### 4. API Testing with Postman
![API Testing](screenshots/api-testing.png)
