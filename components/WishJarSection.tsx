import React, { useState } from 'react';
import { Wish } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { GiftIcon, TrashIcon, SparklesIcon, PlusIcon } from './icons';

export const WishJarSection: React.FC = () => {
  const [wishes, setWishes] = useLocalStorage<Wish[]>('wish_jar', []);
  const [newWishText, setNewWishText] = useState('');

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (newWishText.trim()) {
      setWishes(prev => [...prev, { id: Date.now().toString(), text: newWishText.trim(), completed: false }]);
      setNewWishText('');
    }
  };

  const handleDeleteWish = (id: string) => {
    setWishes(prev => prev.filter(wish => wish.id !== id));
  };

  const handleToggleWish = (id: string) => {
    setWishes(prev => prev.map(wish => wish.id === id ? { ...wish, completed: !wish.completed } : wish));
  };
  
  const pendingWishes = wishes.filter(w => !w.completed);
  const completedWishes = wishes.filter(w => w.completed);

  return (
    <div>
      <div className="text-center mb-6">
        <div className="inline-block p-4 bg-rose-100 rounded-full mb-2">
            <GiftIcon className="w-10 h-10 text-rose-500" />
        </div>
        <h2 className="text-3xl font-bold text-slate-700">Lọ Điều Ước</h2>
      </div>
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-slate-700 mb-4">Viết một điều ước...</h3>
        <form onSubmit={handleAddWish} className="flex gap-2">
          <input type="text" value={newWishText} onChange={(e) => setNewWishText(e.target.value)} placeholder="Mình ước..." className="flex-grow p-2 border-2 border-rose-100 rounded-lg focus:border-rose-300 focus:ring-0" />
          <button type="submit" className="py-2 px-4 bg-gradient-to-br from-rose-400 to-rose-500 text-white rounded-lg hover:from-rose-500 hover:to-rose-600 shadow-md transition-all font-semibold">Gửi vào lọ</button>
        </form>

        <div className="mt-8">
          <h4 className="text-xl font-bold text-slate-600 mb-3">Những điều ước đang chờ...</h4>
          {pendingWishes.length > 0 ? (
            <ul className="space-y-2">
              {pendingWishes.map(wish => (
                <li key={wish.id} className="flex items-center gap-3 p-3 rounded-md bg-rose-50/50 hover:bg-rose-100/50 transition-colors">
                  <span className="flex-grow text-slate-700">{wish.text}</span>
                  <button onClick={() => handleToggleWish(wish.id)} className="flex items-center gap-1 text-green-600 hover:text-green-700 font-semibold text-sm"><SparklesIcon className="w-4 h-4" /> Hoàn thành</button>
                  <button onClick={() => handleDeleteWish(wish.id)} className="text-slate-400 hover:text-red-500"><TrashIcon /></button>
                </li>
              ))}
            </ul>
          ) : <p className="text-slate-500 italic">Lọ điều ước đang trống. Hãy lấp đầy nó nhé!</p>}
        </div>

        <div className="mt-8">
          <h4 className="text-xl font-bold text-slate-600 mb-3">Điều ước đã thành hiện thực</h4>
           {completedWishes.length > 0 ? (
            <ul className="space-y-2">
              {completedWishes.map(wish => (
                <li key={wish.id} className="flex items-center gap-3 p-3 rounded-md bg-green-50/50">
                  <span className="flex-grow line-through text-slate-400">{wish.text}</span>
                  <button onClick={() => handleToggleWish(wish.id)} className="text-amber-600 hover:text-amber-700 text-sm font-semibold">Hoàn tác</button>
                </li>
              ))}
            </ul>
          ) : <p className="text-slate-500 italic">Chưa có điều ước nào được thực hiện.</p>}
        </div>
      </div>
    </div>
  );
};