const request = require('supertest');
const app = require('../server');
const { sequelize, User } = require('../models');

jest.setTimeout(30000);

describe('Forgot / Reset Password Integration Tests', () => {
  beforeAll(async () => {
    // Sync database
    await sequelize.sync({ force: true });
    
    // Create a dummy user
    await User.create({
      username: 'resetuser',
      email: 'reset@example.com',
      password: 'oldpassword123'
    });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('POST /api/auth/forgot-password', () => {
    it('should generate a token for an existing email', async () => {
      const res = await request(app)
        .post('/api/auth/forgot-password')
        .send({ email: 'reset@example.com' });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body).toHaveProperty('resetToken');
      expect(res.body.resetToken).toBeDefined();
    });

    it('should return 404 for a non-existing email', async () => {
      const res = await request(app)
        .post('/api/auth/forgot-password')
        .send({ email: 'nonexistent@example.com' });

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 if email is missing', async () => {
      const res = await request(app)
        .post('/api/auth/forgot-password')
        .send({});

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('POST /api/auth/reset-password/:token', () => {
    let validToken;

    beforeEach(async () => {
      // Re-trigger forgot password to get a fresh valid token
      const res = await request(app)
        .post('/api/auth/forgot-password')
        .send({ email: 'reset@example.com' });
      validToken = res.body.resetToken;
    });

    it('should successfully reset password with valid token', async () => {
      const res = await request(app)
        .post(`/api/auth/reset-password/${validToken}`)
        .send({ password: 'newpassword123' });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);

      // Verify login works with new password
      const loginRes = await request(app)
        .post('/api/auth/login')
        .send({
          emailOrUsername: 'reset@example.com',
          password: 'newpassword123'
        });
      expect(loginRes.statusCode).toBe(200);
      expect(loginRes.body.success).toBe(true);

      // Verify login fails with old password
      const oldLoginRes = await request(app)
        .post('/api/auth/login')
        .send({
          emailOrUsername: 'reset@example.com',
          password: 'oldpassword123'
        });
      expect(oldLoginRes.statusCode).toBe(401);
    });

    it('should fail to reset if password is too short', async () => {
      const res = await request(app)
        .post(`/api/auth/reset-password/${validToken}`)
        .send({ password: '123' });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should fail to reset with an invalid token', async () => {
      const res = await request(app)
        .post('/api/auth/reset-password/invalidtoken123')
        .send({ password: 'newpassword123' });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should fail to reset with an expired token', async () => {
      // Manually expire token in database
      const user = await User.findOne({ where: { email: 'reset@example.com' } });
      user.reset_password_expires = Date.now() - 1000; // Expired 1 second ago
      await user.save();

      const res = await request(app)
        .post(`/api/auth/reset-password/${validToken}`)
        .send({ password: 'newpassword123' });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });
});
