import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/app';
import { User } from '../src/models/User';

describe('User Management API Endpoints (Admin Only)', () => {
  let adminToken: string;
  let staffToken: string;

  beforeAll(async () => {
    const mongoUri = process.env.MONGODB_TEST_URI || 'mongodb://127.0.0.1:27017/cloudblitz_test_db';
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(mongoUri);
    }
  });

  beforeEach(async () => {
    await User.deleteMany({});

    // Register admin user
    const adminRes = await request(app).post('/api/auth/register').send({
      name: 'System Admin',
      email: 'admin_test@cloudblitz.com',
      password: 'adminpassword123',
      role: 'admin',
    });
    adminToken = adminRes.body.token;

    // Register staff user
    const staffRes = await request(app).post('/api/auth/register').send({
      name: 'Staff User',
      email: 'staff_test@cloudblitz.com',
      password: 'staffpassword123',
      role: 'staff',
    });
    staffToken = staffRes.body.token;
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  describe('GET /api/users', () => {
    it('should allow admin to list all users', async () => {
      const res = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body.users.length).toBe(2);
    });

    it('should forbid non-admin (staff) from listing users', async () => {
      const res = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${staffToken}`);

      expect(res.status).toBe(403);
    });
  });

  describe('POST /api/users', () => {
    it('should allow admin to create a new user', async () => {
      const res = await request(app)
        .post('/api/users')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'New Agent',
          email: 'agent@cloudblitz.com',
          password: 'agentpassword123',
          role: 'staff',
        });

      expect(res.status).toBe(201);
      expect(res.body.user).toHaveProperty('email', 'agent@cloudblitz.com');
    });
  });

  describe('DELETE /api/users/:id', () => {
    it('should allow admin to soft delete a user', async () => {
      const targetUser = await User.findOne({ email: 'staff_test@cloudblitz.com' });

      const res = await request(app)
        .delete(`/api/users/${targetUser?._id}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body.message).toContain('deleted successfully');
    });
  });
});
