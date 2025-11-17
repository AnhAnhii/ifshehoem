import React, { useState, useCallback } from 'react';
import { First } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { PlusIcon, AwardIcon, TrashIcon } from './icons';

const AddFirstModal: React.FC<{ onAdd: (first: Omit<First, 'id'>) => void; onClose: () => void }> = ({ onAdd, onClose }) => {
  const [title, setTitle] = useState('');
  const [story, setStory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && story && date) {
      onAdd({ title, story, date: new Date(date).toISOString() });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-rose-500">Thêm Một "Lần Đầu Tiên"</h2>
        <form onSubmit={handleSubmit}>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full p-2 border-2 border-rose-100 rounded-lg mb-4 focus:border-rose-300 focus:ring-0" required />
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Lần đầu tiên chúng ta..." className="w-full p-2 border-2 border-rose-100 rounded-lg mb-4 focus:border-rose-300 focus:ring-0" required />
          <textarea value={story} onChange={(e) => setStory(e.target.value)} placeholder="Kể lại câu chuyện kỷ niệm đó..." className="w-full p-2 border-2 border-rose-100 rounded-lg mb-4 h-24 focus:border-rose-300 focus:ring-0" required />
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" onClick={onClose} className="py-2 px-4 bg-slate-200 rounded-lg hover:bg-slate-300 font-semibold">Hủy</button>
            <button type="submit" className="py-2 px-4 bg-gradient-to-br from-rose-400 to-rose-500 text-white rounded-lg hover:from-rose-500 hover:to-rose-600 shadow-md font-semibold">Lưu</button>
          </div>
        </form>
      </div>
    </div>
  );
};


export const FirstsSection: React.FC = () => {
  const [firsts, setFirsts] = useLocalStorage<First[]>('our_firsts', []);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addFirst = useCallback((newFirst: Omit<First, 'id'>) => {
    setFirsts(prev => [...prev, { ...newFirst, id: Date.now().toString() }].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    setIsModalOpen(false);
  }, [setFirsts]);

  const deleteFirst = useCallback((id: string) => {
    if (window.confirm('Bạn có chắc muốn xóa kỷ niệm lần đầu này không?')) {
      setFirsts(prev => prev.filter(f => f.id !== id));
    }
  }, [setFirsts]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-slate-700">Bảng Vàng "Lần Đầu Tiên"</h2>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-gradient-to-br from-rose-400 to-rose-500 text-white py-2 px-5 rounded-full shadow-lg hover:from-rose-500 hover:to-rose-600 transition-all transform hover:scale-105">
          <PlusIcon /> <span className="font-semibold">Thêm Kỷ Niệm</span>
        </button>
      </div>

      {isModalOpen && <AddFirstModal onAdd={addFirst} onClose={() => setIsModalOpen(false)} />}
      
      {firsts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {firsts.map(first => (
            <div key={first.id} className="bg-white rounded-xl shadow-lg p-6 flex flex-col hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-rose-500">{new Date(first.date).toLocaleDateString('vi-VN')}</p>
                  <h3 className="text-xl font-bold text-slate-800 mt-1">{first.title}</h3>
                </div>
                <AwardIcon className="w-8 h-8 text-amber-400" />
              </div>
              <p className="text-slate-600 mt-3 flex-grow">{first.story}</p>
              <button onClick={() => deleteFirst(first.id)} className="text-xs text-red-500 hover:underline mt-4 self-start flex items-center gap-1"><TrashIcon /> Xóa</button>
            </div>
          ))}
        </div>
      ) : (
         <div className="text-center py-20 bg-white/50 rounded-xl border-2 border-dashed border-rose-200">
          <div className="inline-block p-4 bg-rose-100 rounded-full">
            <AwardIcon className="w-12 h-12 text-rose-400" />
          </div>
          <p className="mt-4 text-slate-500">Chưa có "lần đầu tiên" nào được ghi lại. Cùng nhau tạo nên nhé!</p>
        </div>
      )}
    </div>
  );
};