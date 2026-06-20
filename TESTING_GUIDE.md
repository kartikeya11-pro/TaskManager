# TaskManager - Complete Testing Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Database Setup](#database-setup)
3. [Backend Testing](#backend-testing)
4. [Frontend Testing](#frontend-testing)
5. [Full Integration Testing](#full-integration-testing)
6. [Common Issues & Solutions](#common-issues--solutions)

---

## Prerequisites

### Required Software:
- ✅ Node.js (v16 or higher) - [Download](https://nodejs.org/)
- ✅ MySQL Server (running on localhost) - [Download](https://dev.mysql.com/downloads/mysql/)
- ✅ Postman (for API testing) - [Download](https://www.postman.com/downloads/)
- ✅ Git Bash or Command Prompt

### Verify Installations:
```bash
node --version
npm --version
mysql --version
```

---

## 🗄️ Database Setup

### Step 1: Start MySQL Server
**Windows:**
- Open Services (Win + R, type `services.msc`)
- Find "MySQL80" or similar
- Click "Start" if not running

**Or via Command Line:**
```bash
net start MySQL80
```

### Step 2: Create Database
Open MySQL Command Line Client or MySQL Workbench:

```sql
-- Login to MySQL
mysql -u root -p
-- Enter password: Akash@3011

-- Create production database
CREATE DATABASE IF NOT EXISTS taskmanager_db;

-- Create test database (optional, for running tests)
CREATE DATABASE IF NOT EXISTS taskmanager_db_test;

-- Verify databases
SHOW DATABASES;

-- Exit MySQL
EXIT;
```

### Step 3: Verify .env Configuration
Check `backend/.env` file contains:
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

---

## 🔧 Backend Testing

### Step 1: Install Backend Dependencies
```bash
cd e:/TaskManager/backend
npm install
```

Expected output:
```
added 150+ packages
```

### Step 2: Start Backend Server
```bash
npm start
```

Expected output:
```
Database synced successfully.
Server is running on port 5000
```

**✅ Backend is now running on http://localhost:5000**

### Step 3: Test Health Check API
Open browser or Postman:
```
GET http://localhost:5000/api/health
```

Expected Response:
```json
{
  "status": "ok",
  "message": "Task Manager API is running"
}
```

### Step 4: Verify Database Tables Created
Open MySQL:
```sql
USE taskmanager_db;
SHOW TABLES;
```

Expected tables:
```
Tasks
Users
```

View table structure:
```sql
DESCRIBE Users;
DESCRIBE Tasks;
```

---

## 📮 Postman API Testing

### Step 1: Test User Registration

**Request:**
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

Body (raw JSON):
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```

**Expected Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com"
  }
}
```

**✅ COPY THE TOKEN** - You'll need it for all task endpoints!

---

### Step 2: Test User Login

**Request:**
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

Body (raw JSON):
{
  "emailOrUsername": "test@example.com",
  "password": "password123"
}
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com"
  }
}
```

---

### Step 3: Create Tasks (Protected Route)

**IMPORTANT:** Add Authorization Header for all task requests:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Request 1 - Create Pending Task:**
```
POST http://localhost:5000/api/tasks
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

Body (raw JSON):
{
  "title": "Build Login Page",
  "description": "Create a responsive login page with email validation and error feedback",
  "status": "Pending"
}
```

**Expected Response (201 Created):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "task": {
    "id": 1,
    "title": "Build Login Page",
    "description": "Create a responsive login page with email validation and error feedback",
    "status": "Pending",
    "user_id": 1,
    "created_at": "2026-06-20T...",
    "updated_at": "2026-06-20T..."
  }
}
```

**Request 2 - Create In Progress Task:**
```json
{
  "title": "Setup Database Schema",
  "description": "Design and implement MySQL database schema with users and tasks tables",
  "status": "In Progress"
}
```

**Request 3 - Create Completed Task:**
```json
{
  "title": "Initialize Git Repository",
  "description": "Create git repository and configure .gitignore for node_modules and env files",
  "status": "Completed"
}
```

**Request 4 - Create Another Pending Task:**
```json
{
  "title": "Implement JWT Authentication",
  "description": "Add JWT token generation and verification middleware for secure API endpoints",
  "status": "Pending"
}
```

**Request 5 - Create Search Test Task:**
```json
{
  "title": "Add Search Functionality",
  "description": "Implement full-text search across task titles and descriptions with highlighting",
  "status": "In Progress"
}
```

---

### Step 4: Get All Tasks (With Filters)

**Request - Get All Tasks:**
```
GET http://localhost:5000/api/tasks
Authorization: Bearer YOUR_TOKEN_HERE
```

**Expected Response:**
```json
{
  "success": true,
  "tasks": [
    {
      "id": 5,
      "title": "Add Search Functionality",
      "description": "Implement full-text search...",
      "status": "In Progress",
      "user_id": 1,
      "created_at": "2026-06-20T...",
      "updated_at": "2026-06-20T..."
    },
    // ... more tasks (sorted by created_at DESC)
  ],
  "pagination": {
    "totalTasks": 5,
    "totalPages": 1,
    "currentPage": 1,
    "limit": 6
  }
}
```

**Request - Filter by Status (Pending):**
```
GET http://localhost:5000/api/tasks?status=Pending
Authorization: Bearer YOUR_TOKEN_HERE
```

**Request - Search by Keyword:**
```
GET http://localhost:5000/api/tasks?search=login
Authorization: Bearer YOUR_TOKEN_HERE
```

**Request - Sort by Title Ascending:**
```
GET http://localhost:5000/api/tasks?sortBy=title&order=ASC
Authorization: Bearer YOUR_TOKEN_HERE
```

**Request - Pagination (Page 2, 3 per page):**
```
GET http://localhost:5000/api/tasks?page=2&limit=3
Authorization: Bearer YOUR_TOKEN_HERE
```

**Request - Combined Filters:**
```
GET http://localhost:5000/api/tasks?status=Pending&search=build&sortBy=title&order=ASC&page=1&limit=10
Authorization: Bearer YOUR_TOKEN_HERE
```

---

### Step 5: Get Dashboard Statistics

**Request:**
```
GET http://localhost:5000/api/tasks/stats
Authorization: Bearer YOUR_TOKEN_HERE
```

**Expected Response:**
```json
{
  "success": true,
  "stats": {
    "total": 5,
    "pending": 2,
    "inProgress": 2,
    "completed": 1
  }
}
```

---

### Step 6: Update Task Status

**Request - Mark Task as Completed:**
```
PUT http://localhost:5000/api/tasks/1
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

Body:
{
  "status": "Completed"
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "task": {
    "id": 1,
    "title": "Build Login Page",
    "description": "Create a responsive login page...",
    "status": "Completed",
    "user_id": 1,
    "created_at": "2026-06-20T...",
    "updated_at": "2026-06-20T..."
  }
}
```

**Request - Update Title and Description:**
```
PUT http://localhost:5000/api/tasks/2
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

Body:
{
  "title": "Updated Database Schema",
  "description": "Redesigned MySQL schema with normalized relationships and proper indexing for performance"
}
```

---

### Step 7: Delete Task

**Request:**
```
DELETE http://localhost:5000/api/tasks/3
Authorization: Bearer YOUR_TOKEN_HERE
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

---

### Step 8: Verify in MySQL Database

```sql
USE taskmanager_db;

-- Check registered users
SELECT * FROM Users;

-- Check created tasks
SELECT * FROM Tasks;

-- Check tasks by status
SELECT title, status, created_at FROM Tasks WHERE status = 'Pending';

-- Count tasks by status
SELECT status, COUNT(*) as count FROM Tasks GROUP BY status;
```

---

## 🎨 Frontend Testing

### Step 1: Install Frontend Dependencies
Open a NEW terminal (keep backend running):
```bash
cd e:/TaskManager/frontend
npm install
```

### Step 2: Start Frontend Development Server
```bash
npm run dev
```

Expected output:
```
VITE v5.2.0  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

**✅ Frontend is now running on http://localhost:5173**

### Step 3: Manual Browser Testing

#### Test 1: User Registration
1. Open http://localhost:5173 in browser
2. Click "Register" or navigate to Register page
3. Fill in:
   - Username: `testuser2`
   - Email: `test2@example.com`
   - Password: `password123`
4. Click "Register"
5. ✅ Should redirect to Dashboard with success message

#### Test 2: User Login
1. Click "Logout" (if logged in)
2. Click "Login"
3. Fill in:
   - Email/Username: `testuser2`
   - Password: `password123`
4. Click "Login"
5. ✅ Should redirect to Dashboard

#### Test 3: View Dashboard
1. After login, you should see:
   - ✅ Navbar with user info
   - ✅ Dashboard statistics cards (Total, Pending, In Progress, Completed)
   - ✅ Task filter buttons
   - ✅ Add Task button
   - ✅ List of all tasks in card format

#### Test 4: Create New Task
1. Click "Add Task" button
2. Fill in form:
   - Title: `Test Frontend Task`
   - Description: `This is a test task created from the frontend interface with proper validation`
   - Status: `Pending`
3. Click "Create Task"
4. ✅ Should redirect to Dashboard
5. ✅ New task appears in task list
6. ✅ Statistics update automatically

#### Test 5: Filter Tasks by Status
1. On Dashboard, click "Pending" filter button
2. ✅ Only pending tasks visible
3. Click "In Progress" button
4. ✅ Only in-progress tasks visible
5. Click "All" button
6. ✅ All tasks visible again

#### Test 6: Search Tasks
1. Type "frontend" in search box
2. ✅ Only tasks matching "frontend" appear
3. Clear search
4. ✅ All tasks reappear

#### Test 7: Mark Task as Completed
1. Find a task card
2. Click "Complete" button (checkmark icon)
3. ✅ Task status changes to "Completed"
4. ✅ Task card style changes (usually green)
5. ✅ Statistics update

#### Test 8: Delete Task
1. Find a task card
2. Click "Delete" button (trash icon)
3. Confirm deletion (if prompted)
4. ✅ Task disappears from list
5. ✅ Statistics update

#### Test 9: Dark Mode Toggle
1. Look for theme toggle button (sun/moon icon)
2. Click to toggle
3. ✅ UI switches between light/dark theme
4. ✅ Preference persists on page reload

#### Test 10: Responsive Design
1. Resize browser window to mobile size (< 768px)
2. ✅ Layout adapts to mobile view
3. ✅ Navigation becomes hamburger menu (if implemented)
4. ✅ Task cards stack vertically

---

## 🧪 Run Automated Tests

### Backend Unit Tests
```bash
cd e:/TaskManager/backend
npm test
```

Expected output:
```
PASS  tests/task.test.js
  Authentication Endpoints
    ✓ Should register a new user (150ms)
    ✓ Should login existing user (100ms)
  Task Endpoints
    ✓ Should create a new task (80ms)
    ✓ Should get all tasks (50ms)
    ✓ Should update task status (70ms)
    ✓ Should delete a task (60ms)
    ✓ Should filter tasks by status (65ms)

Test Suites: 1 passed, 1 total
Tests:       7 passed, 7 total
Time:        3.5s
```

---

## 🔗 Full Integration Testing Flow

### Complete User Journey Test:

1. **Register New User**
   - Open frontend
   - Register with new credentials
   - ✅ Token stored in localStorage
   - ✅ Redirected to Dashboard

2. **View Empty Dashboard**
   - ✅ See "No tasks yet" empty state
   - ✅ Stats show all zeros

3. **Create Multiple Tasks**
   - Create 3 Pending tasks
   - Create 2 In Progress tasks
   - Create 1 Completed task
   - ✅ Each creation updates UI immediately
   - ✅ Stats update after each creation

4. **Test Filters**
   - Filter by each status
   - ✅ Correct tasks shown for each filter

5. **Test Search**
   - Search for specific keyword
   - ✅ Matching tasks appear
   - ✅ Non-matching tasks hidden

6. **Test Pagination**
   - Create 10+ tasks
   - ✅ Pagination controls appear
   - ✅ Navigate between pages

7. **Test Sorting**
   - Sort by title
   - Sort by date
   - ✅ Order changes correctly

8. **Update Tasks**
   - Mark pending tasks as completed
   - ✅ UI updates instantly
   - ✅ Stats recalculate

9. **Delete Tasks**
   - Delete several tasks
   - ✅ Removed from list
   - ✅ Stats adjust

10. **Logout and Login**
    - Logout
    - ✅ Redirected to login
    - Login again
    - ✅ All user's tasks still there

---

## ❌ Common Issues & Solutions

### Issue 1: "Cannot connect to MySQL"
**Solution:**
```bash
# Start MySQL service
net start MySQL80

# Or check MySQL is running on port 3306
netstat -an | findstr 3306
```

### Issue 2: "Database 'taskmanager_db' does not exist"
**Solution:**
```sql
mysql -u root -p
CREATE DATABASE taskmanager_db;
EXIT;
```

### Issue 3: "npm install fails"
**Solution:**
```bash
# Clear npm cache
npm cache clean --force
npm install
```

### Issue 4: "Port 5000 already in use"
**Solution:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000
# Kill the process (replace PID)
taskkill /PID <PID_NUMBER> /F

# Or change port in backend/.env
PORT=5001
```

### Issue 5: "Postman shows 401 Unauthorized"
**Solution:**
- Ensure you're using the token from login/register
- Check Authorization header format: `Bearer YOUR_TOKEN`
- Token might be expired (24h), login again to get new token

### Issue 6: "Frontend can't connect to backend"
**Solution:**
- Ensure backend is running on port 5000
- Check Vite proxy config in `frontend/vite.config.js`
- Verify no CORS errors in browser console

### Issue 7: "Tasks not appearing after creation"
**Solution:**
- Check browser console for errors
- Verify token is valid
- Check backend terminal for error messages
- Verify MySQL Tasks table has data: `SELECT * FROM Tasks;`

### Issue 8: "Description validation error"
**Solution:**
- Ensure description is at least 20 characters
- Check for leading/trailing whitespace
- Error should show in UI form validation

---

## 📊 Verification Checklist

Use this checklist to verify all features:

### Backend API Checklist:
- [ ] ✅ Health check endpoint works
- [ ] ✅ User registration works
- [ ] ✅ User login works
- [ ] ✅ JWT token generated
- [ ] ✅ Create task endpoint works
- [ ] ✅ Get tasks endpoint works
- [ ] ✅ Filter by status works
- [ ] ✅ Search tasks works
- [ ] ✅ Sort tasks works
- [ ] ✅ Pagination works
- [ ] ✅ Update task works
- [ ] ✅ Delete task works
- [ ] ✅ Get stats endpoint works
- [ ] ✅ Protected routes require auth
- [ ] ✅ Data persists in MySQL

### Frontend UI Checklist:
- [ ] ✅ Registration page works
- [ ] ✅ Login page works
- [ ] ✅ Dashboard loads
- [ ] ✅ Statistics display correctly
- [ ] ✅ Task list displays
- [ ] ✅ Add task form works
- [ ] ✅ Form validation works
- [ ] ✅ Filter buttons work
- [ ] ✅ Search box works
- [ ] ✅ Complete task button works
- [ ] ✅ Delete task button works
- [ ] ✅ Dark mode toggle works
- [ ] ✅ Responsive on mobile
- [ ] ✅ Loading states show
- [ ] ✅ Empty states show
- [ ] ✅ Error messages display

### Database Checklist:
- [ ] ✅ Users table created
- [ ] ✅ Tasks table created
- [ ] ✅ Passwords are hashed
- [ ] ✅ Foreign key relationship (user_id) works
- [ ] ✅ Timestamps auto-populate
- [ ] ✅ Data persists after server restart

---

## 🎯 Testing Complete!

If all checkboxes are ticked, your full-stack application is working perfectly! 🎉

**Next Steps:**
1. Deploy to production (Heroku, AWS, Vercel)
2. Add more features (file uploads, comments, due dates)
3. Improve UI/UX
4. Add more test coverage
5. Setup CI/CD pipeline

---

**Created by:** o2h Full Stack Developer Assessment
**Date:** June 20, 2026
