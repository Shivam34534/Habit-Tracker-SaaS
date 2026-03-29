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

// Import and use routes
import authRoutes from './routes/authRoutes.js';
import habitRoutes from './routes/habitRoutes.js';

app.use('/api/auth', authRoutes);
app.use('/api/habits', habitRoutes);

export default app;
