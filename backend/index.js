import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Successfully connected to MongoDB Atlas! 🚀');
  } catch (error) {
    console.error('Connection failed ❌', error);
    process.exit(1); // Stop the script if connection fails
  }
};

connectDB();
