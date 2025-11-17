export interface Memory {
  id: string;
  date: string;
  imageUrl: string;
  caption: string;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface UserTodos {
  me: TodoItem[];
  partner: TodoItem[];
}

export interface GuidelineItem {
  id: string;
  text: string;
}

export interface Guidelines {
  dos: GuidelineItem[];
  donts: GuidelineItem[];
}

export interface Goal {
  id: string;
  text: string;
  completed: boolean;
}

export interface QnA {
  date: string; // YYYY-MM-DD
  question: string;
  answers: {
    me: string;
    partner: string;
  };
}

export interface Milestone {
  id: string;
  date: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export interface Wish {
  id: string;
  text: string;
  completed: boolean;
}

export interface First {
  id: string;
  date: string;
  title: string;
  story: string;
}

export interface SpinnerList {
  id: string;
  name: string;
  options: { id: string; text: string }[];
}

export interface Challenge {
  id: string;
  text: string;
  completed: boolean;
  dateCompleted?: string; // ISO string
}

export interface DashboardProps {
  setActiveTab: (tabId: string) => void;
}