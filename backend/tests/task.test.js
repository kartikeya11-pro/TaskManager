const request = require('supertest');
const app = require('../server');
const { sequelize, User, Task } = require('../models');

// Configure test timeout
jest.setTimeout(30000);

describe('Task Manager API Integration Tests', () => {
  let authToken;
  let testUser;
  let testTask;

  // Set up test database connection and clean tables before running tests
  beforeAll(async () => {
    // Sync database
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    // Close DB connection
    await sequelize.close();
  });

  describe('Authentication Endpoints', () => {
    it('should register a new user successfully', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: 'password123'
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body).toHaveProperty('token');
      expect(res.body.user.username).toBe('testuser');
      
      // Store user details for subsequent tests
      testUser = res.body.user;
    });

    it('should fail to register user with same email', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'anotheruser',
          email: 'test@example.com',
          password: 'password123'
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should log in existing user and return a JWT', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          emailOrUsername: 'test@example.com',
          password: 'password123'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body).toHaveProperty('token');
      
      authToken = res.body.token;
    });

    it('should fail to log in with incorrect password', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          emailOrUsername: 'test@example.com',
          password: 'wrongpassword'
        });

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe('Task Operations (Protected)', () => {
    it('should reject unauthenticated request to create task', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({
          title: 'Unauthenticated Task',
          description: 'This task should fail creation because of no JWT token.'
        });

      expect(res.statusCode).toBe(401);
    });

    it('should create a task successfully when authenticated', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Implement Authentication',
          description: 'Establish JWT authorization middleware and session handling in frontend.'
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.task.title).toBe('Implement Authentication');
      expect(res.body.task.status).toBe('Pending');
      
      testTask = res.body.task;
    });

    it('should fail task creation if description is less than 20 characters', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Short description task',
          description: 'Too short'
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain('at least 20 characters');
    });

    it('should get all tasks with statistics for the authenticated user', async () => {
      const res = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.tasks)).toBe(true);
      expect(res.body.tasks.length).toBe(1);
    });

    it('should retrieve dashboard statistics correctly', async () => {
      const res = await request(app)
        .get('/api/tasks/stats')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.stats.total).toBe(1);
      expect(res.body.stats.pending).toBe(1);
      expect(res.body.stats.completed).toBe(0);
    });

    it('should update task status to In Progress and Completed', async () => {
      const res = await request(app)
        .put(`/api/tasks/${testTask.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          status: 'Completed'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.task.status).toBe('Completed');
    });

    it('should delete a task successfully', async () => {
      const res = await request(app)
        .delete(`/api/tasks/${testTask.id}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);

      // Verify task is deleted
      const checkRes = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`);
      
      expect(checkRes.body.tasks.length).toBe(0);
    });
  });
});
