import React, { border, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHabits } from '../store/slices/habitSlice';
import HabitCard from '../components/HabitCard';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useSelector((state) => state.auth);
  const { items: habits, isLoading } = useSelector((state) => state.habits);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      dispatch(fetchHabits());
    }
  }, [user, dispatch, navigate]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-10 pb-6 border-b border-gray-200">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back, {user.name}! 👋</h1>
            <p className="text-gray-500">
              You're currently on the <span className="text-blue-600 font-semibold capitalize bg-blue-50 px-2 py-1 rounded">{user.plan}</span> plan.
            </p>
          </div>
          <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition shadow-sm">
            + New Habit
          </button>
        </header>

        {isLoading ? (
          <div className="text-center py-20 text-gray-500">Loading your habits...</div>
        ) : habits.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-medium text-gray-800 mb-2">No habits yet</h3>
            <p className="text-gray-500 mb-6">Start building a better you today.</p>
            <button className="bg-blue-50 text-blue-600 px-6 py-2 rounded-lg font-medium hover:bg-blue-100 transition">
              Create Your First Habit
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {habits.map((habit) => (
              <HabitCard key={habit._id} habit={habit} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
