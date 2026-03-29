import Habit from '../models/Habit.js';

export const checkPlanLimit = async (req, res, next) => {
  try {
    const user = req.user;
    const habitCount = await Habit.countDocuments({ userId: user._id });

    if (user.plan === 'free' && habitCount >= 3) {
      return res.status(403).json({ 
        message: 'Free tier limit reached (3 habits). Upgrade to Basic for unlimited habits!' 
      });
    }
    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
