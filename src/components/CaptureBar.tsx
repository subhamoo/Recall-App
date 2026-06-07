import React, { useState, useEffect } from 'react';
import { useRecall } from '../context/RecallContext';
import { getAccentClasses } from '../utils/theme';
import { Clipboard, Plus, RefreshCw, X, AlertCircle, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CaptureBar: React.FC = () => {
  const { 
    user, 
    isProcessing, 
    processingState, 
    processingProgress, 
    captureItemUrl 
  } = useRecall();
  const [inputValue, setInputValue] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isPasteModalOpen, setIsPasteModalOpen] = useState(false);
  const [pasteAreaValue, setPasteAreaValue] = useState('');
  const accent = getAccentClasses(user?.colorTheme || 'purple');

  const availableTags = ['#todo', '#research', '#idea', '#design', '#tech'];

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const checkIsUrl = (text: string) => {
    const clean = text.trim();
    return clean.startsWith('http://') || clean.startsWith('https://') || clean.includes('.com') || clean.includes('.org') || clean.includes('.net') || clean.includes('youtube.com') || clean.includes('youtu.be') || clean.includes('instagram.com');
  };

  const handleProcess = async (text: string) => {
    if (!text.trim() || isProcessing) return;
    const cleanText = text.trim();
    const tagsToSave = selectedTags.map(tag => tag.replace('#', ''));
    
    // Clear inputs before commencing animations
    setInputValue('');
    setSelectedTags([]);
    
    await captureItemUrl(cleanText, tagsToSave);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isProcessing) return;
    handleProcess(inputValue);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);

    // If an identifiable URL is typed/pasted, auto-trigger immediately
    if (checkIsUrl(val) && val.trim().length > 10 && !isProcessing) {
      // Auto save URLs immediately
      const timer = setTimeout(() => {
        handleProcess(val);
      }, 400);
      return () => clearTimeout(timer);
    }
  };

  const handlePasteClipboard = async () => {
    if (isProcessing) return;
    try {
      // Check the clipboard-read permission if Permissions API is supported
      if (navigator.permissions && navigator.permissions.query) {
        try {
          const permissionStatus = await navigator.permissions.query({
            name: 'clipboard-read' as PermissionName
          });
          if (permissionStatus.state === 'denied') {
            setIsPasteModalOpen(true);
            return;
          }
        } catch (permissionErr) {
          console.warn('Permissions API for clipboard-read not fully supported in this environment:', permissionErr);
        }
      }

      // Attempt to read text directly from the navigator clipboard
      const text = await navigator.clipboard.readText();
      if (text && text.trim().length > 0) {
        setInputValue(text.trim());
        // Immediately process the captured URL or text with existing saving logic
        await handleProcess(text.trim());
      }
    } catch (err) {
      // Show gorgeous manual paste fallback modal when browser/iframe blocks reading access
      setIsPasteModalOpen(true);
    }
  };

  const handlePasteModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pasteAreaValue.trim() || isProcessing) return;
    const textToSubmit = pasteAreaValue.trim();
    setIsPasteModalOpen(false);
    setPasteAreaValue('');
    setInputValue(textToSubmit);
    await handleProcess(textToSubmit);
  };

  const isInputEmpty = inputValue.trim().length === 0;

  return (
    <div id="smart-universal-capture-container" className="w-full space-y-4 font-sans text-left">
      
      {/* Premium Hero Input Box Structure */}
      <form onSubmit={handleSubmit} className="relative z-10 w-full">
        <div 
          className={`relative w-full h-[60px] flex items-center rounded-full border bg-white transition-all duration-300 shadow-[0_8px_30px_rgba(123,97,255,0.03)] px-4 gap-2 ${
            isProcessing 
              ? 'border-[#7B61FF] ring-4 ring-purple-100/30' 
              : 'border-[#ECECEC] hover:border-purple-200 focus-within:border-[#7B61FF] focus-within:ring-4 focus-within:ring-purple-100/35'
          }`}
        >
          {/* Left Action Icon Slot: Clipboard morphs to Plus if not empty */}
          <button
            type="button"
            onClick={isInputEmpty ? handlePasteClipboard : handleSubmit}
            disabled={isProcessing}
            className={`p-2 rounded-full cursor-pointer transition-all duration-300 shrink-0 flex items-center justify-center ${
              isInputEmpty 
                ? 'text-zinc-400 hover:text-zinc-650 hover:bg-zinc-50' 
                : 'text-[#7B61FF] bg-purple-50 hover:bg-purple-100/60'
            }`}
            title={isInputEmpty ? "Paste Clipboard Automatically" : "Save Custom Note"}
          >
            <AnimatePresence mode="wait">
              {isInputEmpty ? (
                <motion.div
                  key="clipboard-icon"
                  initial={{ opacity: 0, rotate: -20, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <Clipboard className="w-5 h-5 stroke-[2]" />
                </motion.div>
              ) : (
                <motion.div
                  key="plus-icon"
                  initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <Plus className="w-5 h-5 stroke-[2.5]" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          {/* Central Text Input Field */}
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            disabled={isProcessing}
            autoFocus
            placeholder={isProcessing ? `${processingState}...` : "Paste anything worth remembering..."}
            className="flex-1 h-full py-2 bg-transparent border-dashed border-none outline-none focus:outline-none focus:ring-0 text-sm text-[#111827] placeholder-zinc-400 font-sans font-medium"
          />

          {/* Right Action: Gorgeous Solid Circular Purple Button */}
          <button
            type="submit"
            disabled={isProcessing || isInputEmpty}
            className={`w-[44px] h-[44px] rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
              isProcessing 
                ? 'bg-zinc-100 text-zinc-400' 
                : isInputEmpty
                ? 'bg-purple-50 text-purple-300 cursor-not-allowed opacity-50'
                : 'bg-[#7B61FF] text-white hover:bg-purple-600 shadow-[0_4px_12px_rgba(123,97,255,0.25)] hover:scale-105 active:scale-95 cursor-pointer'
            }`}
            title="Save Notes Manually"
          >
            {isProcessing ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Plus className="w-5 h-5 stroke-[2.5]" />
            )}
          </button>
        </div>

        {/* Dynamic active status loading ribbon at bottom of bar */}
        {isProcessing && (
          <div className="absolute left-[30px] right-[30px] bottom-0 h-[3px] bg-zinc-50 rounded-full overflow-hidden z-20">
            <div 
              className="h-full bg-gradient-to-r from-[#7B61FF] to-[#A855F7] transition-all duration-300" 
              style={{ width: `${processingProgress}%` }}
            />
          </div>
        )}
      </form>

      {/* Active Processing Flow Indicators Container with beautiful progress steps layout */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-4 rounded-[18px] border border-[#ECECEC] bg-zinc-50/50 space-y-3 font-sans"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-black text-zinc-400 tracking-wider">
                Recall Neural Compiler Pipeline
              </span>
              <span className="text-[10px] font-extrabold text-[#7B61FF]">
                {processingProgress}% Complete
              </span>
            </div>

            {/* Step badges matching exact request */}
            <div className="grid grid-cols-6 gap-1.5">
              {['Queued', 'Processing', 'Extracting', 'Summarizing', 'Saving', 'Completed'].map((step, idx) => {
                const stepOrder = ['Queued', 'Processing', 'Extracting', 'Summarizing', 'Saving', 'Completed'];
                const currentIdx = stepOrder.indexOf(processingState);
                const isPassed = idx < currentIdx;
                const isActive = idx === currentIdx;
                
                return (
                  <div key={step} className="space-y-1">
                    <div 
                      className={`h-1 rounded-full transition-all duration-300 ${
                        isPassed 
                          ? 'bg-emerald-500' 
                          : isActive 
                          ? 'bg-[#7B61FF] animate-pulse scale-x-105' 
                          : 'bg-zinc-200'
                      }`}
                    />
                    <span className={`text-[8.5px] font-bold block text-center truncate ${
                      isActive 
                        ? 'text-[#7B61FF] font-black' 
                        : isPassed 
                        ? 'text-emerald-500' 
                        : 'text-zinc-400'
                    }`}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modern Sandboxed Fallback Paste Modal */}
      <AnimatePresence>
        {isPasteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark glass backdrop layout */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPasteModalOpen(false)}
              className="absolute inset-0 bg-black/45 backdrop-blur-xs"
            />

            {/* Modal glass capsule */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-sm bg-white dark:bg-zinc-900 rounded-[24px] border border-[#ECECEC] dark:border-zinc-800 p-5.5 shadow-2xl z-10 space-y-4"
              id="clipboard-paste-dialog"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-[#7B61FF]">
                    <Clipboard className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-zinc-900 dark:text-zinc-50 font-display">Paste Clipboard</h3>
                    <p className="text-[9px] text-[#7B61FF] font-extrabold tracking-wider uppercase">Sandbox Assistant</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPasteModalOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-650 cursor-pointer transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Informative Security sandbox notice */}
              <div className="p-3 bg-amber-50/70 dark:bg-amber-950/10 border border-amber-100 dark:border-amber-900/30 rounded-xl flex gap-2 w-full text-amber-700 dark:text-amber-400">
                <AlertCircle className="w-4.5 h-4.5 shrink-0 stroke-[2.2] mt-0.5" />
                <p className="text-[10px] font-bold leading-relaxed font-sans">
                  Secure previews restrict direct sandbox clipboard access. Simply press <strong>Ctrl+V</strong> (or <strong>Cmd+V</strong>) below to paste:
                </p>
              </div>

              <form onSubmit={handlePasteModalSubmit} className="space-y-4">
                <textarea
                  value={pasteAreaValue}
                  onChange={(e) => setPasteAreaValue(e.target.value)}
                  placeholder="Paste Youtube video URL, website address, or custom notes here..."
                  rows={3}
                  autoFocus
                  className="w-full text-xs p-3 rounded-xl border border-[#ECECEC] focus:border-[#7B61FF] bg-zinc-50/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple-100/30 font-sans font-medium text-zinc-800 dark:text-zinc-50 resize-y min-h-[80px]"
                />

                <div className="flex items-center justify-end gap-2 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPasteModalOpen(false);
                      setPasteAreaValue('');
                    }}
                    className="px-4 py-2 rounded-full text-xs font-bold text-zinc-450 hover:bg-zinc-50 cursor-pointer transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!pasteAreaValue.trim() || isProcessing}
                    className="px-5 py-2.5 rounded-full text-xs font-black text-white bg-[#7B61FF] hover:bg-purple-600 disabled:bg-zinc-100 disabled:text-zinc-400 shadow-[0_4px_12px_rgba(123,97,255,0.2)] hover:shadow-[0_6px_16px_rgba(123,97,255,0.3)] hover:scale-[1.03] active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                  >
                    {isProcessing ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Extract & Recall</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
