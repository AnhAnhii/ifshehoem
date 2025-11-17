import React, { useState } from 'react';
import { Challenge } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getRelationshipIdea } from '../services/geminiService';
import { TrashIcon, LightbulbIcon, LoaderIcon, SparklesIcon, PlusIcon, FlameIcon } from './icons';

export const ChallengesSection: React.FC = () => {
  const [challenges, setChallenges] = useLocalStorage<Challenge[]>('couple_challenges', []);
  const [newChallengeText, setNewChallengeText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'pending' | 'completed'>('pending');

  const addChallenge = (text: string) => {
     setChallenges(prev => [...prev, { id: Date.now().toString(), text, completed: false }]);
  };

  const handleAddChallengeForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (newChallengeText.trim()) {
      addChallenge(newChallengeText.trim());
      setNewChallengeText('');
    }
  };

  const handleDeleteChallenge = (id: string) => {
    setChallenges(prev => prev.filter(c => c.id !== id));
  };
  
  const handleToggleComplete = (id: string) => {
    setChallenges(prev => prev.map(c => 
        c.id === id 
        ? { ...c, completed: !c.completed, dateCompleted: !c.completed ? new Date().toISOString() : undefined } 
        : c
    ));
  };

  const fetchIdea = async () => {
    setIsLoading(true);
    const idea = await getRelationshipIdea('challenge');
    if (idea && !idea.includes("Xin lỗi")) {
      addChallenge(idea);
    } else {
      // Handle error case, maybe show a toast notification in a real app
      console.error("Failed to fetch idea or error message received.");
      setNewChallengeText(idea); // show error in input as fallback
    }
    setIsLoading(false);
  };

  const pendingChallenges = challenges.filter(c => !c.completed);
  const completedChallenges = challenges.filter(c => c.completed).sort((a,b) => new Date(b.dateCompleted!).getTime() - new Date(a.dateCompleted!).getTime());

  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-700 mb-6 text-center">Thử Thách Tình Yêu</h2>
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col sm:flex-row gap-2 mb-4">
            <form onSubmit={handleAddChallengeForm} className="flex-grow flex gap-2">
              <input type="text" value={newChallengeText} onChange={(e) => setNewChallengeText(e.target.value)} placeholder="Tự thêm thử thách..." className="flex-grow p-2 border-2 border-rose-100 rounded-lg focus:border-rose-300 focus:ring-0" />
              <button type="submit" className="py-2 px-3 bg-gradient-to-br from-rose-400 to-rose-500 text-white rounded-lg hover:from-rose-500 hover:to-rose-600 shadow-md font-semibold"><PlusIcon /></button>
            </form>
            <button onClick={fetchIdea} disabled={isLoading} className="flex-shrink-0 flex items-center justify-center gap-2 bg-yellow-400 text-yellow-900 py-2 px-4 rounded-lg shadow-md hover:bg-yellow-500 transition-all disabled:bg-slate-300 font-semibold">
              {isLoading ? <LoaderIcon /> : <LightbulbIcon />} Gợi Ý Cho Tui
            </button>
        </div>

        <div className="border-b border-slate-200 mb-4">
            <nav className="-mb-px flex gap-6" aria-label="Tabs">
                <button onClick={() => setActiveTab('pending')} className={`${activeTab === 'pending' ? 'border-rose-500 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>
                    Chưa hoàn thành ({pendingChallenges.length})
                </button>
                <button onClick={() => setActiveTab('completed')} className={`${activeTab === 'completed' ? 'border-rose-500 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>
                    Đã chinh phục ({completedChallenges.length})
                </button>
            </nav>
        </div>
        
        <div>
          {activeTab === 'pending' && (
            pendingChallenges.length > 0 ? (
              <ul className="space-y-3">
                {pendingChallenges.map(c => (
                   <li key={c.id} className="flex items-center gap-3 p-3 rounded-lg bg-rose-50/60 hover:bg-rose-100/50 transition-colors">
                     <FlameIcon className="w-5 h-5 text-rose-400 flex-shrink-0" />
                     <span className="flex-grow text-slate-800">{c.text}</span>
                     <button onClick={() => handleToggleComplete(c.id)} className="text-xs font-semibold bg-green-200 text-green-800 px-2 py-1 rounded-full hover:bg-green-300">Hoàn thành</button>
                     <button onClick={() => handleDeleteChallenge(c.id)} className="text-slate-400 hover:text-red-500"><TrashIcon /></button>
                   </li>
                ))}
              </ul>
            ) : <p className="text-center text-slate-500 italic py-8">Tuyệt vời! Hai bạn đã chinh phục tất cả thử thách.</p>
          )}

          {activeTab === 'completed' && (
             completedChallenges.length > 0 ? (
              <ul className="space-y-3">
                {completedChallenges.map(c => (
                   <li key={c.id} className="flex items-start gap-3 p-3 rounded-lg bg-green-50/60">
                     <SparklesIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                     <div className="flex-grow">
                        <p className="text-slate-500 line-through">{c.text}</p>
                        <p className="text-xs text-slate-400 mt-1">Hoàn thành ngày {new Date(c.dateCompleted!).toLocaleDateString('vi-VN')}</p>
                     </div>
                     <button onClick={() => handleToggleComplete(c.id)} className="text-xs font-semibold text-amber-700 hover:underline">Hoàn tác</button>
                   </li>
                ))}
              </ul>
            ) : <p className="text-center text-slate-500 italic py-8">Chưa có thử thách nào được hoàn thành. Cố lên nhé!</p>
          )}
        </div>

      </div>
    </div>
  );
};