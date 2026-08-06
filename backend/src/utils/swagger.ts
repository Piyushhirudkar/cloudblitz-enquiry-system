import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'CloudBlitz Enquiry Management System API',
    version: '1.0.0',
    description: 'RESTful API documentation for CloudBlitz CRM / Enquiry Management System built with Express, Mongoose, and TypeScript.',
    contact: {
      name: 'CloudBlitz Support',
      email: 'support@cloudblitz.com',
    },
  },
  servers: [
    {
      url: 'http://localhost:5000/api',
      description: 'Development Server',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          email: { type: 'string' },
          role: { type: 'string', enum: ['admin', 'staff'] },
          createdAt: { type: 'string', format: 'date-time' },
        },
      },
      Enquiry: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          customerName: { type: 'string' },
          email: { type: 'string' },
          phone: { type: 'string' },
          message: { type: 'string' },
          status: { type: 'string', enum: ['New', 'In Progress', 'Closed'] },
          assignedTo: { $ref: '#/components/schemas/User' },
          createdAt: { type: 'string', format: 'date-time' },
        },
      },
    },
  },
  paths: {
    '/health': {
      get: {
        summary: 'Health Check Endpoint',
        responses: {
          '200': {
            description: 'System health status',
          },
        },
      },
    },
    '/auth/register': {
      post: {
        summary: 'Register a new staff/admin user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email', 'password'],
                properties: {
                  name: { type: 'string' },
                  email: { type: 'string' },
                  password: { type: 'string' },
                  role: { type: 'string', enum: ['admin', 'staff'] },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'User registered successfully' },
          '400': { description: 'Validation error or duplicate email' },
        },
      },
    },
    '/auth/login': {
      post: {
        summary: 'Authenticate user and get JWT token',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string' },
                  password: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Login successful' },
          '401': { description: 'Invalid credentials' },
        },
      },
    },
    '/auth/me': {
      get: {
        summary: 'Get current user profile',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': { description: 'User profile details' },
          '401': { description: 'Unauthorized' },
        },
      },
    },
    '/enquiries': {
      get: {
        summary: 'List enquiries with filters & search',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'status', in: 'query', schema: { type: 'string' } },
          { name: 'search', in: 'query', schema: { type: 'string' } },
        ],
        responses: {
          '200': { description: 'Filtered enquiry list' },
        },
      },
      post: {
        summary: 'Create a new enquiry',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['customerName', 'email', 'phone', 'message'],
                properties: {
                  customerName: { type: 'string' },
                  email: { type: 'string' },
                  phone: { type: 'string' },
                  message: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Enquiry created' },
        },
      },
    },
    '/users': {
      get: {
        summary: 'List all users (Admin only)',
        security: [{ bearerAuth: [] }],
        responses: {
          '200': { description: 'User list' },
          '403': { description: 'Forbidden' },
        },
      },
    },
  },
};

export const setupSwagger = (app: Express): void => {
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
  console.log('[Swagger] API Documentation UI available at /api/docs');
};
