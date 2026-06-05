import React, { createContext, useContext, useState, useEffect } from 'react';
import { BaseVaultItem, Collection, AppNotification, UserProfile, ChatMessage } from '../types';
import { 
  INITIAL_USER, 
  INITIAL_COLLECTIONS, 
  INITIAL_VAULT_ITEMS, 
  INITIAL_NOTIFICATIONS 
} from '../mockData';

interface RecallContextType {
  user: UserProfile;
  updateUser: (updates: Partial<UserProfile>) => void;
  vaultItems: BaseVaultItem[];
  setVaultItems: React.Dispatch<React.SetStateAction<BaseVaultItem[]>>;
  collections: Collection[];
  setCollections: React.Dispatch<React.SetStateAction<Collection[]>>;
  notifications: AppNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<AppNotification[]>>;
  chatHistory: ChatMessage[];
  setChatHistory: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  activeTab: 'Home' | 'Search' | 'AI Chat' | 'Library' | 'Profile';
  setActiveTab: (tab: 'Home' | 'Search' | 'AI Chat' | 'Library' | 'Profile') => void;
  selectedItem: BaseVaultItem | null;
  setSelectedItem: (item: BaseVaultItem | null) => void;
  
  // Pipeline State
  isProcessing: boolean;
  processingState: string;
  processingProgress: number;
  captureItemUrl: (urlOrText: string) => Promise<void>;
  
  // Actions
  addManualCollection: (name: string, description?: string, color?: string) => void;
  deleteVaultItem: (id: string) => void;
  toggleItemCompleted: (id: string) => void;
  updateItemProgress: (id: string, progress: number) => void;
  updateItemTags: (id: string, tags: string[]) => void;
  assignItemToCollection: (id: string, collectionId?: string) => void;
  clearAllData: () => void;
  unreadCount: number;
  markNotificationsAsRead: () => void;
}

const RecallContext = createContext<RecallContextType | undefined>(undefined);

