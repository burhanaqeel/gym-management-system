// backend/config/db.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config(); // Load environment variables from .env file

/**
 * Connect to MongoDB database
 * This function establishes a connection to the MongoDB database
 * using the connection string from environment variables
 * @returns {Promise} Mongoose connection promise
 */
const connectDB = async () => {
  try {
    // Configure mongoose options for better stability and performance
    const options = {
      // These are the default options in Mongoose 6+
      // Explicitly setting them for clarity and future compatibility
    };
    
    // Attempt to connect to MongoDB
    const conn = await mongoose.connect(process.env.MONGODB_URI, options);
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

export default connectDB;