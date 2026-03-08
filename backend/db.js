const mongoose = require('mongoose');

// Apni MongoDB Connection String yahan dalein
const MONGO_URI = "mongodb+srv://abdulroot:abdulroot@completecoding.lds3v8h.mongodb.net/queueDB?appName=CompleteCoding";

function connectDB() {
  return mongoose.connect(MONGO_URI, {
    // options can be added here if needed
  });
}

module.exports = { connectDB };
