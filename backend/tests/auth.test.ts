import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/app';
import { User } from '../src/models/User';

describe('Auth API Endpoints', () => {
  beforeAll(async () => {
    const mongoUri = process.env.MONGODB_TEST_URI || 'mongodb://127.0.0.1:27017/cloudblitz_test_db';
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(mongoUri);
    }
  });

  afterEach(async () => {
    await User.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user successfully', async () => {
      const res = await request(app).post('/api/auth/register').send({
        name: 'Test Staff',
        email: 'staff@test.com',
        password: 'password123',
        role: 'staff',
      });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('token');
      expect(res.body.user).toHaveProperty('email', 'staff@test.com');
    });

    it('should reject registration with duplicate email', async () => {
      await request(app).post('/api/auth/register').send({
        name: 'Test Staff',
        email: 'staff@test.com',
        password: 'password123',
      });

      const res = await request(app).post('/api/auth/register').send({
        name: 'Duplicate Staff',
        email: 'staff@test.com',
        password: 'password123',
      });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain('already exists');
    });
  });

  describe('POST /api/auth/login', () => {
    it('should authenticate user and return token', async () => {
      await request(app).post('/api/auth/register').send({
        name: 'Test Login User',
        email: 'login@test.com',
        password: 'password123',
      });

      const res = await request(app).post('/api/auth/login').send({
        email: 'login@test.com',
        password: 'password123',
      });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('token');
      expect(res.body.user).toHaveProperty('email', 'login@test.com');
    });

    it('should fail with incorrect password', async () => {
      await request(app).post('/api/auth/register').send({
        name: 'Test Login User',
        email: 'login@test.com',
        password: 'password123',
      });

      const res = await request(app).post('/api/auth/login').send({
        email: 'login@test.com',
        password: 'wrongpassword',
      });

      expect(res.status).toBe(401);
    });
  });
});
