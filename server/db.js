const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/urlshortener';
    await mongoose.connect(mongoURI, {
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB Connection Error:', err.message);
    // Remove process.exit(1) to keep the server alive if DB is down
  }
};

module.exports = connectDB;
