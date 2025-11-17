import React, { useState } from 'react';
import { Goal } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getRelationshipIdea } from '../services/geminiService';
import { TrashIcon, LightbulbIcon, LoaderIcon, PlusIcon } from './icons';

export const GoalsSection: React.FC = () => {
  const [goals, setGoals] = useLocalStorage<Goal[]>('goals', []);
  const [newGoalText, setNewGoalText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGoalText.trim()) {
      setGoals(prev => [...prev, { id: Date.now().toString(), text: newGoalText.trim(), completed: false }]);
      setNewGoalText('');
    }
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(prev => prev.filter(goal => goal.id !== id));
  };
  
  const handleToggleGoal = (id: string) => {
    setGoals(prev => prev.map(goal => goal.id === id ? { ...goal, completed: !goal.completed } : goal));
  };

  const fetchIdea = async () => {
    setIsLoading(true);
    const idea = await getRelationshipIdea('goal');
    setNewGoalText(idea);
    setIsLoading(false);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-700 mb-6 text-center">Mục Tiêu & Kế Hoạch Chung</h2>
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-2xl font-bold text-slate-700">Mục Tiêu Chung</h3>
            <button onClick={fetchIdea} disabled={isLoading} className="flex items-center gap-2 bg-yellow-400 text-yellow-900 py-2 px-4 rounded-full shadow-lg hover:bg-yellow-500 transition-all disabled:bg-slate-300">
              {isLoading ? <LoaderIcon /> : <LightbulbIcon />} <span className="font-semibold">Lấy Ý Tưởng</span>
            </button>
        </div>
        
        <form onSubmit={handleAddGoal} className="flex gap-2">
          <input type="text" value={newGoalText} onChange={(e) => setNewGoalText(e.target.value)} placeholder="Một kế hoạch mới..." className="flex-grow p-2 border-2 border-rose-100 rounded-lg focus:border-rose-300 focus:ring-0" />
          <button type="submit" className="py-2 px-4 bg-gradient-to-br from-rose-400 to-rose-500 text-white rounded-lg hover:from-rose-500 hover:to-rose-600 shadow-md transition-all font-semibold">Thêm</button>
        </form>
        
        <ul className="mt-4 space-y-2">
          {goals.map(goal => (
            <li key={goal.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-rose-50/70">
              <input type="checkbox" checked={goal.completed} onChange={() => handleToggleGoal(goal.id)} className="h-5 w-5 rounded border-gray-300 text-rose-600 focus:ring-rose-500" />
              <span className={`flex-grow ${goal.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>{goal.text}</span>
              <button onClick={() => handleDeleteGoal(goal.id)} className="text-slate-400 hover:text-red-500"><TrashIcon /></button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};