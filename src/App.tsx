import React, { useState } from 'react';
import { RecallProvider, useRecall } from './context/RecallContext';
import { getAccentClasses } from './utils/theme';
import { Onboarding } from './components/Onboarding';
import { CaptureBar } from './components/CaptureBar';
import { Analytics } from './components/Analytics';
import { ContinueLearning } from './components/ContinueLearning';
import { RecentlySaved } from './components/RecentlySaved';
import { DetailView } from './components/DetailView';
import { SearchTab } from './components/SearchTab';
import { AIChatTab } from './components/AIChatTab';
import { LibraryTab } from './components/LibraryTab';
import { 
  Sparkles, Bell, User, Settings, Moon, Sun, 
  RotateCcw, Shield, CheckCircle, Home, Search, 
  MessageSquare, Library, HelpCircle, Laptop, X, LogIn
} from 'lucide-react';

function AppContent() {
  const { 
    user, 
    updateUser, 
    activeTab, 
    setActiveTab, 
    selectedItem, 
    setSelectedItem, 
    notifications, 
    unreadCount, 
    markNotificationsAsRead, 
    clearAllData 
  } = useRecall();

  // Authentication Onboarding state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Popover Toggles
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAppearanceSettings, setShowAppearanceSettings] = useState(false);

  const accent = getAccentClasses(user.colorTheme);

  // Handle mock authentication sign in
  const handleSignIn = (name: string, email: string) => {
    setIsAuthenticated(true);
    updateUser({ name, email });
  };

  if (!isAuthenticated) {
    return <Onboarding onSignIn={handleSignIn} />;
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans text-zinc-800 dark:text-zinc-100 flex flex-col">
      
      {/* Outer Shell Wrapper (representing a gorgeous centered luxury mock layout, adaptive for all devices) */}
      <div className="w-full max-w-md mx-auto min-h-screen dark:bg-zinc-950 bg-white shadow-xl dark:shadow-none border border-zinc-200 dark:border-zinc-900/60 flex flex-col relative pb-20">
        
        {/* TOP STATUS NAVIGATION BAR */}
        <header className="px-5 py-4 shrink-0 flex items-center justify-between dark:bg-zinc-950 bg-white sticky top-0 z-30 border-b border-zinc-150/45 dark:border-zinc-900/40">
          <div className="flex items-center gap-3">
            {/* Avatar block with menu overlay trigger */}
            <button 
              onClick={() => {
                setShowAppearanceSettings(!showAppearanceSettings);
                setShowNotifications(false);
              }}
              className="relative rounded-full overflow-hidden w-9.5 h-9.5 border border-zinc-200 dark:border-zinc-800 cursor-pointer focus:outline-none"
            >
              <img 
                src={user.photoURL} 
                alt="Profile Avatar" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>

            <div className="text-left">
              <h2 className="text-sm font-bold dark:text-zinc-100 text-zinc-855 font-sans leading-none flex items-center gap-1">
                Hi, {user.name} <span className="animate-bounce">🖐️</span>
              </h2>
              <span className="text-[10px] text-zinc-400 font-semibold block mt-1 tracking-wide uppercase">
                {user.plan === 'pro' ? 'Recall Pro Member' : 'Free Sandbox Mode'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            
            {/* Quick Appearance modal key */}
            <button
              onClick={() => {
                setShowAppearanceSettings(!showAppearanceSettings);
                setShowNotifications(false);
              }}
              className={`p-2 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors cursor-pointer relative ${showAppearanceSettings ? 'dark:border-zinc-700' : ''}`}
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Notification Bell toggle button */}
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowAppearanceSettings(false);
                if (!showNotifications) markNotificationsAsRead();
              }}
              className={`p-2 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors cursor-pointer relative ${showNotifications ? 'dark:border-zinc-700' : ''}`}
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

          </div>
        </header>

        {/* NOTIFICATIONS POPOVER DRAWER */}
        {showNotifications && (
          <div className="absolute top-16 left-4 right-4 z-40 dark:bg-zinc-900 bg-white border border-zinc-100 dark:border-zinc-800 rounded-2xl shadow-xl p-4 space-y-3 animate-fade-in">
            <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
              <h3 className="text-xs font-bold dark:text-zinc-50 text-zinc-800 uppercase tracking-wide">Sync Notifications</h3>
              <button 
                onClick={() => setShowNotifications(false)}
                className="text-zinc-400 hover:text-zinc-650 cursor-pointer text-xs"
              >
                Clear
              </button>
            </div>
            
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  className={`p-3 rounded-xl border flex flex-col text-left gap-1 transition-colors ${
                    !notif.read 
                      ? 'dark:bg-purple-950/20 bg-purple-50/40 border-purple-500/10' 
                      : 'dark:bg-zinc-950/20 bg-zinc-50/20 border-zinc-100 dark:border-zinc-900'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`text-[9px] font-bold uppercase tracking-wider ${accent.text}`}>
                      {notif.type}
                    </span>
                    <span className="text-[9px] text-zinc-400">
                      {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-150 leading-snug">{notif.title}</h4>
                  <p className="text-[10px] text-zinc-400 leading-normal">{notif.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS / APPEARANCE POPOVER PANEL (EXQUISITE LAYOUT FROM THE ATTACHED SCREENSHOT MOCK!) */}
        {showAppearanceSettings && (
          <div className="absolute top-16 left-4 right-4 z-40 dark:bg-zinc-900 bg-white border border-zinc-100 dark:border-zinc-800 rounded-3xl shadow-2xl p-5 space-y-4 animate-fade-in font-sans">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold dark:text-zinc-550 text-zinc-800 uppercase tracking-widest">Workspace Appearance</h3>
              <button 
                onClick={() => setShowAppearanceSettings(false)}
                className="p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-805 text-zinc-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Dark & Light toggle buttons */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Contrast Theme Mode</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => updateUser({ theme: 'light' })}
                  className={`py-3.5 px-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                    user.theme === 'light'
                      ? 'border-zinc-950 dark:border-white bg-zinc-50 dark:bg-zinc-800'
                      : 'border-zinc-100 dark:border-zinc-800/80 hover:bg-zinc-50 dark:hover:bg-zinc-900/60'
                  }`}
                >
                  <Sun className="w-4 h-4 text-amber-500" />
                  <span>Light Mode</span>
                </button>
                <button
                  onClick={() => updateUser({ theme: 'dark' })}
                  className={`py-3.5 px-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                    user.theme === 'dark'
                      ? 'border-zinc-950 dark:border-white bg-zinc-50 dark:bg-zinc-800'
                      : 'border-zinc-100 dark:border-zinc-800/80 hover:bg-zinc-50 dark:hover:bg-zinc-900/60'
                  }`}
                >
                  <Moon className="w-4 h-4 text-sky-400" />
                  <span>Dark Mode</span>
                </button>
              </div>
            </div>

            {/* Accent Theme Colors Selector wrapper */}
            <div className="space-y-1.5 border-t border-zinc-150 dark:border-zinc-800/80 pt-3">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Theme Color Accent</span>
              <div className="flex justify-between items-center gap-2 pt-1">
                {([
                  { id: 'purple', color: '#7B61FF' },
                  { id: 'blue', color: '#00B4FF' },
                  { id: 'green', color: '#00D26A' },
                  { id: 'orange', color: '#FF9500' },
                  { id: 'pink', color: '#FF4F9A' }
                ] as const).map((col) => (
                  <button
                    key={col.id}
                    onClick={() => updateUser({ colorTheme: col.id })}
                    className={`w-7.5 h-7.5 rounded-full border transition-all cursor-pointer relative flex items-center justify-center`}
                    style={{ backgroundColor: col.color }}
                    title={col.id}
                  >
                    {user.colorTheme === col.id && (
                      <span className="h-2 w-2 rounded-full bg-white shadow" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Pro tier mock switcher */}
            <div className="space-y-1.5 border-t border-zinc-150 dark:border-zinc-800/80 pt-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-zinc-350 uppercase tracking-wider block">Unlock Pro Vault Limits</span>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Increases extraction capabilities and adds unlimited Gemini RAG memory space.</p>
                </div>
                <button
                  onClick={() => updateUser({ plan: user.plan === 'pro' ? 'free' : 'pro' })}
                  className={`px-3 py-1.5 rounded-xl font-bold text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                    user.plan === 'pro' 
                      ? 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20' 
                      : 'bg-zinc-100 dark:bg-zinc-805 text-zinc-405 border border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  {user.plan === 'pro' ? 'Active' : 'Upgrade'}
                </button>
              </div>
            </div>

            {/* Quick factory reset */}
            <div className="border-t border-zinc-150 dark:border-zinc-800/80 pt-3.5 flex items-center justify-between">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Reset Storage Data</span>
              <button
                onClick={() => {
                  if (confirm("Reset current digital memory archives back to original starting datasets?")) {
                    clearAllData();
                    setShowAppearanceSettings(false);
                    setIsAuthenticated(false);
                  }
                }}
                className="text-[10px] font-bold text-red-500 hover:bg-red-50 hover:dark:bg-red-950/20 px-3 py-1.5 rounded-xl border border-red-500/10 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Force Reset
              </button>
            </div>
          </div>
        )}

        {/* TAB BODY VIEWER ROUTING CONTAINER */}
        <main className="flex-1 px-5 py-3 overflow-y-auto space-y-6">
          
          {/* TAB 1: Dashboard Home */}
          {activeTab === 'Home' && (
            <div className="space-y-5">
              
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider dark:text-zinc-500 text-zinc-400">Memory Capsule</span>
                <h1 className="text-xl font-bold dark:text-zinc-50 text-zinc-900 tracking-tight font-display">What do you want to recall today?</h1>
              </div>

              {/* Smart Capture Bar */}
              <CaptureBar />

              {/* Metric Analytics Cards */}
              <Analytics 
                onSelectType={(type) => {
                  // Direct transition to specific filters list inside Library search
                  setActiveTab('Library');
                }} 
              />

              {/* Resume Incomplete Progress lists */}
              <ContinueLearning onSelectItem={setSelectedItem} />

              {/* Recent Scroll strip */}
              <RecentlySaved onSelectItem={setSelectedItem} />

              {/* Recall AI spark card */}
              <div className="relative overflow-hidden rounded-3xl border border-zinc-150 dark:border-zinc-800 bg-white dark:bg-zinc-900/30 p-5 mt-2 flex justify-between items-center group">
                <div className="space-y-1 z-10 max-w-[65%] text-left">
                  <div className="flex items-center gap-1">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <h3 className="text-xs font-bold dark:text-zinc-50 text-zinc-800 font-sans">Recall AI Active</h3>
                  </div>
                  <p className="text-[10px] text-zinc-450 dark:text-zinc-500 leading-relaxed font-sans">Run attribute queries over your saved summaries, links, and documents.</p>
                </div>
                
                <button
                  onClick={() => setActiveTab('AI Chat')}
                  className={`py-3 px-4.5 rounded-2xl font-bold text-xs text-white cursor-pointer shadow-md transform hover:scale-105 active:scale-95 transition-all leading-none ${accent.bg}`}
                >
                  Start Chat
                </button>
              </div>

            </div>
          )}

          {/* TAB 2: Global Search */}
          {activeTab === 'Search' && (
            <SearchTab onSelectItem={setSelectedItem} />
          )}

          {/* TAB 3: AI Chat */}
          {activeTab === 'AI Chat' && (
            <AIChatTab />
          )}

          {/* TAB 4: Library */}
          {activeTab === 'Library' && (
            <LibraryTab onSelectItem={setSelectedItem} />
          )}

          {/* TAB 5: Profile / Settings view */}
          {activeTab === 'Profile' && (
            <div className="space-y-5 text-left">
              <div>
                <h2 className="text-xl font-bold dark:text-zinc-50 text-zinc-900 font-display">Personal Profile</h2>
                <p className="text-xs dark:text-zinc-500 text-zinc-500 mt-0.5">Manage your digital brain specifications, plans, and workspace preferences.</p>
              </div>

              {/* Profile card details */}
              <div className="p-4 rounded-2xl border border-zinc-150 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-zinc-200">
                    <img src={user.photoURL} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold dark:text-zinc-150 text-zinc-805">Alexander Vance</h4>
                    <span className="text-[10px] text-zinc-400 mt-0.5 block">{user.email}</span>
                  </div>
                </div>
                <span className={`text-[9px] uppercase font-bold px-2.5 py-1 rounded-full ${accent.badgeBg}`}>
                  {user.plan === 'pro' ? 'Pro Member' : 'Free Sandbox'}
                </span>
              </div>

              {/* Pro upgrade module */}
              {user.plan === 'free' && (
                <div className="p-5 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-lg space-y-3 relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 translate-y-1/2 translate-x-1/2 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
                  
                  <div className="space-y-1 relative z-10">
                    <h4 className="text-sm font-bold font-display">Upgrade to Recall Pro</h4>
                    <p className="text-[10px] leading-relaxed text-zinc-200 max-w-[85%] text-justify">
                      Increase your pipeline capability check ranges, synchronize multiple collection channels, and enable infinite server-side RAG context calls.
                    </p>
                  </div>
                  <button
                    onClick={() => updateUser({ plan: 'pro' })}
                    className="w-full py-2.5 rounded-xl font-bold text-[10px] bg-white text-zinc-900 uppercase cursor-pointer hover:bg-zinc-50 active:scale-[0.98] transition-all text-center shrink-0 z-10 relative shadow-sm"
                  >
                    Activate Pro Plan ($8/mo)
                  </button>
                </div>
              )}

              {/* Informational specs list */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block pl-1">Engine Information</span>
                <div className="divide-y divide-zinc-100 dark:divide-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900/15 overflow-hidden">
                  <div className="flex justify-between items-center p-3.5 text-xs">
                    <span className="text-zinc-500 font-sans">Active AI Processor</span>
                    <span className="font-mono text-zinc-450 dark:text-zinc-350">Gemini 3.5 Flash</span>
                  </div>
                  <div className="flex justify-between items-center p-3.5 text-xs">
                    <span className="text-zinc-500 font-sans">Data Storage Type</span>
                    <span className="font-mono text-zinc-455 dark:text-zinc-355 text-emerald-500 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                      Client-Side Offline State
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3.5 text-xs">
                    <span className="text-zinc-500 font-sans">Security Standard</span>
                    <span className="font-mono text-zinc-455 dark:text-zinc-355 text-purple-400 flex items-center gap-1">
                      <Shield className="w-3.5 h-3.5 shrink-0" />
                      Server-Side Secrets Isolated
                    </span>
                  </div>
                </div>
              </div>

              {/* Developer logout action */}
              <button
                onClick={() => setIsAuthenticated(false)}
                className="w-full py-3.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-bold text-xs text-red-500 tracking-wider hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                Sign Out of Workspace
              </button>
            </div>
          )}

        </main>

        {/* BOTTOM TAB FLOATING NAVIGATION DOCK */}
        <nav className="absolute bottom-0 left-0 right-0 h-18 dark:bg-zinc-950/95 bg-white/95 backdrop-blur-md shrink-0 flex items-center justify-around px-2.5 border-t border-zinc-150/50 dark:border-zinc-900/60 z-30">
          {([
            { id: 'Home', icon: Home, label: 'Home' },
            { id: 'Search', icon: Search, label: 'Search' },
            { id: 'AI Chat', icon: MessageSquare, label: 'AI Chat' },
            { id: 'Library', icon: Library, label: 'Library' },
            { id: 'Profile', icon: User, label: 'Profile' }
          ] as const).map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  // Dismiss any existing popup panels
                  setShowNotifications(false);
                  setShowAppearanceSettings(false);
                }}
                className={`flex flex-col items-center justify-center p-1 cursor-pointer select-none transition-all ${
                  isSelected 
                    ? `${accent.text} scale-105 font-bold` 
                    : 'text-zinc-400 hover:text-zinc-550 dark:hover:text-zinc-300'
                }`}
              >
                <div className={`p-1.5 rounded-xl transition-all ${isSelected ? 'bg-zinc-100 dark:bg-zinc-905/30' : ''}`}>
                  <Icon className="w-5 h-5 shrink-0" />
                </div>
                <span className="text-[9px] mt-0.5 tracking-wider font-semibold font-sans">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* DETAIL POPUP PAGE OVERLAY DRAWERS */}
        {selectedItem && (
          <DetailView 
            item={selectedItem} 
            onClose={() => setSelectedItem(null)} 
          />
        )}

      </div>
    </div>
  );
}

export default function App() {
  return (
    <RecallProvider>
      <AppContent />
    </RecallProvider>
  );
}
