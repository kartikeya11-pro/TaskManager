# 🚀 TaskManager - Step-by-Step Execution Guide

This guide will walk you through setting up and testing your complete full-stack application from scratch.

---

## 📋 Phase 1: Pre-Flight Checks (5 minutes)

### ✅ Step 1.1: Verify Node.js Installation
```bash
node --version
npm --version
```
**Expected Output:**
```
v16.x.x or higher
8.x.x or higher
```

**If not installed:** Download from https://nodejs.org/

---

### ✅ Step 1.2: Verify MySQL Server is Running

**Option A - Using Services:**
1. Press `Win + R`
2. Type `services.msc` and press Enter
3. Find "MySQL80" (or similar)
4. Status should be "Running"
5. If not, right-click → Start

**Option B - Using Command Line:**
```bash
net start MySQL80
```

**Option C - Check Port:**
```bash
netstat -an | findstr 3306
```
Should show: `0.0.0.0:3306` or `127.0.0.1:3306`

---

### ✅ Step 1.3: Verify Project Structure
```bash
cd e:\TaskManager
dir
```
**Should see:**
```
backend/
frontend/
README.md
package.json
```

---

## 🗄️ Phase 2: Database Setup (5 minutes)

### ✅ Step 2.1: Login to MySQL
```bash
mysql -u root -p
```
**Enter password:** `Akash@3011`

---

### ✅ Step 2.2: Create Databases
```sql
-- Create production database
CREATE DATABASE IF NOT EXISTS taskmanager_db;

-- Create test database (optional)
CREATE DATABASE IF NOT EXISTS taskmanager_db_test;

-- Verify databases were created
SHOW DATABASES;
```

**Expected Output:**
```
+---------------------+
| Database            |
+---------------------+
| taskmanager_db      |
| taskmanager_db_test |
| ...                 |
+---------------------+
```

---

### ✅ Step 2.3: Exit MySQL
```sql
EXIT;
```

---

## 🔧 Phase 3: Backend Setup & Testing (10 minutes)

### ✅ Step 3.1: Navigate to Backend
```bash
cd e:\TaskManager\backend
```

---

### ✅ Step 3.2: Install Dependencies
```bash
npm install
```

**Expected Output:**
```
added 150+ packages in 30s
```

**Common Issue:** If you see errors, try:
```bash
npm cache clean --force
npm install
```

---

### ✅ Step 3.3: Verify .env Configuration
```bash
type .env
```

**Should contain:**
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

**If password is different, edit the file:**
```bash
notepad .env
```

---

### ✅ Step 3.4: Start Backend Server
```bash
npm start
```

**Expected Output:**
```
Database synced successfully.
Server is running on port 5000
```

**✨ SUCCESS! Backend is running on http://localhost:5000**

**Keep this terminal running!**

---

### ✅ Step 3.5: Test Backend Health Check
**Open a NEW terminal:**
```bash
curl http://localhost:5000/api/health
```

**Expected Response:**
```json
{"status":"ok","message":"Task Manager API is running"}
```

**Or open in browser:** http://localhost:5000/api/health

---

### ✅ Step 3.6: Verify Database Tables Created
**Open a NEW terminal:**
```bash
mysql -u root -p
```
Enter password: `Akash@3011`

```sql
USE taskmanager_db;
SHOW TABLES;
```

**Expected Output:**
```
+---------------------------+
| Tables_in_taskmanager_db  |
+---------------------------+
| Tasks                     |
| Users                     |
+---------------------------+
```

**Verify table structure:**
```sql
DESCRIBE Users;
DESCRIBE Tasks;
EXIT;
```

**✅ Database setup complete!**

---

## 🎨 Phase 4: Frontend Setup (5 minutes)

### ✅ Step 4.1: Navigate to Frontend
**Open a NEW terminal (keep backend running):**
```bash
cd e:\TaskManager\frontend
```

---

### ✅ Step 4.2: Install Dependencies
```bash
npm install
```

