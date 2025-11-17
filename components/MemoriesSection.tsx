import React, { useState, useCallback } from 'react';
import { Memory } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { CameraIcon, PlusIcon } from './icons';

const PolaroidCard: React.FC<{ memory: Memory; onDelete: (id: string) => void; rotation: number }> = ({ memory, onDelete, rotation }) => (
  <div 
    className="bg-white p-4 pb-16 rounded-md shadow-lg relative transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    <img src={memory.imageUrl} alt={memory.caption} className="w-full h-48 object-cover border-2 border-slate-100" />
    <div className="absolute bottom-4 left-4 right-4">
      <p className="font-pacifico text-lg text-slate-700">{memory.caption}</p>
      <div className="flex justify-between items-center mt-2">
        <p className="text-xs font-semibold text-rose-500/80">{new Date(memory.date).toLocaleDateString('vi-VN')}</p>
        <button onClick={() => onDelete(memory.id)} className="text-xs text-red-500/70 hover:text-red-500 hover:underline">Xóa</button>
      </div>
    </div>
  </div>
);


const AddMemoryModal: React.FC<{ onAdd: (memory: Omit<Memory, 'id'>) => void; onClose: () => void }> = ({ onAdd, onClose }) => {
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (image && caption && date) {
      onAdd({ imageUrl: image, caption, date: new Date(date).toISOString() });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-pacifico text-rose-500 mb-4">Thêm Kỷ Niệm Mới</h2>
        <form onSubmit={handleSubmit}>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full p-2 border-2 border-rose-100 rounded-lg mb-4 focus:border-rose-300 focus:ring-0" />
          <textarea value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Hôm nay có gì vui?" className="w-full p-2 border-2 border-rose-100 rounded-lg mb-4 h-24 focus:border-rose-300 focus:ring-0" required />
          <input type="file" accept="image/*" onChange={handleImageChange} className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-rose-100 file:text-rose-700 hover:file:bg-rose-200 cursor-pointer" required />
          {image && <img src={image} alt="Preview" className="mt-4 rounded-md max-h-40 mx-auto" />}
          <div className="flex justify-end gap-2 mt-6">
            <button type="button" onClick={onClose} className="py-2 px-5 bg-slate-200 rounded-lg font-semibold hover:bg-slate-300 transition-colors">Hủy</button>
            <button type="submit" className="py-2 px-5 bg-gradient-to-br from-rose-400 to-rose-500 text-white rounded-lg font-semibold hover:from-rose-500 hover:to-rose-600 transition-all shadow-md hover:shadow-lg">Lưu</button>
          </div>
        </form>
      </div>
    </div>
  );
};


export const MemoriesSection: React.FC = () => {
  const [memories, setMemories] = useLocalStorage<Memory[]>('memories', []);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addMemory = useCallback((newMemory: Omit<Memory, 'id'>) => {
    setMemories(prev => [{ ...newMemory, id: Date.now().toString() }, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    setIsModalOpen(false);
  }, [setMemories]);
  
  const deleteMemory = useCallback((id: string) => {
    if(window.confirm('Bạn có chắc muốn xóa kỷ niệm này không?')) {
      setMemories(prev => prev.filter(m => m.id !== id));
    }
  }, [setMemories]);
  
  const rotationDegrees = [-1.5, 2, -1, 2.5, -2, 1];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-slate-700">Cuốn Sổ Kỷ Niệm</h2>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-gradient-to-br from-rose-400 to-rose-500 text-white py-2 px-5 rounded-full shadow-lg hover:from-rose-500 hover:to-rose-600 transition-all transform hover:scale-105">
          <PlusIcon /> <span className="font-semibold">Thêm Kỷ Niệm</span>
        </button>
      </div>
      
      {isModalOpen && <AddMemoryModal onAdd={addMemory} onClose={() => setIsModalOpen(false)} />}
      
      {memories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {memories.map((memory, index) => (
            <PolaroidCard key={memory.id} memory={memory} onDelete={deleteMemory} rotation={rotationDegrees[index % rotationDegrees.length]} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white/50 rounded-xl border-2 border-dashed border-rose-200">
          <div className="inline-block p-4 bg-rose-100 rounded-full">
            <CameraIcon className="w-12 h-12 text-rose-400" />
          </div>
          <p className="mt-4 text-slate-500">Chưa có kỷ niệm nào. Thêm kỷ niệm đầu tiên của bạn nhé!</p>
        </div>
      )}
    </div>
  );
};