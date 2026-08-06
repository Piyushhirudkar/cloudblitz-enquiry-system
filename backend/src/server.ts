import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import { connectDB } from './config/db';
import { User } from './models/User';
import bcrypt from 'bcryptjs';

const PORT = process.env.PORT || 5000;

const seedAdminUser = async () => {
  try {
    const adminExists = await User.findOne({ role: 'admin', isDeleted: false });
    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash('Admin@123456', salt);
      await User.create({
        name: 'System Admin',
        email: 'admin@cloudblitz.com',
        passwordHash,
        role: 'admin',
      });
      console.log('[Seed] Default admin account created: admin@cloudblitz.com / Admin@123456');
    }
  } catch (error) {
    console.error('[Seed Error]:', error);
  }
};

const startServer = async () => {
  await connectDB();
  await seedAdminUser();

  app.listen(PORT, () => {
    console.log(`🚀 CloudBlitz Server running on port ${PORT}`);
    console.log(`📚 Swagger API Docs available at http://localhost:${PORT}/api/docs`);
    console.log(`❤️ Healthcheck available at http://localhost:${PORT}/api/health`);
  });
};

startServer();