**Expected Output:**
```
added 200+ packages in 40s
```

---

### ✅ Step 4.3: Start Frontend Server
```bash
npm run dev
```

**Expected Output:**
```
VITE v5.2.0  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h to show help
```

**✨ SUCCESS! Frontend is running on http://localhost:5173**

**Keep this terminal running too!**

---

### ✅ Step 4.4: Open Application in Browser
Open your browser and navigate to:
```
http://localhost:5173
```

**You should see the TaskManager application!**

---

## 📮 Phase 5: Postman API Testing (20 minutes)

### ✅ Step 5.1: Install Postman (if not installed)
Download from: https://www.postman.com/downloads/

---

### ✅ Step 5.2: Import Collection
1. Open Postman
2. Click "Import" button (top left)
3. Click "files"
4. Navigate to `e:\TaskManager\TaskManager_Postman_Collection.json`
5. Click "Import"

**✅ You should see "TaskManager API - Complete Collection" in your Collections**

---

### ✅ Step 5.3: Set Base URL Variable
1. Click on the collection name
2. Go to "Variables" tab
3. Set `baseUrl` to: `http://localhost:5000/api`
4. Click "Save"

---

### ✅ Step 5.4: Test User Registration

**Request:**
1. Expand "Authentication" folder
2. Click "Register User"
3. Click "Send"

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

**✅ Token automatically saved to collection variable!**

---

### ✅ Step 5.5: Verify User in Database
```bash
mysql -u root -p
```
```sql
USE taskmanager_db;
SELECT id, username, email FROM Users;
```

**Expected Output:**
```
+----+----------+------------------+
| id | username | email            |
+----+----------+------------------+
|  1 | testuser | test@example.com |
+----+----------+------------------+
```

**✅ User successfully created!**

```sql
EXIT;
```

---

### ✅ Step 5.6: Test User Login

**Request:**
1. Click "Login User"
2. Click "Send"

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

**✅ Authentication working!**

---

### ✅ Step 5.7: Create Multiple Tasks

**Expand "Tasks - CRUD Operations" folder**

