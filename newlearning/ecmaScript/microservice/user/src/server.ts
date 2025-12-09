// install express, dotenv, ssmongoose
// npm install express dotenv mongoose
// npm i -d @types/express @types/mongoose @types/dotenv
// npm i concurrently
// npm install nodemon --save-dev
// npm i jsonwebtoken @types/jsonwebtoken bcryptjs @types/bcryptjs
// npm i cors @types/cors

import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectToDatabase from './utils/db.js';
import userRoutes from './routes/user.js';
// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/mydatabase';
// mongoose.connect(mongoUri, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log('MongoDB connected'))
// .catch(err => console.error('MongoDB connection error:', err));

// Create an Express application
const app = express();
// Define a port for the server to listen on
const PORT = process.env.PORT || 3000;

connectToDatabase()
// Middleware to parse JSON bodies
app.use(express.json());
app.use('/api/v1',userRoutes)

// Server listening on the defined port
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});