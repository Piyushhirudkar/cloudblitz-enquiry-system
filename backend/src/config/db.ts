import mongoose from 'mongoose';

export const connectDB = async (uri?: string): Promise<void> => {
  try {
    const dbUri = uri || process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cloudblitz_enquiry_db';
    await mongoose.connect(dbUri);
    console.log(`[Database] Connected successfully to MongoDB at ${dbUri.split('@').pop()}`);
  } catch (error) {
    console.error('[Database] MongoDB connection error:', error);
    process.exit(1);
  }
};