**Create Task 1:**
1. Click "Create Task - Pending"
2. Click "Send"

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "task": {
    "id": 1,
    "title": "Build Login Page",
    "description": "Create a responsive login page...",
    "status": "Pending",
    "user_id": 1,
    "created_at": "2026-06-20T...",
    "updated_at": "2026-06-20T..."
  }
}
```

**✅ First task created!**

---

**Create Task 2:**
1. Click "Create Task - In Progress"
2. Click "Send"

**✅ Second task created!**

---

**Create Task 3:**
1. Click "Create Task - Completed"
2. Click "Send"

**✅ Third task created!**

---

### ✅ Step 5.8: Verify Tasks in Database
```bash
mysql -u root -p
```
```sql
USE taskmanager_db;
SELECT id, title, status, created_at FROM Tasks;
```

**Expected Output:**
```
+----+---------------------------+--------------+---------------------+
| id | title                     | status       | created_at          |
+----+---------------------------+--------------+---------------------+
|  1 | Build Login Page          | Pending      | 2026-06-20 10:30:00 |
|  2 | Setup Database Schema     | In Progress  | 2026-06-20 10:31:00 |
|  3 | Initialize Git Repository | Completed    | 2026-06-20 10:32:00 |
+----+---------------------------+--------------+---------------------+
```

**✅ All tasks stored in MySQL!**

```sql
EXIT;
```

---

### ✅ Step 5.9: Test Get All Tasks

**Request:**
1. Click "Get All Tasks"
2. Click "Send"

**Expected Response (200):**
```json
{
  "success": true,
  "tasks": [
    {
      "id": 3,
      "title": "Initialize Git Repository",
      "description": "Create git repository...",
      "status": "Completed",
      "user_id": 1,
      "created_at": "2026-06-20T10:32:00.000Z",
      "updated_at": "2026-06-20T10:32:00.000Z"
    },
    {
      "id": 2,
      "title": "Setup Database Schema",
      "description": "Design and implement...",
      "status": "In Progress",
      "user_id": 1,
      "created_at": "2026-06-20T10:31:00.000Z",
      "updated_at": "2026-06-20T10:31:00.000Z"
    },
    {
      "id": 1,
      "title": "Build Login Page",
      "description": "Create a responsive...",
      "status": "Pending",
      "user_id": 1,
      "created_at": "2026-06-20T10:30:00.000Z",
      "updated_at": "2026-06-20T10:30:00.000Z"
    }
  ],
  "pagination": {
    "totalTasks": 3,
    "totalPages": 1,
    "currentPage": 1,
    "limit": 6
  }
}
```

**✅ Tasks retrieved successfully! (sorted by created_at DESC)**

---

### ✅ Step 5.10: Test Dashboard Statistics

**Expand "Dashboard Statistics" folder**

**Request:**
1. Click "Get Dashboard Stats"
2. Click "Send"

**Expected Response (200):**
```json
{
  "success": true,
  "stats": {
    "total": 3,
    "pending": 1,
    "inProgress": 1,
    "completed": 1
  }
}
```

**✅ Statistics calculated correctly!**

---

### ✅ Step 5.11: Test Filter by Status

**Expand "Tasks - Filtering & Search" folder**

**Request:**
1. Click "Filter by Status - Pending"
2. Click "Send"

**Expected Response:**
- Only tasks with status "Pending" returned
- Task "Build Login Page" should appear

**✅ Filtering works!**

---

### ✅ Step 5.12: Test Search

**Request:**
1. Click "Search Tasks by Keyword"
2. Modify URL: `?search=database` (or keep default "login")
3. Click "Send"

**Expected Response:**
- Only tasks matching the search term in title or description

**✅ Search works!**

---

### ✅ Step 5.13: Test Sorting

**Expand "Tasks - Sorting" folder**

**Request:**
1. Click "Sort by Title (ASC)"
2. Click "Send"

**Expected Response:**
- Tasks sorted alphabetically by title (A → Z)

**✅ Sorting works!**

---

### ✅ Step 5.14: Test Update Task

**Request:**
1. Go back to "Tasks - CRUD Operations"
2. Click "Update Task Status"
3. **IMPORTANT:** Change URL to use an existing task ID
   - Current: `http://localhost:5000/api/tasks/1`
   - Use task ID from your database
4. Click "Send"

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "task": {
    "id": 1,
    "status": "Completed",
    ...
  }
}
```

**✅ Task status updated!**

**Verify in Database:**
```sql
mysql -u root -p
USE taskmanager_db;
SELECT id, title, status FROM Tasks WHERE id = 1;
EXIT;
```

---

### ✅ Step 5.15: Test Delete Task

**Request:**
1. Click "Delete Task"
2. **IMPORTANT:** Change URL to use task ID you want to delete
   - Example: `http://localhost:5000/api/tasks/3`
3. Click "Send"

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

**✅ Task deleted!**

**Verify in Database:**
```sql
mysql -u root -p
USE taskmanager_db;
SELECT COUNT(*) FROM Tasks;
-- Should be one less than before
EXIT;
```

---

### ✅ Step 5.16: Test Pagination (Create More Tasks First)

**Create 10+ tasks using "Create Task" requests**

Then:

**Request:**
1. Expand "Tasks - Pagination"
2. Click "Page 1 (6 items)"
3. Click "Send"

**Expected Response:**
- First 6 tasks returned
- Pagination info shows totalPages, currentPage, etc.

**Request:**
1. Click "Page 2 (6 items)"
2. Click "Send"

**Expected Response:**
- Next 6 tasks returned

**✅ Pagination works!**

---

## 🌐 Phase 6: Frontend Browser Testing (20 minutes)

### ✅ Step 6.1: Open Application
Make sure both servers are running:
- Backend: http://localhost:5000 ✅
- Frontend: http://localhost:5173 ✅

