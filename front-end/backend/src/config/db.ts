import mongoose from 'mongoose';
import { config } from './env';

// MongoDB connection options - updated for newer MongoDB versions
const mongoOptions: mongoose.ConnectOptions = {
  maxPoolSize: 10, // Maintain up to 10 socket connections
  serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
  socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
  autoIndex: true, // Build indexes
  retryWrites: true, // Retry write operations if they fail
  w: 'majority', // Write concern
};

// Connection state tracking
let isConnected = false;
let connectionAttempts = 0;
const maxConnectionAttempts = 5;
let isMockMode = false;

export const connectDB = async (): Promise<void> => {
  if (isConnected) {
    console.log('✅ MongoDB already connected');
    return;
  }

  // In development mode, if MongoDB is not available, continue without it
  if (config.NODE_ENV === 'development') {
    try {
      await mongoose.connect(config.MONGODB_URI, mongoOptions);
      
      isConnected = true;
      connectionAttempts = 0;
      isMockMode = false;
      
      console.log('✅ MongoDB connected successfully');
      console.log(`📊 Database: ${config.MONGODB_URI.split('/').pop()}`);
      
      // Set up connection event listeners
      mongoose.connection.on('error', (error) => {
        console.error('❌ MongoDB connection error:', error);
        isConnected = false;
      });

      mongoose.connection.on('disconnected', () => {
        console.warn('⚠️ MongoDB disconnected');
        isConnected = false;
      });

      mongoose.connection.on('reconnected', () => {
        console.log('🔄 MongoDB reconnected');
        isConnected = true;
      });

      // Graceful shutdown
      process.on('SIGINT', async () => {
        await disconnectDB();
        process.exit(0);
      });

    } catch (error) {
      console.warn('⚠️ MongoDB connection failed in development mode, continuing in mock mode...');
      console.warn('💡 To use database features, make sure MongoDB is running or set MONGODB_URI');
      console.warn('💡 Running in mock mode - all data will be stored in memory');
      isConnected = false;
      isMockMode = true;
      return; // Don't exit in development mode
    }
  } else {
    // Production mode - require database connection
    try {
      connectionAttempts++;
      console.log(`🔄 Attempting to connect to MongoDB (attempt ${connectionAttempts}/${maxConnectionAttempts})...`);
      
      await mongoose.connect(config.MONGODB_URI, mongoOptions);
      
      isConnected = true;
      connectionAttempts = 0;
      isMockMode = false;
      
      console.log('✅ MongoDB connected successfully');
      console.log(`📊 Database: ${config.MONGODB_URI.split('/').pop()}`);
      
      // Set up connection event listeners
      mongoose.connection.on('error', (error) => {
        console.error('❌ MongoDB connection error:', error);
        isConnected = false;
      });

      mongoose.connection.on('disconnected', () => {
        console.warn('⚠️ MongoDB disconnected');
        isConnected = false;
      });

      mongoose.connection.on('reconnected', () => {
        console.log('🔄 MongoDB reconnected');
        isConnected = true;
      });

      // Graceful shutdown
      process.on('SIGINT', async () => {
        await disconnectDB();
        process.exit(0);
      });

    } catch (error) {
      console.error('❌ MongoDB connection error:', error);
      
      if (connectionAttempts < maxConnectionAttempts) {
        console.log(`🔄 Retrying connection in 5 seconds...`);
        setTimeout(() => connectDB(), 5000);
      } else {
        console.error('❌ Max connection attempts reached. Exiting...');
        process.exit(1);
      }
    }
  }
};

export const disconnectDB = async (): Promise<void> => {
  try {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      isConnected = false;
      console.log('✅ MongoDB disconnected successfully');
    }
  } catch (error) {
    console.error('❌ MongoDB disconnection error:', error);
    throw error;
  }
};

export const getConnectionStatus = (): boolean => {
  return isConnected && mongoose.connection.readyState === 1;
};

export const isInMockMode = (): boolean => {
  return isMockMode;
};

export const getConnectionStats = () => {
  return {
    isConnected: getConnectionStatus(),
    isMockMode: isMockMode,
    readyState: mongoose.connection.readyState,
    host: mongoose.connection.host,
    port: mongoose.connection.port,
    name: mongoose.connection.name,
  };
};
