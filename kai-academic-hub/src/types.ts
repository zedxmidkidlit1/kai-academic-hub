export interface FocusTask {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
  category: "Writing" | "Science" | "Math" | "Art" | "General";
}

export interface ScheduleItem {
  id: string;
  time: string;
  ampm: "AM" | "PM";
  title: string;
  location: string;
  active: boolean;
}

export interface GeneratedPortrait {
  id: string;
  title: string;
  prompt: string;
  description: string;
  style: string;
  colors: string[];
  image: string;
  timestamp: string;
}

export interface BriefingState {
  text: string;
  suggestion?: string;
  loading: boolean;
}