Open browser: http://localhost:5173

---

### ✅ Step 6.2: Test Registration
1. Click "Register" or navigate to registration page
2. Fill in form:
   - Username: `frontend_user`
   - Email: `frontend@example.com`
   - Password: `password123`
3. Click "Register"

**Expected Result:**
- ✅ Redirected to Dashboard
- ✅ Success message displayed
- ✅ Navbar shows username

---

### ✅ Step 6.3: Test Logout & Login
1. Click "Logout" button
2. ✅ Redirected to login page
3. Click "Login"
4. Fill in:
   - Email/Username: `frontend@example.com`
   - Password: `password123`
5. Click "Login"

**Expected Result:**
- ✅ Redirected to Dashboard
- ✅ Logged in successfully

---

### ✅ Step 6.4: View Dashboard
**Check the following elements:**
- ✅ Dashboard Statistics Cards (4 cards):
  - Total Tasks
  - Pending Tasks
  - In Progress Tasks
  - Completed Tasks
- ✅ Filter Buttons (All, Pending, In Progress, Completed)
- ✅ Search Box
- ✅ Add Task Button
- ✅ Task List (cards or table)
- ✅ Each task shows:
  - Title
  - Description
  - Status badge
  - Created date
  - Complete button
  - Delete button

---

### ✅ Step 6.5: Create Task via Frontend
1. Click "Add Task" button
2. Fill in form:
   - Title: `Frontend Test Task`
   - Description: `This task was created through the frontend user interface to test the integration`
   - Status: `Pending`
3. Click "Create Task"

**Expected Result:**
- ✅ Redirected to Dashboard
- ✅ New task appears in the list
- ✅ Statistics update (Total +1, Pending +1)
- ✅ Success message/notification

---

### ✅ Step 6.6: Verify in Database
```bash
mysql -u root -p
```
```sql
USE taskmanager_db;
SELECT title, status FROM Tasks WHERE title LIKE '%Frontend Test Task%';
```

**Expected Output:**
```
+--------------------+---------+
| title              | status  |
+--------------------+---------+
| Frontend Test Task | Pending |
+--------------------+---------+
```

**✅ Frontend successfully saving to MySQL!**

```sql
EXIT;
```

---

### ✅ Step 6.7: Test Filter by Status
1. On Dashboard, click "Pending" button

**Expected Result:**
- ✅ Only pending tasks visible
- ✅ Other tasks hidden

2. Click "Completed" button

**Expected Result:**
- ✅ Only completed tasks visible

3. Click "All" button

**Expected Result:**
- ✅ All tasks visible again

---

### ✅ Step 6.8: Test Search
1. Type "frontend" in search box

**Expected Result:**
- ✅ Only tasks matching "frontend" in title/description shown
- ✅ Other tasks hidden
- ✅ Search works in real-time (or after pressing Enter/Search button)

2. Clear search box

**Expected Result:**
- ✅ All tasks reappear

---

### ✅ Step 6.9: Test Complete Task
1. Find a pending task
2. Click "Complete" button (checkmark icon)

**Expected Result:**
- ✅ Task status changes to "Completed"
- ✅ Task card style changes (e.g., green color)
- ✅ Statistics update (Pending -1, Completed +1)
- ✅ Success notification

**Verify in Database:**
```sql
mysql -u root -p
USE taskmanager_db;
SELECT id, title, status FROM Tasks ORDER BY updated_at DESC LIMIT 5;
EXIT;
```

**✅ Status updated in MySQL!**

---

### ✅ Step 6.10: Test Delete Task
1. Find a task
2. Click "Delete" button (trash icon)
3. Confirm deletion (if confirmation dialog appears)

**Expected Result:**
- ✅ Task disappears from list
- ✅ Statistics update (Total -1, corresponding status -1)
- ✅ Success notification

**Verify in Database:**
```sql
mysql -u root -p
USE taskmanager_db;
SELECT COUNT(*) FROM Tasks;
-- Should be one less
EXIT;
```

