import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: "Welcome to the Habit Tracker SaaS API" });
});

// Import and use routes (to be added later)
// import userRoutes from './routes/userRoutes.js';
// app.use('/api/users', userRoutes);

export default app;
