import mongoose from 'mongoose';

let isConnected = false; // track connection state

export async function connectDB() {
  if (isConnected) {
    console.log('✓ Already connected to MongoDB');
    return;
  }

  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/talentmatch';
    
    await mongoose.connect(MONGODB_URI);
    
    isConnected = true;
    console.log('✓ MongoDB connected');
    console.log('DB:', mongoose.connection.name);
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected!');
  isConnected = false;
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB error:', err);
});