export const RecallProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial settings
  const [user, setUser] = useState<UserProfile>(() => {
    const cached = localStorage.getItem('recall_user');
    return cached ? JSON.parse(cached) : INITIAL_USER;
  });

  const [vaultItems, setVaultItems] = useState<BaseVaultItem[]>(() => {
    const cached = localStorage.getItem('recall_items');
    return cached ? JSON.parse(cached) : INITIAL_VAULT_ITEMS;
  });

  const [collections, setCollections] = useState<Collection[]>(() => {
    const cached = localStorage.getItem('recall_collections');
    return cached ? JSON.parse(cached) : INITIAL_COLLECTIONS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const cached = localStorage.getItem('recall_notifications');
    return cached ? JSON.parse(cached) : INITIAL_NOTIFICATIONS;
  });

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(() => {
    const cached = localStorage.getItem('recall_chat');
    return cached ? JSON.parse(cached) : [
      {
        id: 'bot-welcome',
        role: 'model',
        content: "Hi! I am **Recall AI**, your cognitive companion.\n\nAsk me queries about any saved bookmarks, YouTube transcripts, websites, or notes in your vault. I will search the items and answer directly, citing the sources for you! 🧠✨",
        timestamp: Date.now()
      }
    ];
  });

  const [activeTab, setActiveTab] = useState<'Home' | 'Search' | 'AI Chat' | 'Library' | 'Profile'>('Home');
  const [selectedItem, setSelectedItem] = useState<BaseVaultItem | null>(null);

  // Processing pipeline
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingState, setProcessingState] = useState<string>('Queued');
  const [processingProgress, setProcessingProgress] = useState(0);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('recall_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('recall_items', JSON.stringify(vaultItems));
    // Re-verify count on collections
    setCollections(prev => prev.map(col => {
      const count = vaultItems.filter(item => item.collectionId === col.id).length;
      return { ...col, itemCount: count };
    }));
  }, [vaultItems]);

  useEffect(() => {
    localStorage.setItem('recall_collections', JSON.stringify(collections));
  }, [collections]);

  useEffect(() => {
    localStorage.setItem('recall_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('recall_chat', JSON.stringify(chatHistory));
  }, [chatHistory]);

  // Apply dark mode & color accent configurations directly to DOM
  useEffect(() => {
    const root = window.document.documentElement;
    // Theme toggle
    if (user.theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else if (user.theme === 'light') {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    } else {
      // System default
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (systemDark) {
        root.classList.add('dark');
        root.style.colorScheme = 'dark';
      } else {
        root.classList.remove('dark');
        root.style.colorScheme = 'light';
      }
    }

    // Dynamic Tailwind accent color properties
    root.setAttribute('data-theme-color', user.colorTheme);
  }, [user.theme, user.colorTheme]);

  const updateUser = (updates: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  const addManualCollection = (name: string, description?: string, color?: string) => {
    const newCol: Collection = {
      id: name.toLowerCase().replace(/\s+/g, '-'),
      name,
      description,
      color: color || '#7B61FF',
      itemCount: 0,
      createdAt: Date.now()
    };
    setCollections(prev => [...prev, newCol]);
  };

  const deleteVaultItem = (id: string) => {
    setVaultItems(prev => prev.filter(item => item.id !== id));
    if (selectedItem?.id === id) {
      setSelectedItem(null);
    }
  };

  const toggleItemCompleted = (id: string) => {
    setVaultItems(prev => prev.map(item => {
      if (item.id === id) {
        const nextCompleted = !item.completed;
        return { 
          ...item, 
          completed: nextCompleted, 
          progress: nextCompleted ? 100 : item.progress === 100 ? 0 : item.progress 
        };
      }
      return item;
    }));
    // Sync inside details modal
    if (selectedItem?.id === id) {
      setSelectedItem(prev => prev ? { ...prev, completed: !prev.completed, progress: !prev.completed ? 100 : (prev.progress === 100 ? 0 : prev.progress) } : null);
    }
  };

  const updateItemProgress = (id: string, progress: number) => {
    setVaultItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, progress, completed: progress === 100 };
      }
      return item;
    }));
    if (selectedItem?.id === id) {
      setSelectedItem(prev => prev ? { ...prev, progress, completed: progress === 100 } : null);
    }
  };

  const updateItemTags = (id: string, tags: string[]) => {
    setVaultItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, tags };
      }
      return item;
    }));
    if (selectedItem?.id === id) {
      setSelectedItem(prev => prev ? { ...prev, tags } : null);
    }
  };

  const assignItemToCollection = (id: string, collectionId?: string) => {
    setVaultItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, collectionId };
      }
      return item;
    }));
    if (selectedItem?.id === id) {
      setSelectedItem(prev => prev ? { ...prev, collectionId } : null);
    }
  };

  const clearAllData = () => {
    localStorage.clear();
    setUser(INITIAL_USER);
    setVaultItems(INITIAL_VAULT_ITEMS);
    setCollections(INITIAL_COLLECTIONS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setChatHistory([
      {
        id: 'bot-welcome',
        role: 'model',
        content: "Hi! I am **Recall AI**, your cognitive companion.\n\nAsk me queries about any saved bookmarks, YouTube transcripts, websites, or notes in your vault. I will search the items and answer directly, citing the sources for you! 🧠✨",
        timestamp: Date.now()
      }
    ]);
    setSelectedItem(null);
  };

  // Capture & Processing Pipeling Simulation backed by real server Gemini api
  const captureItemUrl = async (urlOrText: string) => {
    if (!urlOrText.trim()) return;

    setIsProcessing(true);
    setProcessingProgress(15);
    setProcessingState('Queued');

    try {
      // Step 1: Simulated Queue check
      await new Promise(r => setTimeout(r, 600));
      setProcessingProgress(35);
      setProcessingState('Processing');

      // Step 2: Determine if URL or Text
      const isUrl = urlOrText.trim().startsWith('http://') || urlOrText.trim().startsWith('https://');
      const payload = isUrl 
        ? { url: urlOrText.trim() } 
        : { text: urlOrText.trim() };

      setProcessingProgress(50);
      setProcessingState('Extracting');

      // Call the server-side proxy
      const response = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Server extraction pipeline failure.');
      }

      setProcessingProgress(75);
      setProcessingState('Summarizing');
      await new Promise(r => setTimeout(r, 500));

      const resJson = await response.json();
      if (!resJson.success) {
        throw new Error(resJson.error || 'AI Extraction returned failed state.');
      }

      const extracted = resJson.data;

      setProcessingProgress(90);
      setProcessingState('Completed');
      await new Promise(r => setTimeout(r, 400));

      const newItem: BaseVaultItem = {
        id: 'vault-' + Math.random().toString(36).substring(2, 11),
        userId: user.uid,
        title: extracted.title,
        url: extracted.url,
        type: extracted.sourceType === 'youtube' || extracted.sourceType === 'instagram' ? 'video' : 
              extracted.sourceType === 'website' ? 'website' : 'text',
        sourceType: extracted.sourceType,
        thumbnailUrl: isUrl && extracted.sourceType === 'youtube'
          ? `https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=640`
          : isUrl && extracted.sourceType === 'instagram'
          ? `https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=640`
          : isUrl
          ? `https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=640`
          : `https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=640`,
        status: 'Completed',
        createdAt: Date.now(),
        lastAccessed: Date.now(),
        progress: 0,
        completed: false,
        summary: extracted.summary,
        transcript: extracted.transcript,
        tags: extracted.tags,
        originalText: !isUrl ? urlOrText : undefined
      };

      setVaultItems(prev => [newItem, ...prev]);

      // Add a clean notification
      const newNotif: AppNotification = {
        id: 'notif-' + Math.random().toString(36).substring(2, 11),
        title: newItem.type === 'video' ? 'Video Processed' : 
               newItem.type === 'website' ? 'Website Saved' : 'Note Summarized',
        description: `Successfully finalized cognitive extraction for "${newItem.title}".`,
        type: newItem.type === 'video' ? 'Video Processed' : 
              newItem.type === 'website' ? 'Website Saved' : 'AI Summary Ready',
        timestamp: Date.now(),
        read: false
      };

      setNotifications(prev => [newNotif, ...prev]);
      
    } catch (err) {
      console.error(err);
      setProcessingState('Failed');
      
      const failNotif: AppNotification = {
        id: 'notif-' + Math.random().toString(36).substring(2, 11),
        title: 'Processing Failed',
        description: `Failed to completely process search entry: "${urlOrText.substring(0, 30)}..."`,
        type: 'Credit Warning',
        timestamp: Date.now(),
        read: false
      };
      setNotifications(prev => [failNotif, ...prev]);
    } finally {
      setIsProcessing(false);
      setProcessingProgress(0);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <RecallContext.Provider value={{
      user,
      updateUser,
      vaultItems,
      setVaultItems,
      collections,
      setCollections,
      notifications,
      setNotifications,
      chatHistory,
      setChatHistory,
      activeTab,
      setActiveTab,
      selectedItem,
      setSelectedItem,
      isProcessing,
      processingState,
      processingProgress,
      captureItemUrl,
      addManualCollection,
      deleteVaultItem,
      toggleItemCompleted,
      updateItemProgress,
      updateItemTags,
      assignItemToCollection,
      clearAllData,
      unreadCount,
      markNotificationsAsRead
    }}>
      {children}
    </RecallContext.Provider>
  );
};

export const useRecall = () => {
  const context = useContext(RecallContext);
  if (!context) throw new Error('useRecall must be used within a RecallProvider');
  return context;
};
