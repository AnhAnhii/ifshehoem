import React, { useState } from 'react';
import { GuidelineItem, Guidelines } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ThumbsUpIcon, ThumbsDownIcon, TrashIcon, PlusIcon } from './icons';

const defaultDos: { text: string }[] = [
    { text: 'Luôn lắng nghe và tôn trọng ý kiến của nhau.' },
    { text: 'Dành cho nhau những lời khen và sự động viên mỗi ngày.' },
    { text: 'Cùng nhau giải quyết mọi vấn đề, không im lặng.' },
    { text: 'Tạo những bất ngờ nhỏ để hâm nóng tình cảm.' },
    { text: 'Luôn là chính mình và yêu cả những điều không hoàn hảo của đối phương.' },
];

const defaultDonts: { text: string }[] = [
    { text: 'Không đi ngủ khi còn giận dỗi.' },
    { text: 'Không so sánh người ấy với bất kỳ ai khác.' },
    { text: 'Không nhắc lại lỗi lầm trong quá khứ.' },
    { text: 'Không coi sự hy sinh của đối phương là điều hiển nhiên.' },
    { text: 'Không quên nói "Cảm ơn" và "Xin lỗi".' },
];

const GuidelineList: React.FC<{
  title: string;
  defaultItems: { text: string }[];
  customItems: GuidelineItem[];
  onAdd: (text: string) => void;
  onDelete: (id: string) => void;
  icon: React.ReactNode;
}> = ({ title, defaultItems, customItems, onAdd, onDelete, icon }) => {
  const [newItemText, setNewItemText] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItemText.trim()) {
      onAdd(newItemText.trim());
      setNewItemText('');
    }
  };
  
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-slate-700 flex items-center gap-2 mb-4">
        {icon} {title}
      </h3>
      <form onSubmit={handleAdd} className="flex gap-2">
        <input type="text" value={newItemText} onChange={(e) => setNewItemText(e.target.value)} placeholder="Thêm một quy tắc riêng..." className="flex-grow p-2 border-2 border-rose-100 rounded-lg focus:border-rose-300 focus:ring-0" />
        <button type="submit" className="py-2 px-4 bg-gradient-to-br from-rose-400 to-rose-500 text-white rounded-lg hover:from-rose-500 hover:to-rose-600 shadow-md transition-all"><PlusIcon className="w-5 h-5"/></button>
      </form>
      <ul className="mt-4 space-y-2">
        {defaultItems.map((item, index) => (
          <li key={`default-${index}`} className="flex justify-between items-center p-3 rounded-md bg-rose-50/50">
            <span className="text-slate-700 font-medium">{item.text}</span>
          </li>
        ))}
        {customItems.map(item => (
          <li key={item.id} className="flex justify-between items-center p-3 rounded-md hover:bg-rose-50/70">
            <span className="text-slate-700">{item.text}</span>
            <button onClick={() => onDelete(item.id)} className="text-slate-400 hover:text-red-500"><TrashIcon /></button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const GuidelinesSection: React.FC = () => {
  const [guidelines, setGuidelines] = useLocalStorage<Guidelines>('custom_guidelines', { dos: [], donts: [] });
  
  const handleAdd = (list: 'dos' | 'donts', text: string) => {
    setGuidelines(prev => ({
      ...prev,
      [list]: [...prev[list], { id: Date.now().toString(), text }]
    }));
  };

  const handleDelete = (list: 'dos' | 'donts', id: string) => {
     setGuidelines(prev => ({
      ...prev,
      [list]: prev[list].filter(item => item.id !== id)
    }));
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-700 mb-6 text-center">Quy Tắc Tình Yêu Của Tụi Mình</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <GuidelineList 
          title="Nên Làm" 
          defaultItems={defaultDos}
          customItems={guidelines.dos} 
          onAdd={(text) => handleAdd('dos', text)} 
          onDelete={(id) => handleDelete('dos', id)} 
          icon={<ThumbsUpIcon className="text-green-500" />} 
        />
        <GuidelineList 
          title="Không Nên Làm" 
          defaultItems={defaultDonts}
          customItems={guidelines.donts} 
          onAdd={(text) => handleAdd('donts', text)} 
          onDelete={(id) => handleDelete('donts', id)} 
          icon={<ThumbsDownIcon className="text-red-500" />} 
        />
      </div>
    </div>
  );
};