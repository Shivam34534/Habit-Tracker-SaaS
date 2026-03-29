import Habit from '../models/Habit.js';

export const createHabit = async (req, res) => {
  const { name, description, frequency } = req.body;
  try {
    const habit = await Habit.create({ userId: req.user._id, name, description, frequency });
    res.status(201).json(habit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.user._id });
    res.json(habits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const toggleHabitStatus = async (req, res) => {
  const { id } = req.params;
  const { date, status } = req.body;
  try {
    const habit = await Habit.findById(id);
    if (!habit) return res.status(404).json({ message: 'Habit not found' });
    if (habit.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const completionIndex = habit.completions.findIndex(c => c.date === date);
    if (completionIndex > -1) {
      habit.completions[completionIndex].status = status;
    } else {
      habit.completions.push({ date, status });
    }

    await habit.save();
    res.json(habit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
