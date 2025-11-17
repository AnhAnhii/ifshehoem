import React, { useState, useEffect } from 'react';
import { SpinnerList } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { TrashIcon, PlusIcon } from './icons';

const defaultSpinnerLists: SpinnerList[] = [
  { 
    id: 'food', 
    name: 'Hôm nay ăn gì?', 
    options: [
      { id: '1', text: 'Cơm nhà' },
      { id: '2', text: 'Phở' },
      { id: '3', text: 'Bún chả' },
      { id: '4', text: 'Pizza' },
      { id: '5', text: 'Lẩu' },
    ]
  },
  { 
    id: 'movie', 
    name: 'Xem phim gì?', 
    options: [
      { id: '1', text: 'Phim Hành động' },
      { id: '2', text: 'Phim Tình cảm' },
      { id: '3', text: 'Phim Kinh dị' },
      { id: '4', text: 'Phim Hài' },
    ]
  },
];

const colors = ["#ffcdd2", "#f8bbd0", "#e1bee7", "#d1c4e9", "#c5cae9", "#bbdefb", "#b3e5fc", "#b2ebf2", "#b2dfdb", "#c8e6c9"];

const SpinnerWheel: React.FC<{ options: {text: string}[]; rotation: number; onTransitionEnd: () => void }> = ({ options, rotation, onTransitionEnd }) => {
  const arc = 360 / options.length;
  return (
    <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
      <div 
        className="absolute w-full h-full rounded-full border-4 border-white shadow-xl transition-transform duration-[4000ms] ease-out"
        style={{ transform: `rotate(${rotation}deg)` }}
        onTransitionEnd={onTransitionEnd}
      >
        {options.map((option, i) => (
          <div 
            key={i} 
            className="absolute w-1/2 h-1/2 origin-bottom-right"
            style={{ 
              transform: `rotate(${i * arc}deg)`,
              clipPath: `polygon(0 0, 100% 0, 100% 2px, ${Math.tan(arc/2 * Math.PI/180) * 100}% 100%, 2px 100%)`
            }}
          >
            <div 
              className="absolute w-full h-full flex justify-center items-center"
              style={{ 
                backgroundColor: colors[i % colors.length],
                transform: `rotate(${arc/2}deg) translateX(-50%)`,
                transformOrigin: 'top left',
                width: '180%' // Extend width to fill sector
              }}
            >
              <span className="text-sm font-semibold text-slate-700 -rotate-90 md:rotate-0">{option.text}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full border-4 border-rose-200"></div>
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2"
        style={{clipPath: 'polygon(50% 100%, 0 0, 100% 0)'}}
      >
        <div className="w-8 h-8 bg-rose-500"></div>
      </div>
    </div>
  );
};


export const SpinnerSection: React.FC = () => {
  const [lists, setLists] = useLocalStorage<SpinnerList[]>('spinner_lists', defaultSpinnerLists);
  const [selectedListId, setSelectedListId] = useState<string>(defaultSpinnerLists[0].id);
  const [newOptionText, setNewOptionText] = useState('');

  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const selectedList = lists.find(l => l.id === selectedListId) || lists[0];
  
  const handleSpin = () => {
    if (isSpinning || selectedList.options.length < 2) return;
    setIsSpinning(true);
    setResult(null);
    const newRotation = rotation + 360 * 5 + Math.random() * 360;
    setRotation(newRotation);
  };

  const onSpinEnd = () => {
    const finalAngle = rotation % 360;
    const arc = 360 / selectedList.options.length;
    const winningIndex = Math.floor((360 - finalAngle + arc/2) % 360 / arc);
    setResult(selectedList.options[winningIndex].text);
    setIsSpinning(false);
  };

  const handleAddOption = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOptionText.trim()) return;
    const newOption = { id: Date.now().toString(), text: newOptionText.trim() };
    setLists(lists.map(list => 
      list.id === selectedListId ? { ...list, options: [...list.options, newOption] } : list
    ));
    setNewOptionText('');
  };

  const handleDeleteOption = (optionId: string) => {
    setLists(lists.map(list => 
      list.id === selectedListId ? { ...list, options: list.options.filter(o => o.id !== optionId) } : list
    ));
  };


  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-700 mb-6 text-center">Vòng Quay Quyết Định</h2>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center">
              {result && !isSpinning && (
                  <div className="mb-4 p-3 bg-green-100 text-green-800 rounded-lg text-center shadow-inner">
                      <p className="font-semibold">Kết quả là:</p>
                      <p className="text-2xl font-bold">{result}</p>
                  </div>
              )}
              <SpinnerWheel options={selectedList.options} rotation={rotation} onTransitionEnd={onSpinEnd} />
              <button onClick={handleSpin} disabled={isSpinning || selectedList.options.length < 2} className="mt-6 py-3 px-8 bg-gradient-to-br from-rose-400 to-rose-500 text-white rounded-full text-lg font-bold shadow-lg hover:from-rose-500 hover:to-rose-600 disabled:bg-slate-300 transition-all transform hover:scale-105">
                {isSpinning ? 'Đang quay...' : 'QUAY!'}
              </button>
            </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-slate-700 mb-2">Chỉnh sửa lựa chọn</h3>
          <select value={selectedListId} onChange={e => setSelectedListId(e.target.value)} className="w-full p-2 border-2 border-rose-100 rounded-lg mb-4 focus:border-rose-300 focus:ring-0">
            {lists.map(list => <option key={list.id} value={list.id}>{list.name}</option>)}
          </select>

          <form onSubmit={handleAddOption} className="flex gap-2 mb-4">
            <input type="text" value={newOptionText} onChange={e => setNewOptionText(e.target.value)} placeholder="Thêm lựa chọn..." className="flex-grow p-2 border-2 border-rose-100 rounded-lg focus:border-rose-300 focus:ring-0" />
            <button type="submit" className="p-2 bg-rose-200 text-rose-800 rounded-lg hover:bg-rose-300"><PlusIcon /></button>
          </form>

          <ul className="space-y-2 h-64 overflow-y-auto pr-2">
            {selectedList.options.map(option => (
              <li key={option.id} className="flex justify-between items-center p-2 rounded-md hover:bg-rose-50/70">
                <span>{option.text}</span>
                <button onClick={() => handleDeleteOption(option.id)} className="text-slate-400 hover:text-red-500"><TrashIcon /></button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};