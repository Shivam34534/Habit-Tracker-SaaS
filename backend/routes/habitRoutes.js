import express from 'express';
import { createHabit, getHabits, toggleHabitStatus } from '../controllers/habitController.js';
import { protect } from '../middleware/authMiddleware.js';
import { checkPlanLimit } from '../middleware/tierMiddleware.js';

const router = express.Router();

router.post('/', protect, checkPlanLimit, createHabit);
router.get('/', protect, getHabits);
router.patch('/:id/toggle', protect, toggleHabitStatus);

export default router;