**✅ Task deleted from MySQL!**

---

### ✅ Step 6.11: Test Dark Mode Toggle
1. Look for theme toggle button (sun/moon icon)
2. Click to toggle

**Expected Result:**
- ✅ UI switches between light/dark theme
- ✅ Colors invert appropriately
- ✅ Glassmorphic effects adjust

3. Refresh page (F5)

**Expected Result:**
- ✅ Theme preference persists (localStorage)

---

### ✅ Step 6.12: Test Responsive Design
1. Resize browser window to mobile size (< 768px)
   - Or press F12 and toggle device toolbar

**Expected Result:**
- ✅ Layout adapts to mobile view
- ✅ Task cards stack vertically
- ✅ Statistics cards stack
- ✅ All features still accessible
- ✅ Text remains readable

2. Resize back to desktop

**Expected Result:**
- ✅ Layout returns to desktop view

---

### ✅ Step 6.13: Test Form Validation
1. Click "Add Task"
2. Try to submit empty form

**Expected Result:**
- ✅ Error message: "Title is required"

3. Enter title: `Test`
4. Enter description: `Short` (less than 20 chars)
5. Try to submit

**Expected Result:**
- ✅ Error message: "Description must be at least 20 characters"

6. Enter valid data and submit

**Expected Result:**
- ✅ Task created successfully

---

### ✅ Step 6.14: Test Empty State
1. Delete all tasks (one by one or via database)
2. Refresh Dashboard

**Expected Result:**
- ✅ Empty state message displayed
- ✅ "No tasks yet" or similar
- ✅ Suggestion to create first task
- ✅ Statistics show all zeros

---

### ✅ Step 6.15: Test Loading States
1. Create a task
2. Watch for loading indicator

**Expected Result:**
- ✅ Loading spinner/indicator shows while request is processing
- ✅ Button becomes disabled during submission
- ✅ Loading disappears when complete

---

## 🧪 Phase 7: Run Automated Tests (5 minutes)

### ✅ Step 7.1: Run Backend Tests
**Open a NEW terminal:**
```bash
cd e:\TaskManager\backend
npm test
```

**Expected Output:**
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
    ✓ Should search tasks (55ms)

