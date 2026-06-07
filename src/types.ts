export type ProcessState = 'Queued' | 'Processing' | 'Extracting' | 'Summarizing' | 'Completed' | 'Failed';

export interface BaseVaultItem {
  id: string;
  userId: string;
  title: string;
  url?: string;
  type: 'video' | 'website' | 'text';
  thumbnailUrl?: string;
  sourceType: 'youtube' | 'instagram' | 'website' | 'text';
  status: ProcessState;
  createdAt: number;
  lastAccessed: number;
  progress: number; // For continue learning (0 to 100)
  completed: boolean;
  readLater?: boolean;
  summary?: string;
  transcript?: string;
  bodyContent?: string;
  originalText?: string; // If text type
  tags: string[];
  collectionId?: string;
}

export interface Collection {
  id: string;
  name: string;
  description?: string;
  color: string;
  itemCount: number;
  createdAt: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
  citations?: Array<{ title: string; url?: string; type: string }>;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  photoURL: string;
  createdAt: number;
  plan: 'free' | 'pro';
  theme: 'dark' | 'light' | 'system';
  colorTheme: 'purple' | 'blue' | 'green' | 'orange' | 'pink';
  captureGoal?: number;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  type: 'Extraction Completed' | 'Website Saved' | 'Video Processed' | 'AI Summary Ready' | 'Credit Warning';
  timestamp: number;
  read: boolean;
}

export interface ThemeColors {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  gradient: string;
}
