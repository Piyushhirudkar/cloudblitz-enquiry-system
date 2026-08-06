import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/app';
import { Enquiry } from '../src/models/Enquiry';
import { User } from '../src/models/User';

describe('Enquiry API Endpoints', () => {
  let authToken: string;

  beforeAll(async () => {
    const mongoUri = process.env.MONGODB_TEST_URI || 'mongodb://127.0.0.1:27017/cloudblitz_test_db';
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(mongoUri);
    }
  });

  beforeEach(async () => {
    await Enquiry.deleteMany({});
    await User.deleteMany({});

    // Register test user
    const res = await request(app).post('/api/auth/register').send({
      name: 'Enquiry Test Admin',
      email: 'admin_enquiry@test.com',
      password: 'password123',
      role: 'admin',
    });

    authToken = res.body.token;
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  describe('POST /api/enquiries', () => {
    it('should create an enquiry successfully', async () => {
      const res = await request(app).post('/api/enquiries').send({
        customerName: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        message: 'Interested in AWS Cloud Architect course',
      });

      expect(res.status).toBe(201);
      expect(res.body.enquiry).toHaveProperty('customerName', 'John Doe');
      expect(res.body.enquiry.status).toBe('New');
    });
  });

  describe('GET /api/enquiries', () => {
    it('should list enquiries when authenticated', async () => {
      await Enquiry.create({
        customerName: 'Jane Smith',
        email: 'jane@example.com',
        phone: '9876543210',
        message: 'DevOps inquiry',
      });

      const res = await request(app)
        .get('/api/enquiries')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.enquiries.length).toBe(1);
      expect(res.body.stats.total).toBe(1);
    });

    it('should reject unauthenticated request', async () => {
      const res = await request(app).get('/api/enquiries');
      expect(res.status).toBe(401);
    });
  });
});
