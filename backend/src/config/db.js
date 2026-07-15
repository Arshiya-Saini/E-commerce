import mongoose from 'mongoose';
import env from './env.js';

export const connectDB = async () => {
  

  try {
    mongoose.set('strictQuery', true);

    const connection = await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 10000
    });

    console.log(`MongoDB connected: ${connection.connection.host}`);
    return true;
  } catch (error) {
    console.error("FULL MONGODB ERROR:");
    console.error(error);
    return false;
  }
};