import React, { useState } from 'react';
import { RecallProvider, useRecall } from './context/RecallContext';
import { getAccentClasses } from './utils/theme';
import { Onboarding } from './components/Onboarding';
import { CaptureBar } from './components/CaptureBar';
import { Analytics } from './components/Analytics';
import { ContinueLearning } from './components/ContinueLearning';
import { RecentlySaved } from './components/RecentlySaved';
import { MemoryIllustration } from './components/MemoryIllustration';
import { DetailView } from './components/DetailView';
import { SearchTab } from './components/SearchTab';
import { AIChatTab } from './components/AIChatTab';
import { LibraryTab } from './components/LibraryTab';
import { ReadLater } from './components/ReadLater';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Bell, User, Settings, Moon, Sun, 
  RotateCcw, Shield, CheckCircle, Home, Search, 
  MessageSquare, Library, HelpCircle, Laptop, X, LogIn, Download,
  Check, Trash2, Sliders, Cpu, Database, LogOut, Menu
} from 'lucide-react';

function AppContent() {
  const { 
    user, 
    authLoading,
    logout,
    updateUser, 
    activeTab, 
    setActiveTab, 
    selectedItem, 
    setSelectedItem, 
    vaultItems,
    collections,
    notifications, 
    unreadCount, 
    markNotificationsAsRead, 
    clearAllData 
  } = useRecall();

  // Popover Toggles
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAppearanceSettings, setShowAppearanceSettings] = useState(false);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050816] text-[#7B61FF]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#7B61FF] border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-semibold tracking-wider uppercase text-zinc-400 animate-pulse">Restoring Brain Waves...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Onboarding />;
  }

  const handleExportData = () => {
    try {
      const exportPayload = {
        exportedAt: new Date().toISOString(),
        version: "1.0",
        userProfile: {
          uid: user.uid,
          name: user.name,
          email: user.email,
          colorTheme: user.colorTheme,
          plan: user.plan
        },
        vaultItemsCount: vaultItems.length,
        collectionsCount: collections.length,
        vaultItems: vaultItems,
        collections: collections
      };
      
      const jsonString = JSON.stringify(exportPayload, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      const rawName = user.name || 'user';
      const sanitizedName = rawName.toLowerCase().replace(/[^a-z0-9]/gi, '_');
      link.download = `recall_memory_library_${sanitizedName}_${new Date().toISOString().substring(0, 10)}.json`;
      
      document.body.appendChild(link);
      link.click();
      
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error('Failed to export mental state library JSON', e);
    }
  };

  const accent = getAccentClasses(user.colorTheme);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans text-zinc-800 dark:text-zinc-100 flex items-center justify-center p-0 md:p-4">
      
      {/* Outer Shell Wrapper (representing a gorgeous centered luxury viewport, locked to h-screen to fix navigation scroll bug) */}
      <div className="w-full max-w-md h-screen md:h-[100dvh] md:max-h-[880px] md:rounded-[36px] dark:bg-zinc-950 bg-white shadow-2xl dark:shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-zinc-200 dark:border-zinc-900/80 flex flex-col relative overflow-hidden">
        
        {/* TOP STATUS NAVIGATION BAR */}
        <header className="px-5 py-4 shrink-0 flex items-center justify-between dark:bg-zinc-950 bg-white z-20 border-b border-zinc-150/45 dark:border-zinc-900/40">
          {/* Menu Icon Left */}
          <button 
            onClick={() => {
              setShowAppearanceSettings(!showAppearanceSettings);
              setShowNotifications(false);
            }}
            className={`p-2 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-all cursor-pointer relative ${
              showAppearanceSettings ? 'scale-95 border-zinc-300 dark:border-zinc-700 bg-zinc-100 text-zinc-805 dark:text-zinc-50' : ''
            }`}
            title="Menu / Preferences"
          >
            <Menu className="w-4 h-4" />
          </button>

          {/* Centered screen title */}
          <span className="text-sm font-extrabold font-display dark:text-zinc-100 text-zinc-855 tracking-wide">
            Recall Dashboard
          </span>

          <div className="flex items-center gap-2">
            {/* Notification Bell toggle button */}
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowAppearanceSettings(false);
                if (!showNotifications) markNotificationsAsRead();
              }}
              className={`p-2 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-all cursor-pointer relative ${
                showNotifications ? 'scale-95 border-zinc-300 dark:border-zinc-700 bg-zinc-100 text-zinc-805 dark:text-zinc-50' : ''
              }`}
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white shadow-sm animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Profile Avatar trigger */}
            <button 
              onClick={() => {
                setActiveTab('Profile');
                setShowAppearanceSettings(false);
                setShowNotifications(false);
              }}
              className="relative rounded-full overflow-hidden w-9.5 h-9.5 border border-zinc-250 dark:border-zinc-800 cursor-pointer focus:outline-none ring-2 ring-transparent hover:ring-zinc-300 dark:hover:ring-zinc-750 transition-all shrink-0"
              title="View Profile Settings"
            >
              <img 
                src={user.photoURL} 
                alt="Profile Avatar" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>
          </div>
        </header>

        {/* NOTIFICATIONS POPOVER DRAWER */}
        {showNotifications && (
          <div className="absolute top-16 left-4 right-4 z-30 dark:bg-zinc-900 hover:dark:bg-zinc-900 bg-white border border-zinc-150 dark:border-zinc-800 rounded-3xl shadow-2xl p-4.5 space-y-3 animate-fade-in max-h-[70vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
              <h3 className="text-xs font-bold dark:text-zinc-100 text-zinc-800 uppercase tracking-widest flex items-center gap-1.5">
                <Bell className="w-3.5 h-3.5 text-zinc-400" /> Notifications
              </h3>
              <button 
                onClick={() => setShowNotifications(false)}
                className="text-zinc-400 hover:text-zinc-650 cursor-pointer text-xs font-medium"
              >
                Dismiss
              </button>
            </div>
            
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  className={`p-3 rounded-xl border flex flex-col text-left gap-1 transition-colors ${
                    !notif.read 
                      ? 'dark:bg-purple-950/20 bg-purple-50/40 border-purple-500/15' 
                      : 'dark:bg-zinc-950/20 bg-zinc-50/20 border-zinc-100 dark:border-zinc-900'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`text-[9px] font-bold uppercase tracking-wider ${accent.text}`}>
                      {notif.type}
                    </span>
                    <span className="text-[9px] text-zinc-400 font-medium">
                      {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-805 dark:text-zinc-150 leading-snug">{notif.title}</h4>
                  <p className="text-[10px] text-zinc-450 dark:text-zinc-400 leading-normal">{notif.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REDESIGNED SETTINGS CONTROL SHEET (ELEGANT ANIMATED SLIDE-UP MODAL PANEL) */}
        <AnimatePresence>
          {showAppearanceSettings && (
            <div className="absolute inset-0 z-40 flex items-end justify-center">
              {/* Tap backdrop to close */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowAppearanceSettings(false)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              />
              
              {/* Bottom Sheet wrapper */}
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 220 }}
                className="relative w-full max-h-[82vh] dark:bg-zinc-900/98 bg-white pb-8 rounded-t-[32px] border-t border-zinc-250 dark:border-zinc-850 shadow-2xl flex flex-col overflow-hidden z-50 text-left font-sans"
              >
                {/* Drag Indicator handle */}
                <div className="flex justify-center py-3 shrink-0">
                  <button 
                    onClick={() => setShowAppearanceSettings(false)}
                    className="w-12 h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 transition-colors hover:bg-zinc-300 dark:hover:bg-zinc-700 cursor-pointer" 
                    title="Dismiss Control Sheet"
                  />
                </div>

                {/* Header detail */}
                <div className="px-6 pb-2 shrink-0 flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800/80">
                  <div className="flex items-center gap-2">
                    <Sliders className={`w-4 h-4 ${accent.text}`} />
                    <h3 className="text-xs font-bold dark:text-zinc-200 text-zinc-900 uppercase tracking-widest">Workspace Core Settings</h3>
                  </div>
                  <button 
                    onClick={() => setShowAppearanceSettings(false)}
                    className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-650 cursor-pointer transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Scrollable content block */}
                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                  
                  {/* Accent Color Selectors */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block pl-0.5">Theme Color Accent</span>
                    <div className="flex justify-between items-center gap-1.5 pt-1.5 px-1">
                      {([
                        { id: 'purple', color: '#7B61FF', name: 'Purple' },
                        { id: 'blue', color: '#00B4FF', name: 'Blue' },
                        { id: 'green', color: '#00D26A', name: 'Green' },
                        { id: 'orange', color: '#FF9500', name: 'Orange' },
                        { id: 'pink', color: '#FF4F9A', name: 'Pink' }
                      ] as const).map((col) => {
                        const isAct = user.colorTheme === col.id;
                        return (
                          <button
                            key={col.id}
                            onClick={() => updateUser({ colorTheme: col.id })}
                            className={`w-8.5 h-8.5 rounded-full border transition-all cursor-pointer relative flex items-center justify-center p-0.5 ${
                              isAct 
                                ? 'border-zinc-900 dark:border-zinc-100 scale-110 shadow-[0_0_12px_rgba(0,0,0,0.2)]' 
                                : 'border-zinc-200 dark:border-zinc-800 hover:scale-105'
                            }`}
                            title={col.name}
                          >
                            <span className="w-full h-full rounded-full flex items-center justify-center" style={{ backgroundColor: col.color }}>
                              {isAct && <Check className="w-4 h-4 text-white drop-shadow-md stroke-[3px]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Pro upgrade membership card */}
                  <div className="p-4 rounded-2xl border border-zinc-150 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 relative overflow-hidden space-y-2.5">
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                          <span className="text-[11px] font-bold dark:text-zinc-105 text-zinc-900 font-sans tracking-wide">Recall Premium Vault</span>
                        </div>
                        <p className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-normal max-w-[90%] font-sans">
                          Provides infinite RAG memory search range and unlocks unlimited server-side extraction pipeline processes.
                        </p>
                      </div>
                      <button
                        onClick={() => updateUser({ plan: user.plan === 'pro' ? 'free' : 'pro' })}
                        className={`px-3.5 py-1.5 rounded-xl font-bold text-[10px] uppercase tracking-wider cursor-pointer active:scale-[0.98] transition-all shrink-0 ${
                          user.plan === 'pro'
                            ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                            : 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:opacity-90'
                        }`}
                      >
                        {user.plan === 'pro' ? 'Active' : 'Upgrade'}
                      </button>
                    </div>
                  </div>

                  {/* Live System Diagnostics */}
                  <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800/60 pb-1">
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block pl-0.5">System Diagnostics</span>
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div className="p-3 rounded-2xl border border-zinc-150 dark:border-zinc-800 bg-zinc-50/30 dark:bg-zinc-950/20 text-left space-y-1">
                        <span className="text-[9px] text-zinc-400 dark:text-zinc-550 block font-semibold uppercase tracking-wide">Core Processor</span>
                        <div className="flex items-center gap-1.5 text-zinc-850 dark:text-zinc-200">
                          <Cpu className="w-3.5 h-3.5 text-zinc-400" />
                          <span className="font-mono font-medium">Gemini 3.5</span>
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl border border-zinc-150 dark:border-zinc-800 bg-zinc-50/30 dark:bg-zinc-950/20 text-left space-y-1">
                        <span className="text-[9px] text-zinc-400 dark:text-zinc-550 block font-semibold uppercase tracking-wide">Ecosystem sync</span>
                        <div className="flex items-center gap-1.5 text-zinc-850 dark:text-zinc-200">
                          <Database className="w-3.5 h-3.5 text-zinc-400" />
                          <span className="font-mono font-medium">Cloud Firestore</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Portability, Diagnostics & Reset */}
                  <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800/60">
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block pl-0.5">Advanced Management</span>
                    
                    <div className="flex flex-col gap-1.5">
                      <button
                        onClick={handleExportData}
                        className="w-full flex items-center justify-between p-3 rounded-2xl border border-zinc-150 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-950/15 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors text-left"
                      >
                        <div className="flex items-center gap-2.5">
                          <Download className="w-4 h-4 text-zinc-400 shrink-0" />
                          <div className="space-y-0.5">
                            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-205">Download Offline Backup</span>
                            <p className="text-[9px] text-zinc-400">Save a backup copy of your libraries locally</p>
                          </div>
                        </div>
                        <span className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500 uppercase">Export</span>
                      </button>

                      <button
                        onClick={() => {
                          if (confirm("Reset current digital memory archives back to original starting datasets? This action cannot be undone.")) {
                            clearAllData();
                            setShowAppearanceSettings(false);
                          }
                        }}
                        className="w-full flex items-center justify-between p-3 rounded-2xl border border-red-500/10 hover:border-red-500/20 bg-red-500/5 hover:bg-red-500/10 dark:hover:bg-red-950/20 transition-colors text-left"
                      >
                        <div className="flex items-center gap-2.5">
                          <RotateCcw className="w-4 h-4 text-red-500 shrink-0" />
                          <div className="space-y-0.5">
                            <span className="text-xs font-bold text-red-500 dark:text-red-400">Clear Storage Database</span>
                            <p className="text-[9px] text-red-400/80">Reset workspace back to original sample sets</p>
                          </div>
                        </div>
                        <span className="text-[9px] font-bold text-red-500 uppercase">Reset</span>
                      </button>

                      <button
                        onClick={logout}
                        className="w-full flex items-center justify-between p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 hover:bg-zinc-200/80 dark:hover:bg-zinc-900/80 transition-colors text-left"
                      >
                        <div className="flex items-center gap-2.5">
                          <LogOut className="w-4 h-4 text-zinc-500 shrink-0" />
                          <div className="space-y-0.5">
                            <span className="text-xs font-bold text-zinc-805 dark:text-zinc-205">Sign Out of Recall</span>
                            <p className="text-[9px] text-zinc-400 font-sans">Exit current active brain sync user session</p>
                          </div>
                        </div>
                        <span className="text-[9px] font-bold text-zinc-500 uppercase">Sign Out</span>
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* TAB BODY VIEWER ROUTING CONTAINER (pb-24 keeps scroll elements in view above floating navigation dock) */}
        <main className="flex-1 px-5 py-3 overflow-y-auto space-y-6 pb-24 scrollbar-thin">
          
          {/* TAB 1: Dashboard Home */}
          {activeTab === 'Home' && (
            <div className="space-y-6">
              
              {/* Premium Android Dashboard Greeting & Memory Illustration */}
              <div className="flex items-center justify-between min-h-[100px] pt-4 pb-2 text-left relative overflow-hidden select-none">
                <div className="space-y-1.5 max-w-[65%] relative z-10">
                  <h1 className="text-3xl font-extrabold text-[#111827] leading-tight font-display tracking-tight">
                    Good to see you, <br />
                    <span className="italic font-bold font-serif text-[#7B61FF] bg-gradient-to-r from-[#7B61FF] to-[#A855F7] bg-clip-text text-transparent">
                      {user.name || 'Alex'}! 👋
                    </span>
                  </h1>
                  <p className="text-xs text-[#6B7280] font-sans font-bold tracking-wide mt-1">
                    What shall we save today?
                  </p>
                </div>
                
                {/* Right Illustration side-by-side */}
                <MemoryIllustration />
              </div>

              {/* Smart Universal Capture Bar (Hero component) */}
              <CaptureBar />

              {/* Metric Analytics Cards (Your Vault) */}
              <Analytics 
                onSelectType={(type) => {
                  setActiveTab('Library');
                }} 
              />

              {/* Resume Incomplete Progress lists (Continue Learning) */}
              <ContinueLearning onSelectItem={setSelectedItem} />

              {/* Recent Scroll strip (Recently Saved) */}
              <RecentlySaved onSelectItem={setSelectedItem} />

              {/* Recall AI Premium Shortcut Card */}
              <div className="relative overflow-hidden rounded-[20px] border border-purple-100 dark:border-purple-950/40 bg-[#F5F3FF] p-5 mt-2 flex justify-between items-center group shadow-[0_4px_20px_rgba(123,97,255,0.03)]">
                <div className="space-y-1.5 z-10 max-w-[65%] text-left">
                  <div className="flex items-center gap-1.5 text-[#7B61FF]">
                    <Sparkles className="w-4 h-4 text-[#7B61FF] animate-pulse" />
                    <h3 className="text-sm font-black font-display tracking-tight">Recall AI</h3>
                  </div>
                  <p className="text-[11px] text-[#6B7280] leading-relaxed font-sans font-medium">Ask anything about your vault.</p>
                </div>
                
                <button
                  onClick={() => setActiveTab('AI Chat')}
                  className="py-3 px-5 rounded-2xl font-black text-xs text-white bg-gradient-to-r from-[#7B61FF] to-[#A855F7] shadow-[0_4px_14px_rgba(123,97,255,0.25)] hover:shadow-[0_6px_20px_rgba(123,97,255,0.35)] hover:scale-[1.03] active:scale-95 transition-all cursor-pointer leading-none"
                >
                  Start Chat →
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
            <div className="space-y-5 text-left text-zinc-800 dark:text-zinc-100">
              <div>
                <h2 className="text-xl font-bold dark:text-zinc-50 text-zinc-900 font-display">Workspace Settings</h2>
                <p className="text-xs dark:text-zinc-500 text-zinc-500 mt-0.5 font-sans">Manage your digital brain configuration, themes, plans, and workspace preferences.</p>
              </div>

              {/* Profile card details */}
              <div className="p-4 rounded-3xl border border-zinc-150 dark:border-zinc-800 bg-white dark:bg-zinc-900/45 flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-zinc-250 dark:border-zinc-800 shrink-0">
                    <img src={user.photoURL} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold dark:text-zinc-150 text-zinc-850">{user.name}</h4>
                    <span className="text-[10px] text-zinc-400 block break-all font-sans font-medium mt-0.5">{user.email}</span>
                  </div>
                </div>
                <span className={`text-[9px] uppercase font-bold px-2.5 py-1 rounded-full ${accent.badgeBg}`}>
                  {user.plan === 'pro' ? 'Pro Member' : 'Free Account'}
                </span>
              </div>

              {/* Workspace customization cards */}
              <div className="p-5 rounded-3xl border border-zinc-150 dark:border-zinc-800 bg-white dark:bg-zinc-900/20 space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-505 uppercase tracking-wider block font-sans">Workspace Tone Accent</span>
                  <div className="flex justify-between items-center gap-1.5 pt-1">
                    {([
                      { id: 'purple', color: '#7B61FF' },
                      { id: 'blue', color: '#00B4FF' },
                      { id: 'green', color: '#00D26A' },
                      { id: 'orange', color: '#FF9500' },
                      { id: 'pink', color: '#FF4F9A' }
                    ] as const).map((col) => {
                      const isAct = user.colorTheme === col.id;
                      return (
                        <button
                          key={col.id}
                          onClick={() => updateUser({ colorTheme: col.id })}
                          className={`w-8.5 h-8.5 rounded-full border transition-all cursor-pointer relative flex items-center justify-center p-0.5 ${
                            isAct
                              ? 'border-zinc-900 dark:border-zinc-200 scale-110 shadow-[0_0_12px_rgba(0,0,0,0.25)]'
                              : 'border-zinc-200 dark:border-zinc-800 hover:scale-105'
                          }`}
                        >
                          <span className="w-full h-full rounded-full flex items-center justify-center font-bold" style={{ backgroundColor: col.color }}>
                            {isAct && <Check className="w-4 h-4 text-white stroke-[3px]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Premium Pro upgrader */}
              <div className="p-5 rounded-3xl bg-gradient-to-tr from-zinc-900 via-zinc-950 to-zinc-900 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-940 border border-zinc-805 dark:border-zinc-800 text-white shadow-xl space-y-4 relative overflow-hidden text-left">
                <div className="absolute right-0 bottom-0 translate-y-1/3 translate-x-1/3 w-36 h-36 bg-purple-500/10 rounded-full blur-2xl font-sans" />
                <div className="space-y-1 relative z-10">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-450 animate-pulse" />
                    <h4 className="text-sm font-bold font-display tracking-wide text-zinc-100">Recall Pro Membership</h4>
                  </div>
                  <p className="text-[10px] leading-relaxed text-zinc-350 max-w-[90%] font-sans">
                    Upgrade to unlock unlimited multi-channel extractions, 10Gb secure memory pipeline volumes, and continuous server-side semantic RAG context search options.
                  </p>
                </div>
                <button
                  onClick={() => updateUser({ plan: user.plan === 'pro' ? 'free' : 'pro' })}
                  className={`w-full py-2.5 rounded-2xl font-bold text-xs uppercase cursor-pointer active:scale-[0.98] transition-all text-center shrink-0 z-10 relative shadow-md ${
                    user.plan === 'pro'
                      ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                      : 'bg-white text-zinc-950 hover:bg-zinc-100'
                  }`}
                >
                  {user.plan === 'pro' ? 'Cancel / Revert to Free Plan' : 'Activate Pro Plan ($8/mo)'}
                </button>
              </div>

              {/* Database and specs */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block pl-1 font-sans">Engine Information</span>
                <div className="divide-y divide-zinc-100 dark:divide-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-3xl bg-white dark:bg-zinc-900/15 overflow-hidden">
                  <div className="flex justify-between items-center p-3.5 text-xs">
                    <span className="text-zinc-500 flex items-center gap-1.5 font-sans"><Cpu className="w-3.5 h-3.5 text-zinc-450" /> Active AI Processor</span>
                    <span className="font-mono text-zinc-750 dark:text-zinc-350 bg-zinc-55/40 dark:bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-100 dark:border-zinc-800/50">Gemini 3.5 Flash</span>
                  </div>
                  <div className="flex justify-between items-center p-3.5 text-xs">
                    <span className="text-zinc-500 flex items-center gap-1.5 font-sans"><Database className="w-3.5 h-3.5 text-zinc-455" /> Storage Processor</span>
                    <span className="font-mono text-zinc-755 dark:text-zinc-350 bg-zinc-55/40 dark:bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-100 dark:border-zinc-800/50 flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0 animate-ping" /> Cloud Firestore
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3.5 text-xs">
                    <span className="text-zinc-500 flex items-center gap-1.5 font-sans"><Shield className="w-3.5 h-3.5 text-zinc-450" /> Security Protocol</span>
                    <span className="font-mono text-zinc-750 dark:text-zinc-350 bg-zinc-55/40 dark:bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-100 dark:border-zinc-800/50 flex items-center gap-1 font-semibold">Server Isolation</span>
                  </div>
                </div>
              </div>

              {/* Data Portability exporter card */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-550 uppercase tracking-wider block pl-1 font-sans">Data Management & Reset</span>
                <div className="p-4 rounded-3xl border border-zinc-150 dark:border-zinc-800 bg-white dark:bg-zinc-900/15 text-left space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-bold dark:text-zinc-200 text-zinc-800">Export Library Data</h4>
                      <p className="text-[10px] text-zinc-400 max-w-[90%] leading-normal font-sans">Download a physical backup copy of your saved workspace cards, tags, and collections grouping data.</p>
                    </div>
                    <button
                      onClick={handleExportData}
                      className="py-2.5 px-4 rounded-xl font-bold text-[10px] uppercase bg-zinc-100 hover:bg-zinc-200/80 active:scale-98 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-zinc-200 dark:border-zinc-800 shrink-0 self-start sm:self-auto"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export JSON
                    </button>
                  </div>

                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-850 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-bold text-red-500 dark:text-red-400">Force Reset Database</h4>
                      <p className="text-[10px] text-zinc-400 max-w-[90%] leading-normal font-sans">Wipe clean current database entries to original factory default setups.</p>
                    </div>
                    <button
                      onClick={() => {
                        if (confirm("Reset current digital memory archives back to original starting datasets? This action cannot be undone.")) {
                          clearAllData();
                        }
                      }}
                      className="text-[10px] font-bold text-red-550 hover:text-red-650 bg-red-500/5 hover:bg-red-500/10 dark:hover:bg-red-950/20 px-3.5 py-2.5 rounded-xl border border-red-500/10 transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5 animate-hover-spin" /> Reset All
                    </button>
                  </div>
                </div>
              </div>

              {/* Developer logout action */}
              <button
                onClick={() => {
                  logout();
                }}
                className="w-full py-3.5 rounded-3xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-bold text-xs text-red-500 tracking-wider hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4 text-red-500 shrink-0" /> Sign Out of Workspace
              </button>
            </div>
          )}

        </main>

        {/* BOTTOM TAB FLOATING NAVIGATION DOCK */}
        <nav className="absolute bottom-4 left-4 right-4 h-16 bg-white/95 shadow-[0_8px_32px_rgba(0,0,0,0.06)] rounded-full border border-[#ECECEC]/90 backdrop-blur-md shrink-0 flex items-center justify-around px-3 z-30">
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
                    ? 'text-[#7B61FF] scale-105 font-bold' 
                    : 'text-[#6B7280] hover:text-zinc-800'
                }`}
              >
                <div className={`p-1 rounded-xl transition-all ${isSelected ? 'bg-purple-50 text-[#7B61FF]' : ''}`}>
                  <Icon className="w-5 h-5 shrink-0" />
                </div>
                <span className="text-[9px] mt-0.5 tracking-wider font-extrabold font-sans">{tab.id === 'AI Chat' ? 'Recall AI' : tab.label}</span>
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