Test Suites: 1 passed, 1 total
Tests:       8 passed, 8 total
Snapshots:   0 total
Time:        3.5s
```

**✅ All tests passing!**

---

## 🎯 Phase 8: Final Verification Checklist

### Backend API ✅
- [x] Health check endpoint works
- [x] User registration works
- [x] User login works & returns JWT
- [x] Create task (saves to MySQL)
- [x] Get all tasks (reads from MySQL)
- [x] Filter by status works
- [x] Search tasks works
- [x] Sort tasks works
- [x] Pagination works
- [x] Update task (updates MySQL)
- [x] Delete task (deletes from MySQL)
- [x] Dashboard statistics works
- [x] Protected routes require authentication
- [x] Automated tests pass

### Frontend UI ✅
- [x] Registration page works
- [x] Login page works
- [x] Dashboard displays
- [x] Statistics cards show correct numbers
- [x] Task list displays all tasks
- [x] Add task form works
- [x] Form validation works
- [x] Filter buttons work
- [x] Search functionality works
- [x] Complete task button works
- [x] Delete task button works
- [x] Dark mode toggle works
- [x] Responsive on mobile
- [x] Loading states display
- [x] Empty states display
- [x] Error messages display

### Database ✅
- [x] Database created
- [x] Users table created with correct schema
- [x] Tasks table created with correct schema
- [x] Foreign key relationship (user_id) works
- [x] Passwords are hashed (bcrypt)
- [x] Timestamps auto-populate
- [x] Data persists after server restart

### Integration ✅
- [x] Frontend can register users
- [x] Frontend can login users
- [x] Frontend can create tasks (saves to DB)
- [x] Frontend can view tasks (reads from DB)
- [x] Frontend can filter tasks
- [x] Frontend can search tasks
- [x] Frontend can update tasks (updates DB)
- [x] Frontend can delete tasks (deletes from DB)
- [x] Statistics update in real-time
- [x] Authentication persists across page reloads
- [x] User can only see/modify their own tasks

---

## 🎉 SUCCESS!

**Your full-stack TaskManager application is now:**
✅ **FULLY FUNCTIONAL**
✅ **TESTED END-TO-END**
✅ **INTEGRATED WITH MYSQL**
✅ **READY FOR DEMO/SUBMISSION**

---

## 📊 Feature Coverage Summary

### ✅ Required Features (100%)
- ✅ View all tasks
- ✅ Create new task
- ✅ Mark task as completed
- ✅ Delete task
- ✅ Filter tasks by status
- ✅ Responsive design
- ✅ Form validation
- ✅ REST APIs
- ✅ MySQL database
- ✅ Clean code structure
- ✅ Documentation

### ✅ Advanced Features (100%)
- ✅ JWT Authentication (Login/Register)
- ✅ Search tasks (by title/description)
- ✅ Pagination (page, limit)
- ✅ Sort by created date (and other fields)
- ✅ Dashboard statistics
- ✅ Unit tests (Jest + Supertest)

### ✅ Bonus Features (100%)
- ✅ Dark mode toggle
- ✅ Premium glassmorphic UI
- ✅ Loading indicators
- ✅ Empty states
- ✅ User isolation (users only see own tasks)
- ✅ Password hashing (bcrypt)

---

## 📝 Next Steps

### For Development:
1. Add more features (file uploads, comments, due dates, priorities)
2. Improve UI/UX (animations, transitions, better mobile experience)
3. Add more test coverage (frontend tests, E2E tests)
4. Setup CI/CD pipeline (GitHub Actions, Jenkins)
5. Add API rate limiting
6. Add request logging (Morgan)
7. Add email notifications

### For Deployment:
1. Setup production database (AWS RDS, Heroku Postgres)
2. Deploy backend (Heroku, AWS EC2, DigitalOcean)
3. Deploy frontend (Vercel, Netlify, AWS S3 + CloudFront)
4. Setup environment variables for production
5. Configure CORS for production domains
6. Add HTTPS/SSL certificates
7. Setup monitoring (Sentry, LogRocket)

### For Assessment/Demo:
1. Record demo video showing all features
2. Take screenshots for documentation
3. Prepare presentation slides
4. Practice explaining the architecture
5. Be ready to discuss:
   - Technology choices (why React, Node.js, MySQL?)
   - Design patterns used
   - Security considerations (JWT, password hashing)
   - Performance optimizations
   - Future enhancements

---

## 🆘 Troubleshooting

**Backend won't start:**
- Check MySQL is running
- Verify .env credentials
- Check port 5000 isn't already in use
- Run `npm install` again

**Frontend won't start:**
- Check port 5173 isn't already in use
- Run `npm install` again
- Clear browser cache
- Check console for errors

**Can't connect to database:**
- Verify MySQL service is running
- Check credentials in .env
- Verify database exists: `SHOW DATABASES;`
- Check firewall isn't blocking port 3306

**Postman shows 401 Unauthorized:**
- Register/login to get a fresh token
- Check Authorization header format
- Token expires after 24 hours

**Tasks not showing in frontend:**
- Check browser console for errors
- Verify backend is returning data (check Postman)
- Check network tab in DevTools
- Verify you're logged in (token in localStorage)

---

## 📚 Reference Files

- `README.md` - Project overview and setup
- `TESTING_GUIDE.md` - Detailed testing instructions
- `STEP_BY_STEP_EXECUTION.md` - This file
- `TaskManager_Postman_Collection.json` - Importable Postman tests
- `QUICK_START.bat` - Automated startup script

---

**Congratulations! You've successfully built, tested, and verified a complete full-stack web application! 🎉**
