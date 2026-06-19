# ProjectPortal - Mini Project Management Portal

A full-stack project task management web application built to showcase modern software engineering best practices. The portal features a premium glassmorphic UI, responsive layouts, JWT authentication, task search, status filtering, sorting, pagination, dashboard stats, and robust database design.

---

## Folder Structure

```
project-root/
├── backend/
│   ├── config/          # Sequelize configuration
│   ├── controllers/     # Authentication & Task route controllers
│   ├── middleware/      # JWT auth middleware
│   ├── models/          # User & Task Sequelize models
│   ├── routes/          # REST endpoints mapping
│   ├── tests/           # Jest/Supertest integration tests
│   ├── .env             # Environment variables (credentials)
│   ├── package.json     # Node.js dependencies
│   └── server.js        # Server entry point
├── frontend/
│   ├── public/          # Static icons/assets
│   ├── src/
│   │   ├── components/  # Stat cards, filters, task cards, navbar
│   │   ├── pages/       # Dashboard, task form, register, login
│   │   ├── services/    # Client api, auth, task services (Axios)
│   │   ├── App.jsx      # Core page router and session loader
│   │   ├── index.css    # Premium CSS variables & glassmorphism theme
│   │   └── main.jsx     # Frontend mounting entrypoint
│   ├── index.html       # HTML document template
│   ├── package.json     # Frontend dependencies
│   └── vite.config.js   # Vite development server and API proxy setup
└── README.md            # Setup steps and API documentation
```

---

## Technical Constraints & Stack
- **Frontend**: React (Vite), Axios, Custom Vanilla CSS Grid/Flexbox design.
- **Backend**: Node.js, Express.
- **Database**: MySQL, Sequelize ORM.
- **Testing**: Jest, Supertest.

---

## Prerequisites
Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/) running locally.

---

## Setup Steps

### 1. Database Setup
Ensure your MySQL server is running. Create a database named `taskmanager_db`:
```sql
CREATE DATABASE taskmanager_db;
```
*(Optionally: if you wish to run unit tests, create `taskmanager_db_test` as well).*

### 2. Clone and Configure Backend
1. Clone the repository and navigate to the backend directory:
   ```bash
   cd e:/TaskManager/backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Verify or edit the `.env` file credentials. It contains:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=Akash@3011
   DB_NAME=taskmanager_db
   DB_DIALECT=mysql
   JWT_SECRET=super_secret_task_manager_key_12345_6789
   JWT_EXPIRE=24h
   NODE_ENV=development
   ```

### 3. Configure Frontend
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```

### 4. Running the Application
To run the full stack locally, launch the backend and frontend dev servers.

**Run Backend Server** (Port 5000):
```bash
cd ../backend
npm start
```
*The server will boot and automatically sync models to MySQL, generating tables if they do not exist.*

**Run Frontend Server** (Port 3000):
```bash
cd ../frontend
npm run dev
```
*Open [http://localhost:3000](http://localhost:3000) in your browser.*

---

## Running Unit Tests
A suite of automated API integration tests is provided. To run tests:
1. Ensure `taskmanager_db_test` is created.
2. Inside the `backend` directory, run:
   ```bash
   npm test
   ```

---

## API Documentation

All request bodies must be sent in JSON format.

### Authentication Endpoints

#### 1. Register User
* **Endpoint**: `POST /api/auth/register`
* **Access**: Public
* **Request Body**:
  ```json
  {
    "username": "johndoe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
* **Success Response (201 Created)**:
  ```json
  {
    "success": true,
    "message": "User registered successfully",
    "token": "eyJhbGciOiJIUzI1NiIsInR5...",
    "user": {
      "id": 1,
      "username": "johndoe",
      "email": "john@example.com"
    }
  }
  ```

#### 2. User Login
* **Endpoint**: `POST /api/auth/login`
* **Access**: Public
* **Request Body**:
  ```json
  {
    "emailOrUsername": "john@example.com",
    "password": "password123"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Logged in successfully",
    "token": "eyJhbGciOiJIUzI1NiIsInR5...",
    "user": {
      "id": 1,
      "username": "johndoe",
      "email": "john@example.com"
    }
  }
  ```

---

### Task Endpoints (Protected by JWT Bearer Token)

*Include header `Authorization: Bearer <token>` in all requests.*

#### 1. Get Tasks (With Search, Filters, Sort, Pagination)
* **Endpoint**: `GET /api/tasks`
* **Access**: Private
* **Query Parameters** (All Optional):
  - `search`: Filter tasks by keywords in Title or Description.
  - `status`: Filter by status (`Pending`, `In Progress`, `Completed`).
  - `sortBy`: Column name to sort (`created_at`, `title`, `status`, `updated_at`). Defaults to `created_at`.
  - `order`: Sorting order (`ASC` or `DESC`). Defaults to `DESC`.
  - `page`: Page index (integer, defaults to `1`).
  - `limit`: Number of tasks per page (integer, defaults to `6`).
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "tasks": [
      {
        "id": 5,
        "title": "Build Login Page",
        "description": "Create a responsive login page with validations.",
        "status": "Pending",
        "user_id": 1,
        "created_at": "2026-06-19T17:00:00.000Z",
        "updated_at": "2026-06-19T17:00:00.000Z"
      }
    ],
    "pagination": {
      "totalTasks": 1,
      "totalPages": 1,
      "currentPage": 1,
      "limit": 6
    }
  }
  ```

#### 2. Get Dashboard Stats
* **Endpoint**: `GET /api/tasks/stats`
* **Access**: Private
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "stats": {
      "total": 12,
      "pending": 4,
      "inProgress": 3,
      "completed": 5
    }
  }
  ```

#### 3. Create Task
* **Endpoint**: `POST /api/tasks`
* **Access**: Private
* **Request Body**:
  ```json
  {
    "title": "Build Login Page",
    "description": "Create a responsive login page with email validation and error feedback.",
    "status": "Pending"
  }
  ```
* **Success Response (201 Created)**:
  ```json
  {
    "success": true,
    "message": "Task created successfully",
    "task": {
      "id": 5,
      "title": "Build Login Page",
      "description": "Create a responsive login page with email validation and error feedback.",
      "status": "Pending",
      "user_id": 1,
      "created_at": "2026-06-19T17:00:00.000Z",
      "updated_at": "2026-06-19T17:00:00.000Z"
    }
  }
  ```

#### 4. Update Task (Status/Fields)
* **Endpoint**: `PUT /api/tasks/:id`
* **Access**: Private
* **Request Body**: (Allows partial updates)
  ```json
  {
    "status": "Completed"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Task updated successfully",
    "task": {
      "id": 5,
      "status": "Completed",
      ...
    }
  }
  ```

#### 5. Delete Task
* **Endpoint**: `DELETE /api/tasks/:id`
* **Access**: Private
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Task deleted successfully"
  }
  ```

---

## Assumptions & Design Choices
1. **User Isolation**: Tasks are associated with the authenticated user ID. A user can only view, search, modify, or delete tasks they created.
2. **Sequential ID/Data Syncing**: Sequelize `sync({ alter: true })` runs automatically on backend boot, avoiding the need for manual migrations or importing raw SQL schemas.
3. **Vanilla CSS variables**: Standard HSL-mode toggles allow high performance styling and smooth theme transitions without requiring external TailwindCSS pre-processors.
4. **Vite API Proxying**: Vite dev server proxies request paths starting with `/api` to the backend on `localhost:5000` automatically, eliminating CORS configuration issues in development environments.
