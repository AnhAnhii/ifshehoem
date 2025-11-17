import React, { useState, useMemo, useEffect } from 'react';
import { TodoItem, UserTodos } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { FlowerPot } from './FlowerPot';
import { TrashIcon, PlusIcon } from './icons';

const TodoList: React.FC<{
  title: string;
  items: TodoItem[];
  onToggle: (id: string) => void;
  onAdd: (text: string) => void;
  onDelete: (id: string) => void;
}> = ({ title, items, onToggle, onAdd, onDelete }) => {
  const [newItemText, setNewItemText] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItemText.trim()) {
      onAdd(newItemText.trim());
      setNewItemText('');
    }
  };

  const completion = useMemo(() => {
    if (items.length === 0) return 0;
    const completedCount = items.filter(item => item.completed).length;
    return Math.round((completedCount / items.length) * 100);
  }, [items]);

  return (
    <div className="w-full lg:w-1/2 p-1">
      <div className="bg-white rounded-xl shadow-lg p-6 h-full flex flex-col">
        <div className="flex justify-between items-start">
            <div>
                <h3 className="text-2xl font-bold text-slate-700">{title}</h3>
                <p className="text-rose-500 font-semibold">{completion}% hoàn thành</p>
            </div>
            <FlowerPot completion={completion} />
        </div>
        <form onSubmit={handleAdd} className="flex gap-2 mt-4">
          <input
            type="text"
            value={newItemText}
            onChange={(e) => setNewItemText(e.target.value)}
            placeholder="Thêm việc mới..."
            className="flex-grow p-2 border-2 border-rose-100 rounded-lg focus:border-rose-300 focus:ring-0"
          />
          <button type="submit" className="py-2 px-4 bg-gradient-to-br from-rose-400 to-rose-500 text-white rounded-lg hover:from-rose-500 hover:to-rose-600 shadow-md transition-all"><PlusIcon className="w-5 h-5"/></button>
        </form>
        <ul className="mt-4 space-y-2 overflow-y-auto flex-grow pr-2">
          {items.map(item => (
            <li key={item.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-rose-50/70">
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => onToggle(item.id)}
                className="h-5 w-5 rounded border-gray-300 text-rose-600 focus:ring-rose-500"
              />
              <span className={`flex-grow ${item.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>{item.text}</span>
              <button onClick={() => onDelete(item.id)} className="text-slate-400 hover:text-red-500">
                <TrashIcon />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};


export const TodoSection: React.FC = () => {
  const [todos, setTodos] = useLocalStorage<UserTodos>('todos', { me: [], partner: [] });

  useEffect(() => {
    const handleDailyNotification = async () => {
      // Check if Notification API is supported
      if (!('Notification' in window)) {
        console.log("This browser does not support desktop notification");
        return;
      }

      const lastCheck = localStorage.getItem('todoNotificationLastCheck');
      const today = new Date().toISOString().split('T')[0];

      // Only check once per day
      if (lastCheck === today) {
        return;
      }
      
      localStorage.setItem('todoNotificationLastCheck', today);

      const pendingCount = todos.me.filter(t => !t.completed).length + todos.partner.filter(t => !t.completed).length;

      if (pendingCount > 0) {
        const showNotification = () => {
          new Notification('Góc Nhỏ Tình Yêu Nhắc Nhở 💖', {
            body: `Bạn ơi, còn ${pendingCount} công việc đang chờ đó nha! Cố lên nào! 💪`,
            icon: '/vite.svg' 
          });
        };

        let permission = Notification.permission;
        if (permission === 'granted') {
          showNotification();
        } else if (permission !== 'denied') {
          permission = await Notification.requestPermission();
          if (permission === 'granted') {
            showNotification();
          }
        }
      }
    };

    handleDailyNotification();
  }, [todos]);

  const handleToggle = (list: 'me' | 'partner', id: string) => {
    setTodos(prev => ({
      ...prev,
      [list]: prev[list].map(item => item.id === id ? { ...item, completed: !item.completed } : item)
    }));
  };
  
  const handleAdd = (list: 'me' | 'partner', text: string) => {
    setTodos(prev => ({
      ...prev,
      [list]: [...prev[list], { id: Date.now().toString(), text, completed: false }]
    }));
  };

  const handleDelete = (list: 'me' | 'partner', id: string) => {
    setTodos(prev => ({
        ...prev,
        [list]: prev[list].filter(item => item.id !== id)
    }));
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-700 mb-6 text-center">Danh Sách Việc Cần Làm</h2>
      <div className="flex flex-col lg:flex-row -m-1">
        <TodoList title="Việc Của Tui" items={todos.me} onToggle={(id) => handleToggle('me', id)} onAdd={(text) => handleAdd('me', text)} onDelete={(id) => handleDelete('me', id)} />
        <TodoList title="Việc Của Nửa Kia" items={todos.partner} onToggle={(id) => handleToggle('partner', id)} onAdd={(text) => handleAdd('partner', text)} onDelete={(id) => handleDelete('partner', id)} />
      </div>
    </div>
  );
};