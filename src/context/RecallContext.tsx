import React, { createContext, useContext, useState, useEffect } from 'react';
import { BaseVaultItem, Collection, AppNotification, UserProfile, ChatMessage } from '../types';
import { 
  INITIAL_USER, 
  INITIAL_COLLECTIONS, 
  INITIAL_VAULT_ITEMS, 
  INITIAL_NOTIFICATIONS 
} from '../mockData';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged,
  signInAnonymously
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  onSnapshot, 
  writeBatch,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';

interface RecallContextType {
  user: UserProfile | null;
  authLoading: boolean;
  loginWithGoogle: () => Promise<void>;
  loginAnonymouslyWithEmail: (name: string, email: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (updates: Partial<UserProfile>) => Promise<void>;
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
  captureItemUrl: (urlOrText: string, customTags?: string[]) => Promise<void>;
  
  // Actions
  addManualCollection: (name: string, description?: string, color?: string) => Promise<void>;
  deleteVaultItem: (id: string) => Promise<void>;
  toggleItemCompleted: (id: string) => Promise<void>;
  updateItemProgress: (id: string, progress: number) => Promise<void>;
  updateItemTags: (id: string, tags: string[]) => Promise<void>;
  assignItemToCollection: (id: string, collectionId?: string) => Promise<void>;
  toggleItemReadLater: (id: string) => Promise<void>;
  clearAllData: () => void;
  unreadCount: number;
  markNotificationsAsRead: () => Promise<void>;
}

const RecallContext = createContext<RecallContextType | undefined>(undefined);

export const RecallProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [vaultItems, setVaultItems] = useState<BaseVaultItem[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: 'bot-welcome',
      role: 'model',
      content: "Hi! I am **Recall AI**, your cognitive companion.\n\nAsk me queries about any saved bookmarks, YouTube transcripts, websites, or notes in your vault. I will search the items and answer directly, citing the sources for you! 🧠✨",
      timestamp: Date.now()
    }
  ]);

  const [activeTab, setActiveTab] = useState<'Home' | 'Search' | 'AI Chat' | 'Library' | 'Profile'>('Home');
  const [selectedItem, setSelectedItem] = useState<BaseVaultItem | null>(null);

  // Processing pipeline
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingState, setProcessingState] = useState<string>('Queued');
  const [processingProgress, setProcessingProgress] = useState(0);

  // Sync state to DOM for styling based on user profile settings
  useEffect(() => {
    if (!user) return;
    const root = window.document.documentElement;
    // Theme toggle - Always in light mode
    root.classList.remove('dark');
    root.style.colorScheme = 'light';

    // Dynamic Tailwind accent color properties
    root.setAttribute('data-theme-color', user.colorTheme);
  }, [user?.colorTheme]);

  // Auth state listener and database subscription pipeline
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setAuthLoading(true);
        const uid = firebaseUser.uid;
        const userDocRef = doc(db, 'users', uid);

        try {
          const userSnap = await getDoc(userDocRef);
          let currentProfile: UserProfile;

          if (userSnap.exists()) {
            currentProfile = userSnap.data() as UserProfile;
          } else {
            currentProfile = {
              uid,
              name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Explorer',
              email: firebaseUser.email || '',
              photoURL: firebaseUser.photoURL || `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150`,
              createdAt: Date.now(),
              plan: 'free',
              theme: 'light',
              colorTheme: 'purple'
            };
            await setDoc(userDocRef, currentProfile);
          }

          setUser(currentProfile);

          // Subscriptions
          // 1. vaultItems
          const vaultSub = onSnapshot(collection(db, 'users', uid, 'vaultItems'), async (snap) => {
            if (snap.empty) {
              if (INITIAL_VAULT_ITEMS.length > 0) {
                const batch = writeBatch(db);
                INITIAL_VAULT_ITEMS.forEach((item) => {
                  const itemRef = doc(db, 'users', uid, 'vaultItems', item.id);
                  batch.set(itemRef, { ...item, userId: uid });
                });
                await batch.commit();
              } else {
                setVaultItems([]);
              }
            } else {
              const items: BaseVaultItem[] = [];
              snap.forEach((d) => {
                const data = d.data() as BaseVaultItem;
                if (!data.id.startsWith('learn-') && !data.id.startsWith('saved-')) {
                  items.push(data);
                } else {
                  // Asynchronously delete existing mock document from firestore
                  deleteDoc(doc(db, 'users', uid, 'vaultItems', data.id)).catch(() => {});
                }
              });
              items.sort((a, b) => b.createdAt - a.createdAt);
              setVaultItems(items);
            }
          });

          // 2. collections
          const collectionsSub = onSnapshot(collection(db, 'users', uid, 'collections'), async (snap) => {
            if (snap.empty) {
              if (INITIAL_COLLECTIONS.length > 0) {
                const batch = writeBatch(db);
                INITIAL_COLLECTIONS.forEach((col) => {
                  const colRef = doc(db, 'users', uid, 'collections', col.id);
                  batch.set(colRef, col);
                });
                await batch.commit();
              } else {
                setCollections([]);
              }
            } else {
              const cols: Collection[] = [];
              snap.forEach((d) => {
                const data = d.data() as Collection;
                if (!data.id.startsWith('col-')) {
                  cols.push(data);
                } else {
                  // Asynchronously delete existing mock collection from firestore
                  deleteDoc(doc(db, 'users', uid, 'collections', data.id)).catch(() => {});
                }
              });
              cols.sort((a, b) => b.createdAt - a.createdAt);
              setCollections(cols);
            }
          });

          // 3. notifications
          const notificationsSub = onSnapshot(collection(db, 'users', uid, 'notifications'), async (snap) => {
            if (snap.empty) {
              if (INITIAL_NOTIFICATIONS.length > 0) {
                const batch = writeBatch(db);
                INITIAL_NOTIFICATIONS.forEach((notif) => {
                  const notifRef = doc(db, 'users', uid, 'notifications', notif.id);
                  batch.set(notifRef, notif);
                });
                await batch.commit();
              } else {
                setNotifications([]);
              }
            } else {
              const notifs: AppNotification[] = [];
              snap.forEach((d) => {
                const data = d.data() as AppNotification;
                if (!data.id.startsWith('not-')) {
                  notifs.push(data);
                } else {
                  // Asynchronously delete existing mock notification from firestore
                  deleteDoc(doc(db, 'users', uid, 'notifications', data.id)).catch(() => {});
                }
              });
              notifs.sort((a, b) => b.timestamp - a.timestamp);
              setNotifications(notifs);
            }
          });

          // 4. chatHistory
          const chatSub = onSnapshot(collection(db, 'users', uid, 'chatHistory'), (snap) => {
            if (!snap.empty) {
              const chats: ChatMessage[] = [];
              snap.forEach((d) => {
                chats.push(d.data() as ChatMessage);
              });
              chats.sort((a, b) => a.timestamp - b.timestamp);
              setChatHistory(chats);
            } else {
              setChatHistory([
                {
                  id: 'bot-welcome',
                  role: 'model',
                  content: "Hi! I am **Recall AI**, your cognitive companion.\n\nAsk me queries about any saved bookmarks, YouTube transcripts, websites, or notes in your vault. I will search the items and answer directly, citing the sources for you! 🧠✨",
                  timestamp: Date.now()
                }
              ]);
            }
          });

          setAuthLoading(false);

          return () => {
            vaultSub();
            collectionsSub();
            notificationsSub();
            chatSub();
          };

        } catch (err) {
          console.error("Firebase data load failure:", err);
          setAuthLoading(false);
        }
      } else {
        setUser(null);
        setVaultItems([]);
        setCollections([]);
        setNotifications([]);
        setChatHistory([]);
        setAuthLoading(false);
      }
    });

    return () => unsubAuth();
  }, []);

  const loginWithGoogle = async () => {
    setAuthLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error("Google login failed:", err);
      setAuthLoading(false);
      throw err;
    }
  };

  const loginAnonymouslyWithEmail = async (name: string, email: string) => {
    setAuthLoading(true);
    try {
      const res = await signInAnonymously(auth);
      if (res.user) {
        // Assign credentials in Firestore so profile details map properly
        const profileRef = doc(db, 'users', res.user.uid);
        const profile: UserProfile = {
          uid: res.user.uid,
          name: name.trim() || email.split('@')[0],
          email: email.trim(),
          photoURL: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150`,
          createdAt: Date.now(),
          plan: 'free',
          theme: 'light',
          colorTheme: 'purple'
        };
        await setDoc(profileRef, profile);
        setUser(profile);
      }
    } catch (err) {
      console.error("Mock anonymous login with email failed:", err);
      setAuthLoading(false);
      throw err;
    }
  };

  const logout = async () => {
    setAuthLoading(true);
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Sign out error:", err);
      setAuthLoading(false);
    }
  };

  const updateUser = async (updates: Partial<UserProfile>) => {
    if (!user) return;
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, updates);
      setUser(prev => prev ? { ...prev, ...updates } : null);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  const addManualCollection = async (name: string, description?: string, color?: string) => {
    if (!user) return;
    const colId = name.toLowerCase().replace(/\s+/g, '-');
    const newCol: Collection = {
      id: colId,
      name,
      description,
      color: color || '#7B61FF',
      itemCount: 0,
      createdAt: Date.now()
    };
    try {
      await setDoc(doc(db, 'users', user.uid, 'collections', colId), newCol);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `users/${user.uid}/collections/${colId}`);
    }
  };

  const deleteVaultItem = async (id: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'vaultItems', id));
      if (selectedItem?.id === id) {
        setSelectedItem(null);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `users/${user.uid}/vaultItems/${id}`);
    }
  };

  const toggleItemCompleted = async (id: string) => {
    if (!user) return;
    const item = vaultItems.find(i => i.id === id);
    if (!item) return;
    const nextCompleted = !item.completed;
    const nextProgress = nextCompleted ? 100 : item.progress === 100 ? 0 : item.progress;

    try {
      await updateDoc(doc(db, 'users', user.uid, 'vaultItems', id), {
        completed: nextCompleted,
        progress: nextProgress
      });
      if (selectedItem?.id === id) {
        setSelectedItem(prev => prev ? { ...prev, completed: nextCompleted, progress: nextProgress } : null);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}/vaultItems/${id}`);
    }
  };

  const updateItemProgress = async (id: string, progress: number) => {
    if (!user) return;
    const nextCompleted = progress === 100;
    try {
      await updateDoc(doc(db, 'users', user.uid, 'vaultItems', id), {
        progress,
        completed: nextCompleted
      });
      if (selectedItem?.id === id) {
        setSelectedItem(prev => prev ? { ...prev, progress, completed: nextCompleted } : null);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}/vaultItems/${id}`);
    }
  };

  const updateItemTags = async (id: string, tags: string[]) => {
    if (!user) return;
    try {
      await updateDoc(doc(db, 'users', user.uid, 'vaultItems', id), { tags });
      if (selectedItem?.id === id) {
        setSelectedItem(prev => prev ? { ...prev, tags } : null);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}/vaultItems/${id}`);
    }
  };

  const assignItemToCollection = async (id: string, collectionId?: string) => {
    if (!user) return;
    try {
      await updateDoc(doc(db, 'users', user.uid, 'vaultItems', id), { collectionId: collectionId || '' });
      if (selectedItem?.id === id) {
        setSelectedItem(prev => prev ? { ...prev, collectionId: collectionId || undefined } : null);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}/vaultItems/${id}`);
    }
  };

  const toggleItemReadLater = async (id: string) => {
    if (!user) return;
    const item = vaultItems.find(i => i.id === id);
    if (!item) return;
    const nextReadLater = !item.readLater;
    try {
      await updateDoc(doc(db, 'users', user.uid, 'vaultItems', id), {
        readLater: nextReadLater
      });
      if (selectedItem?.id === id) {
        setSelectedItem(prev => prev ? { ...prev, readLater: nextReadLater } : null);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}/vaultItems/${id}`);
    }
  };

  const clearAllData = async () => {
    await logout();
  };

  const captureItemUrl = async (urlOrText: string, customTags?: string[]) => {
    if (!urlOrText.trim() || !user) return;

    setIsProcessing(true);
    setProcessingProgress(15);
    setProcessingState('Queued');

    try {
      await new Promise(r => setTimeout(r, 500));
      setProcessingProgress(30);
      setProcessingState('Processing');

      const isUrl = urlOrText.trim().startsWith('http://') || urlOrText.trim().startsWith('https://');
      const payload = isUrl 
        ? { url: urlOrText.trim() } 
        : { text: urlOrText.trim() };

      await new Promise(r => setTimeout(r, 400));
      setProcessingProgress(50);
      setProcessingState('Extracting');

      const response = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Server extraction pipeline failure.');
      }

      setProcessingProgress(70);
      setProcessingState('Summarizing');
      await new Promise(r => setTimeout(r, 600));

      const resJson = await response.json();
      if (!resJson.success) {
        throw new Error(resJson.error || 'AI Extraction returned failed state.');
      }

      const extracted = resJson.data;

      setProcessingProgress(85);
      setProcessingState('Saving');
      await new Promise(r => setTimeout(r, 400));

      const itemId = 'vault-' + Math.random().toString(36).substring(2, 11);
      const newItem: BaseVaultItem = {
        id: itemId,
        userId: user.uid,
        title: extracted.title,
        url: extracted.url || '',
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
        summary: extracted.summary || '',
        transcript: extracted.transcript || '',
        tags: Array.from(new Set([...(extracted.tags || []), ...(customTags || [])])),
        originalText: !isUrl ? urlOrText : undefined
      };

      await setDoc(doc(db, 'users', user.uid, 'vaultItems', itemId), newItem);

      setProcessingProgress(100);
      setProcessingState('Completed');
      await new Promise(r => setTimeout(r, 400));

      // Add notification
      const notifId = 'notif-' + Math.random().toString(36).substring(2, 11);
      const newNotif: AppNotification = {
        id: notifId,
        title: newItem.type === 'video' ? 'Video Processed' : 
               newItem.type === 'website' ? 'Website Saved' : 'Note Summarized',
        description: `Successfully finalized cognitive extraction for "${newItem.title}".`,
        type: newItem.type === 'video' ? 'Video Processed' : 
               newItem.type === 'website' ? 'Website Saved' : 'AI Summary Ready',
        timestamp: Date.now(),
        read: false
      };

      await setDoc(doc(db, 'users', user.uid, 'notifications', notifId), newNotif);
      
    } catch (err) {
      console.error(err);
      setProcessingState('Failed');
      
      const notifId = 'notif-' + Math.random().toString(36).substring(2, 11);
      const failNotif: AppNotification = {
        id: notifId,
        title: 'Processing Failed',
        description: `Failed to completely process search entry: "${urlOrText.substring(0, 30)}..."`,
        type: 'Credit Warning',
        timestamp: Date.now(),
        read: false
      };
      await setDoc(doc(db, 'users', user.uid, 'notifications', notifId), failNotif);
    } finally {
      setIsProcessing(false);
      setProcessingProgress(0);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const markNotificationsAsRead = async () => {
    if (!user) return;
    const batch = writeBatch(db);
    notifications.forEach((notif) => {
      if (!notif.read) {
        const notifRef = doc(db, 'users', user.uid, 'notifications', notif.id);
        batch.update(notifRef, { read: true });
      }
    });
    try {
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}/notifications`);
    }
  };

  return (
    <RecallContext.Provider value={{
      user,
      authLoading,
      loginWithGoogle,
      loginAnonymouslyWithEmail,
      logout,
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
      toggleItemReadLater,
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
