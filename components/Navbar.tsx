import React from 'react';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface NavbarProps {
  items: NavItem[];
  activeTab: string;
  setActiveTab: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ items, activeTab, setActiveTab }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/70 backdrop-blur-lg border-t border-slate-200/50">
      <div className="container mx-auto px-2 py-2">
        <div className="flex justify-start items-center overflow-x-auto whitespace-nowrap scrollbar-hide space-x-2">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex-shrink-0 flex flex-col items-center justify-center w-20 h-16 rounded-xl transition-all duration-300 ${
                activeTab === item.id 
                  ? 'bg-rose-100 text-rose-600 scale-105 font-bold' 
                  : 'text-slate-500 hover:bg-rose-50'
              }`}
            >
              <div className="w-7 h-7 mb-1">
                {item.icon}
              </div>
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};