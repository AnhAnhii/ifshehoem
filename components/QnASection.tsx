import React, { useState, useEffect, useMemo } from 'react';
import { QnA } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

const questions = [
  "Điều gì ở đối phương khiến bạn mỉm cười hôm nay?",
  "Kỷ niệm vui nhất mà hai bạn đã có cùng nhau là gì?",
  "Nếu có thể quay ngược thời gian, bạn muốn cùng người ấy trải qua lại khoảnh khắc nào?",
  "Bài hát nào khiến bạn ngay lập tức nghĩ đến người ấy?",
  "Bạn yêu nhất điểm gì ở nụ cười của đối phương?",
  "Một thói quen nhỏ của người ấy mà bạn cực kỳ yêu thích là gì?",
  "Nếu được dùng 3 từ để miêu tả tình yêu của hai bạn, đó sẽ là gì?",
  "Lần đầu tiên gặp, bạn có ấn tượng gì đặc biệt về người ấy?",
  "Món ăn nào bạn muốn được cùng người ấy thưởng thức ngay bây giờ?",
  "Nếu có một ngày hoàn toàn tự do, hai bạn sẽ làm gì cùng nhau?",
  "Bạn học được điều gì quan trọng nhất từ mối quan hệ này?",
  "Trong mắt bạn, người ấy giống loài hoa nào nhất?",
  "Điều điên rồ nhất bạn muốn làm cùng người ấy là gì?",
  "Khoảnh khắc nào bạn cảm thấy được yêu thương và an toàn nhất bên cạnh họ?",
  "Hãy kể về một giấc mơ đẹp mà có người ấy xuất hiện.",
];

const getDayOfYear = (date: Date) => {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = (date.getTime() - start.getTime()) + ((start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000);
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
};

export const QnASection: React.FC = () => {
  const [history, setHistory] = useLocalStorage<QnA[]>('qna_history', []);
  const [myAnswer, setMyAnswer] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  const todayString = useMemo(() => new Date().toISOString().split('T')[0], []);
  
  const questionForToday = useMemo(() => {
    const dayIndex = getDayOfYear(new Date());
    return questions[dayIndex % questions.length];
  }, []);

  const todayEntry = history.find(entry => entry.date === todayString);

  useEffect(() => {
    const currentEntry = history.find(entry => entry.date === todayString);
    if (!currentEntry) {
      setHistory(prev => [...prev.filter(e => e.date !== todayString), { date: todayString, question: questionForToday, answers: { me: '', partner: '' } }]);
    } else {
      setMyAnswer(currentEntry.answers.me);
    }
  }, [todayString, questionForToday, setHistory]);

  const handleMyAnswerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!myAnswer.trim()) return;
    setHistory(prev => prev.map(entry => 
      entry.date === todayString ? { ...entry, answers: { ...entry.answers, me: myAnswer } } : entry
    ));
  };
  
  const partnerAnswer = todayEntry?.answers.partner;
  const myAnswerSubmitted = !!todayEntry?.answers.me;

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-700">Hỏi Đáp Diệu Kỳ</h2>
        <p className="font-pacifico text-rose-500 mt-1 text-2xl">"{questionForToday}"</p>
      </div>
      
      <div className="max-w-4xl mx-auto bg-white/60 rounded-xl shadow-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* My Answer Page */}
          <div className="bg-[#FFF9F2] p-6 rounded-lg border-2 border-amber-200 shadow-inner">
            <h4 className="font-pacifico text-2xl text-rose-600 text-center mb-4">Trang của bạn</h4>
            {myAnswerSubmitted ? (
              <p className="whitespace-pre-wrap font-serif text-slate-800 leading-relaxed min-h-[150px]">{myAnswer}</p>
            ) : (
              <form onSubmit={handleMyAnswerSubmit}>
                <textarea
                  value={myAnswer}
                  onChange={(e) => setMyAnswer(e.target.value)}
                  placeholder="Viết câu trả lời của bạn..."
                  className="w-full p-3 bg-transparent border-2 border-rose-100 rounded-lg h-36 focus:border-rose-300 focus:ring-0 font-serif"
                  required
                />
                <button type="submit" className="w-full mt-2 py-2 px-4 bg-gradient-to-br from-rose-400 to-rose-500 text-white rounded-lg font-semibold hover:from-rose-500 hover:to-rose-600 transition-all shadow-md">Gửi</button>
              </form>
            )}
          </div>
          
          {/* Partner's Answer Page */}
          <div className="bg-[#F2F7FF] p-6 rounded-lg border-2 border-indigo-200 shadow-inner">
            <h4 className="font-pacifico text-2xl text-indigo-600 text-center mb-4">Trang của nửa kia</h4>
            {myAnswerSubmitted ? (
              partnerAnswer ? (
                <p className="whitespace-pre-wrap font-serif text-slate-800 leading-relaxed min-h-[150px]">{partnerAnswer}</p>
              ) : (
                <div className="min-h-[150px] flex items-center justify-center text-slate-500 italic">
                  Đang chờ câu trả lời...
                </div>
              )
            ) : (
              <div className="min-h-[150px] flex items-center justify-center text-slate-500 italic text-center">
                Hãy trả lời trước để xem trang của nửa kia nhé!
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto mt-8">
        <button onClick={() => setShowHistory(!showHistory)} className="w-full text-center py-3 px-4 bg-white rounded-lg shadow-md hover:bg-rose-50 font-semibold text-slate-600 transition-colors">
          {showHistory ? 'Ẩn Lịch Sử' : 'Xem Lịch Sử Hỏi Đáp'}
        </button>
        {showHistory && (
          <div className="mt-4 space-y-4">
            {history.slice().reverse().map(item => (
              (item.answers.me || item.answers.partner) && item.date !== todayString ? (
                <div key={item.date} className="bg-white rounded-lg shadow p-4 transition-all hover:shadow-lg">
                  <p className="text-sm font-semibold text-rose-500">{new Date(item.date).toLocaleDateString('vi-VN')}</p>
                  <p className="font-medium mt-1">{item.question}</p>
                  <div className="mt-2 border-t pt-2 space-y-2 text-sm text-slate-700">
                    {item.answers.me && <p><span className="font-bold text-rose-600">Bạn:</span> {item.answers.me}</p>}
                    {item.answers.partner && <p><span className="font-bold text-indigo-600">Nửa kia:</span> {item.answers.partner}</p>}
                  </div>
                </div>
              ) : null
            ))}
          </div>
        )}
      </div>
    </div>
  );
};