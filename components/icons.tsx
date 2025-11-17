import React from 'react';

// UI Icons
export const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
);

export const ListCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M10 3h10"/><path d="M10 9h10"/><path d="M10 15h10"/><path d="M10 21h10"/><path d="m3 4 2 2-2 2"/><path d="m3 10 2 2-2 2"/><path d="m3 16 2 2-2 2"/></svg>
);

export const LockKeyholeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/></svg>
);

export const TargetIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
);

export const CameraIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
);

export const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
);

export const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
);

export const ThumbsUpIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a2 2 0 0 1 1.79 1.11L15 5.88Z"/></svg>
);

export const ThumbsDownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a2 2 0 0 1-1.79-1.11L9 18.12Z"/></svg>
);

export const LightbulbIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 14c.2-1 .7-1.7 1.5-2.5C17.7 10.2 18 9 18 7.5c0-2.2-1.8-4-4-4-2.2 0-4 1.8-4 4 0 1.5.3 2.7 1.5 3.9.8.8 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
);

export const LoaderIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`animate-spin ${className}`}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
);

export const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 3-1.9 5.8-5.8 1.9 5.8 1.9L12 18l1.9-5.8 5.8-1.9-5.8-1.9L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
);

export const MessageCircleQuestionIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
);

export const CalendarClockIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><path d="M17.5 17.5 16 16.25V14"/><circle cx="16" cy="16" r="5.5"/></svg>
);

export const GiftIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>
);

export const AwardIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
);

export const DicesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="12" height="12" x="2" y="10" rx="2" ry="2"/><path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-5a2.24 2.24 0 0 0-3 0L10 6.08"/><path d="M7 15h.01"/><path d="M10 18h.01"/><path d="M15 5h.01"/><path d="M18 8h.01"/></svg>
);

export const FlameIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M10.5 5.5a5 5 0 1 0 5 5c0-2-1.5-3.5-3-5"/><path d="M12 12c-2 0-3-1-3-3s1.5-4.5 3-6.5c1.5 2 3 3.5 3 6.5s-1 3-3 3Z"/></svg>
);

// Flower Stages
const iconStyle = { width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 } as const;

export const FlowerStage0: React.FC = () => (
    <svg viewBox="0 0 100 100" style={iconStyle}>
        <path d="M25 90 H75 L70 70 H30 Z" fill="#D2B48C"/>
    </svg>
);

export const FlowerStage1: React.FC = () => (
    <svg viewBox="0 0 100 100" style={iconStyle}>
        <path d="M25 90 H75 L70 70 H30 Z" fill="#D2B48C"/>
        <rect x="48" y="60" width="4" height="10" fill="#228B22"/>
    </svg>
);

export const FlowerStage2: React.FC = () => (
    <svg viewBox="0 0 100 100" style={iconStyle}>
        <path d="M25 90 H75 L70 70 H30 Z" fill="#D2B48C"/>
        <rect x="48" y="50" width="4" height="20" fill="#228B22"/>
        <path d="M48 60 C40 60 40 55 48 55" stroke="#228B22" strokeWidth="3" fill="none" />
        <path d="M52 60 C60 60 60 55 52 55" stroke="#228B22" strokeWidth="3" fill="none" />
    </svg>
);

export const FlowerStage3: React.FC = () => (
    <svg viewBox="0 0 100 100" style={iconStyle}>
        <path d="M25 90 H75 L70 70 H30 Z" fill="#D2B48C"/>
        <rect x="48" y="40" width="4" height="30" fill="#228B22"/>
        <path d="M48 65 C38 65 38 55 48 55" stroke="#228B22" strokeWidth="3" fill="#3CB371" />
        <path d="M52 65 C62 65 62 55 52 55" stroke="#228B22" strokeWidth="3" fill="#3CB371" />
    </svg>
);

export const FlowerStage4: React.FC = () => (
    <svg viewBox="0 0 100 100" style={iconStyle}>
        <path d="M25 90 H75 L70 70 H30 Z" fill="#D2B48C"/>
        <rect x="48" y="30" width="4" height="40" fill="#228B22"/>
        <path d="M48 65 C38 65 38 55 48 55" stroke="#228B22" strokeWidth="3" fill="#3CB371" />
        <path d="M52 65 C62 65 62 55 52 55" stroke="#228B22" strokeWidth="3" fill="#3CB371" />
        <circle cx="50" cy="25" r="8" fill="#90EE90"/>
    </svg>
);

export const FlowerStage5: React.FC = () => (
    <svg viewBox="0 0 100 100" style={iconStyle}>
        <path d="M25 90 H75 L70 70 H30 Z" fill="#D2B48C"/>
        <rect x="48" y="30" width="4" height="40" fill="#228B22"/>
        <path d="M48 65 C38 65 38 55 48 55" stroke="#228B22" strokeWidth="3" fill="#3CB371" />
        <path d="M52 65 C62 65 62 55 52 55" stroke="#228B22" strokeWidth="3" fill="#3CB371" />
        <path d="M50 25 C40 10 60 10 50 25" fill="#F08080"/>
        <path d="M50 25 C40 40 60 40 50 25" fill="#F08080"/>
        <circle cx="50" cy="25" r="5" fill="#FFD700"/>
    </svg>
);

export const FlowerStage6: React.FC = () => (
    <svg viewBox="0 0 100 100" style={iconStyle}>
        <path d="M25 90 H75 L70 70 H30 Z" fill="#D2B48C"/>
        <rect x="48" y="30" width="4" height="40" fill="#228B22"/>
        <path d="M48 65 C38 65 38 55 48 55" stroke="#228B22" strokeWidth="3" fill="#3CB371" />
        <path d="M52 65 C62 65 62 55 52 55" stroke="#228B22" strokeWidth="3" fill="#3CB371" />
        <path d="M50,25 a15,15 0 0,1 15,15 a15,15 0 0,1 -15,15 a15,15 0 0,1 -15,-15 a15,15 0 0,1 15,-15" transform="rotate(0 50 25)" fill="#FF69B4"/>
        <path d="M50,25 a15,15 0 0,1 15,15 a15,15 0 0,1 -15,15 a15,15 0 0,1 -15,-15 a15,15 0 0,1 15,-15" transform="rotate(72 50 25)" fill="#FF69B4"/>
        <path d="M50,25 a15,15 0 0,1 15,15 a15,15 0 0,1 -15,15 a15,15 0 0,1 -15,-15 a15,15 0 0,1 15,-15" transform="rotate(144 50 25)" fill="#FF69B4"/>
        <path d="M50,25 a15,15 0 0,1 15,15 a15,15 0 0,1 -15,15 a15,15 0 0,1 -15,-15 a15,15 0 0,1 15,-15" transform="rotate(216 50 25)" fill="#FF69B4"/>
        <path d="M50,25 a15,15 0 0,1 15,15 a15,15 0 0,1 -15,15 a15,15 0 0,1 -15,-15 a15,15 0 0,1 15,-15" transform="rotate(288 50 25)" fill="#FF69B4"/>
        <circle cx="50" cy="25" r="8" fill="#FFD700"/>
    </svg>
);

export const HomeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
);