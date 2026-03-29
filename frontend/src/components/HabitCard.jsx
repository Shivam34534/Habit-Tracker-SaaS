import React from 'react';
import { CheckCircle, Circle, Flame } from 'lucide-react';

export default function HabitCard({ habit }) {
  const isCompletedToday = habit.completions?.some(
    c => c.date === new Date().toISOString().split('T')[0] && c.status
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{habit.name}</h3>
          <p className="text-sm text-gray-500">{habit.frequency === 'daily' ? 'Daily Goal' : 'Weekly Goal'}</p>
        </div>
        <button className="text-gray-400 hover:text-blue-500 transition">
          {isCompletedToday ? (
            <CheckCircle className="w-8 h-8 text-green-500 fill-green-50" />
          ) : (
            <Circle className="w-8 h-8" />
          )}
        </button>
      </div>

      <div className="flex items-center mt-6 p-3 bg-orange-50 rounded-lg">
        <Flame className="w-5 h-5 text-orange-500 mr-2" />
        <span className="text-orange-700 font-medium">
          {habit.currentStreak || 0} Day Streak!
        </span>
      </div>
    </div>
  );
}
