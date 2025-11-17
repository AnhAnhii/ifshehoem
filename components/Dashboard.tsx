import React from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Memory, QnA, Milestone, DashboardProps } from '../types';
import { MessageCircleQuestionIcon, LockKeyholeIcon, CalendarClockIcon } from './icons';

// A helper function to find the next upcoming milestone
const getUpcomingMilestone = (milestones: Milestone[]): Milestone | null => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize today's date
  
  const futureMilestones = milestones
    .filter(m => new Date(m.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return futureMilestones.length > 0 ? futureMilestones[0] : null;
};

// A helper function to get today's date string
const getTodayString = () => new Date().toISOString().split('T')[0];

export const Dashboard: React.FC<DashboardProps> = ({ setActiveTab }) => {
  const [memories] = useLocalStorage<Memory[]>('memories', []);
  const [qnaHistory] = useLocalStorage<QnA[]>('qna_history', []);
  const [milestones] = useLocalStorage<Milestone[]>('timeline_milestones', []);

  const latestMemory = memories.length > 0 ? memories[0] : null;
  const todayQnA = qnaHistory.find(q => q.date === getTodayString());
  const upcomingMilestone = getUpcomingMilestone(milestones);

  return (
    <div>
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-slate-700">Chào mừng trở lại!</h2>
        <p className="text-slate-500 mt-1">Đây là những gì ngọt ngào đang chờ hai bạn hôm nay.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* QnA Widget */}
        <div 
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between hover:shadow-xl transition-shadow cursor-pointer transform hover:-translate-y-1"
            onClick={() => setActiveTab('qna')}
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 flex items-center justify-center bg-rose-100 rounded-full">
                <MessageCircleQuestionIcon className="w-6 h-6 text-rose-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-700">Hỏi Đáp Diệu Kỳ</h3>
            </div>
            <p className="text-slate-600 italic">"{todayQnA?.question || 'Hôm nay chưa có câu hỏi...'}"</p>
          </div>
          <p className="text-sm font-semibold text-rose-500 mt-4 text-right">Trả lời ngay →</p>
        </div>

        {/* Latest Memory Widget */}
        <div 
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between hover:shadow-xl transition-shadow cursor-pointer transform hover:-translate-y-1"
            onClick={() => setActiveTab('memories')}
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 flex items-center justify-center bg-indigo-100 rounded-full">
                <LockKeyholeIcon className="w-6 h-6 text-indigo-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-700">Kỷ Niệm Gần Nhất</h3>
            </div>
            {latestMemory ? (
              <div className="p-2 bg-slate-100/50 rounded-lg">
                <img src={latestMemory.imageUrl} alt={latestMemory.caption} className="w-full h-24 object-cover rounded-md" />
                <p className="text-sm text-slate-600 mt-2 truncate font-pacifico">{latestMemory.caption}</p>
              </div>
            ) : (
              <p className="text-slate-500">Hãy tạo kỷ niệm đầu tiên nhé!</p>
            )}
          </div>
          <p className="text-sm font-semibold text-indigo-500 mt-4 text-right">Xem tất cả kỷ niệm →</p>
        </div>

        {/* Upcoming Milestone Widget */}
        <div 
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between hover:shadow-xl transition-shadow cursor-pointer md:col-span-2 lg:col-span-1 transform hover:-translate-y-1"
            onClick={() => setActiveTab('timeline')}
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 flex items-center justify-center bg-amber-100 rounded-full">
                <CalendarClockIcon className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-700">Cột Mốc Sắp Tới</h3>
            </div>
            {upcomingMilestone ? (
              <div>
                <p className="font-bold text-slate-800">{upcomingMilestone.title}</p>
                <p className="text-sm text-slate-500">{new Date(upcomingMilestone.date).toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            ) : (
              <p className="text-slate-500">Chưa có cột mốc nào sắp tới. Cùng nhau lên kế hoạch nhé!</p>
            )}
          </div>
          <p className="text-sm font-semibold text-amber-500 mt-4 text-right">Xem dòng thời gian →</p>
        </div>

      </div>
    </div>
  );
};