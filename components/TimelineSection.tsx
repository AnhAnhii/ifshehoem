import React, { useState, useCallback } from 'react';
import { Milestone } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { PlusIcon, CalendarClockIcon, TrashIcon } from './icons';

const AddMilestoneModal: React.FC<{ onAdd: (milestone: Omit<Milestone, 'id'>) => void; onClose: () => void }> = ({ onAdd, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && description && date) {
      onAdd({ title, description, date: new Date(date).toISOString() });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-rose-500">Thêm Cột Mốc Mới</h2>
        <form onSubmit={handleSubmit}>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full p-2 border-2 border-rose-100 rounded-lg mb-4 focus:border-rose-300 focus:ring-0" required />
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Tên cột mốc (ví dụ: Lần hẹn hò đầu tiên)" className="w-full p-2 border-2 border-rose-100 rounded-lg mb-4 focus:border-rose-300 focus:ring-0" required />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Kể lại câu chuyện của bạn..." className="w-full p-2 border-2 border-rose-100 rounded-lg mb-4 h-24 focus:border-rose-300 focus:ring-0" required />
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" onClick={onClose} className="py-2 px-4 bg-slate-200 rounded-lg hover:bg-slate-300 font-semibold">Hủy</button>
            <button type="submit" className="py-2 px-4 bg-gradient-to-br from-rose-400 to-rose-500 text-white rounded-lg hover:from-rose-500 hover:to-rose-600 shadow-md font-semibold">Lưu</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const TimelineSection: React.FC = () => {
  const [milestones, setMilestones] = useLocalStorage<Milestone[]>('timeline_milestones', []);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addMilestone = useCallback((newMilestone: Omit<Milestone, 'id'>) => {
    setMilestones(prev => [...prev, { ...newMilestone, id: Date.now().toString() }].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
    setIsModalOpen(false);
  }, [setMilestones]);

  const deleteMilestone = useCallback((id: string) => {
    if (window.confirm('Bạn có chắc muốn xóa cột mốc này không?')) {
      setMilestones(prev => prev.filter(m => m.id !== id));
    }
  }, [setMilestones]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-slate-700">Dòng Thời Gian Tình Yêu</h2>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-gradient-to-br from-rose-400 to-rose-500 text-white py-2 px-5 rounded-full shadow-lg hover:from-rose-500 hover:to-rose-600 transition-all transform hover:scale-105">
          <PlusIcon /> <span className="font-semibold">Thêm Cột Mốc</span>
        </button>
      </div>

      {isModalOpen && <AddMilestoneModal onAdd={addMilestone} onClose={() => setIsModalOpen(false)} />}

      {milestones.length > 0 ? (
        <div className="relative wrap overflow-hidden p-10 h-full">
          <div className="absolute border-opacity-20 border-rose-300 h-full border" style={{ left: '50%' }}></div>
          {milestones.map((milestone, index) => (
            <div key={milestone.id} className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? 'flex-row-reverse left-timeline' : 'right-timeline'}`}>
              <div className="order-1 w-5/12"></div>
              <div className="z-20 flex items-center order-1 bg-rose-500 shadow-xl w-8 h-8 rounded-full">
                <h1 className="mx-auto font-semibold text-lg text-white"></h1>
              </div>
              <div className="order-1 bg-white rounded-lg shadow-xl w-5/12 px-6 py-4 hover:shadow-2xl transition-shadow">
                 <p className="text-sm font-semibold text-rose-500">{new Date(milestone.date).toLocaleDateString('vi-VN')}</p>
                <h3 className="mb-3 font-bold text-slate-800 text-xl">{milestone.title}</h3>
                <p className="text-sm leading-snug tracking-wide text-slate-600 text-opacity-100">{milestone.description}</p>
                 <button onClick={() => deleteMilestone(milestone.id)} className="text-xs text-red-500 hover:underline mt-2 flex items-center gap-1"><TrashIcon /> Xóa</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white/50 rounded-xl border-2 border-dashed border-rose-200">
          <div className="inline-block p-4 bg-rose-100 rounded-full">
            <CalendarClockIcon className="w-12 h-12 text-rose-400" />
          </div>
          <p className="mt-4 text-slate-500">Chưa có cột mốc nào. Hãy cùng nhau tạo nên dấu ấn đầu tiên nhé!</p>
        </div>
      )}
    </div>
  );
};