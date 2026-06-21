export interface PhaseItem {
  id: string;
  text: string;
  checked: boolean;
}

export interface Phase {
  id: number;
  title: string;
  subtitle: string;
  items: PhaseItem[];
  completed: boolean;
  deadline: string; // ISO date string or formatted date
}

export interface Resource {
  id: string;
  name: string;
  url: string;
}

export interface SubTopic {
  id: string;
  name: string;
  checked: boolean;
}

export interface Topic {
  id: string;
  name: string;
  resources: Resource[];
  subtopics: SubTopic[];
}

export interface LeetCodeProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topicTag: string;
  date: string; // YYYY-MM-DD
  link: string;
}

export interface TimeLog {
  id: string;
  weekEnding: string; // YYYY-MM-DD (typically Sunday)
  dsaHours: number;
  projectHours: number;
  freelanceHours: number;
}

export interface ResumeProject {
  id: string;
  name: string;
  checked: boolean;
  notes: string;
}

export interface ResumeChecklist {
  addLinksChecked: boolean;
  addLinksNotes: string;
  metricsChecked: boolean;
  metricsNotes: string;
  objectiveChecked: boolean;
  objectiveNotes: string;
  clientProjects: ResumeProject[];
}

export interface Application {
  id: string;
  company: string;
  category: string;
  status: 'Wishlist' | 'Applied' | 'OA' | 'Interview' | 'Offer' | 'Rejected';
  dateApplied: string; // YYYY-MM-DD or empty
  notes: string;
}

export interface DailyStudyLog {
  id: string;
  date: string; // YYYY-MM-DD
  focus: string; // What was studied
}

export interface AppState {
  planStartDate: string; // YYYY-MM-DD
  graduationDate: string; // YYYY-MM-DD
  dailyStreak: number;
  lastCheckInDate: string | null; // YYYY-MM-DD
  leetcodeTarget: number; // e.g. 400
  phases: Phase[];
  topics: Topic[];
  leetcodeProblems: LeetCodeProblem[];
  timeLogs: TimeLog[];
  resume: ResumeChecklist;
  applications: Application[];
  dailyStudyLogs: DailyStudyLog[];
}
