import React, { useState } from 'react';
import { Navbar, NavItem } from './components/Navbar';
import { MemoriesSection } from './components/MemoriesSection';
import { TodoSection } from './components/TodoSection';
import { GuidelinesSection } from './components/GuidelinesSection';
import { GoalsSection } from './components/GoalsSection';
import { QnASection } from './components/QnASection';
import { TimelineSection } from './components/TimelineSection';
import { WishJarSection } from './components/WishJarSection';
import { FirstsSection } from './components/FirstsSection';
import { SpinnerSection } from './components/SpinnerSection';
import { ChallengesSection } from './components/ChallengesSection';
import { Dashboard } from './components/Dashboard';
import { HeartIcon, ListCheckIcon, LockKeyholeIcon, TargetIcon, SparklesIcon, MessageCircleQuestionIcon, CalendarClockIcon, GiftIcon, AwardIcon, DicesIcon, FlameIcon, HomeIcon } from './components/icons';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');

  const navItems: NavItem[] = [
    { id: 'home', label: 'Trang Chủ', icon: <HomeIcon /> },
    { id: 'memories', label: 'Kỷ Niệm', icon: <LockKeyholeIcon /> },
    { id: 'todos', label: 'Việc Cần Làm', icon: <ListCheckIcon /> },
    { id: 'challenges', label: 'Thử Thách', icon: <FlameIcon /> },
    { id: 'qna', label: 'Hỏi Đáp', icon: <MessageCircleQuestionIcon /> },
    { id: 'timeline', label: 'Dòng Thời Gian', icon: <CalendarClockIcon /> },
    { id: 'wishjar', label: 'Lọ Điều Ước', icon: <GiftIcon /> },
    { id: 'firsts', label: 'Lần Đầu Tiên', icon: <AwardIcon /> },
    { id: 'spinner', label: 'Vòng Quay', icon: <DicesIcon /> },
    { id: 'guidelines', label: 'Quy Tắc Chung', icon: <HeartIcon /> },
    { id: 'goals', label: 'Mục Tiêu Chung', icon: <TargetIcon /> },
  ];
  
  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Dashboard setActiveTab={setActiveTab} />;
      case 'memories': return <MemoriesSection />;
      case 'todos': return <TodoSection />;
      case 'guidelines': return <GuidelinesSection />;
      case 'goals': return <GoalsSection />;
      case 'qna': return <QnASection />;
      case 'timeline': return <TimelineSection />;
      case 'wishjar': return <WishJarSection />;
      case 'firsts': return <FirstsSection />;
      case 'spinner': return <SpinnerSection />;
      case 'challenges': return <ChallengesSection />;
      default: return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-amber-50 text-slate-800">
      <header className="sticky top-0 z-10 bg-amber-50/80 backdrop-blur-lg border-b border-amber-200/50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-pacifico text-rose-500 flex items-center gap-2">
            <SparklesIcon />
            Góc Nhỏ Tình Yêu
          </h1>
        </div>
      </header>
      
      <main className="container mx-auto p-4 md:p-6 pb-28">
        {renderContent()}
      </main>

      <Navbar items={navItems} activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;