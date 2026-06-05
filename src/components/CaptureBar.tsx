import React, { useState } from 'react';
import { useRecall } from '../context/RecallContext';
import { getAccentClasses } from '../utils/theme';
import { Clipboard, Plus, RefreshCw, Sparkles, HelpCircle } from 'lucide-react';

export const CaptureBar: React.FC = () => {
  const { 
    user, 
    isProcessing, 
    processingState, 
    processingProgress, 
    captureItemUrl 
  } = useRecall();
  const [inputValue, setInputValue] = useState('');
  const accent = getAccentClasses(user.colorTheme);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isProcessing) return;
    captureItemUrl(inputValue);
    setInputValue('');
  };

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInputValue(text);
      }
    } catch (err) {
      // Fallback if permission is denied inside iframe
      const demoLinks = [
        'https://www.youtube.com/watch?v=NextGenerationVite',
        'https://tailwindcss.com/blog/v4-release',
        'Next-generation cognitive mapping notes'
      ];
      const randomDemo = demoLinks[Math.floor(Math.random() * demoLinks.length)];
      setInputValue(randomDemo);
    }
  };

  const triggerPreset = (preset: string) => {
    if (isProcessing) return;
    captureItemUrl(preset);
  };

  return (
    <div className="w-full space-y-3">
      <form onSubmit={handleSubmit} className="relative">
        <div className={`relative flex items-center rounded-xl border transition-all duration-300 ${isProcessing ? accent.border : 'border-zinc-200 dark:border-zinc-800'} dark:bg-zinc-900/60 bg-white/70 backdrop-blur-md shadow-lg overflow-hidden`}>
          
          {/* Clipboard Tap Trigger Icon */}
          <button
            type="button"
            onClick={handlePasteClipboard}
            disabled={isProcessing}
            title="Paste Clipboard Content"
            className="p-3.5 pl-4 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors cursor-pointer"
          >
            <Clipboard className="w-5 h-5" />
          </button>

          {/* Actual input box */}
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isProcessing}
            placeholder={isProcessing ? `${processingState}...` : "Paste anything worth remembering..."}
            className="w-full py-4 text-sm bg-transparent border-none outline-none dark:text-zinc-100 text-zinc-800 placeholder-zinc-400 dark:placeholder-zinc-500 font-sans focus:ring-0"
          />

          {/* Action indicator button */}
          <div className="flex items-center pr-3">
            {isProcessing ? (
              <div className={`p-2.5 rounded-lg ${accent.bg} text-white`}>
                <RefreshCw className="w-4 h-4 animate-spin" />
              </div>
            ) : (
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className={`p-2.5 rounded-lg cursor-pointer transition-all duration-200 ${
                  inputValue.trim() 
                    ? `${accent.bg} text-white shadow-md transform hover:scale-105 active:scale-95` 
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-600'
                }`}
              >
                <Plus className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Dynamic active status loading ribbon */}
        {isProcessing && (
          <div className="absolute left-0 right-0 -bottom-1 h-1 bg-zinc-200 dark:bg-zinc-800 rounded-b-xl overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r ${accent.gradient} transition-all duration-300`} 
              style={{ width: `${processingProgress}%` }}
            />
          </div>
        )}
      </form>

      {/* Preset hotkey demo chips list (UX Mastery) */}
      <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
        <span className="flex items-center gap-1"><Sparkles className="w-3 h-3 text-amber-500" /> Quick Scraping Presets:</span>
        <button 
          onClick={() => triggerPreset('https://www.youtube.com/watch?v=ViteDevelopment')}
          className="px-2.5 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100/40 dark:bg-zinc-900/30 hover:border-red-500/30 hover:text-red-400 transition-colors cursor-pointer"
        >
          YouTube Video
        </button>
        <button 
          onClick={() => triggerPreset('https://www.youtube.com/watch?v=InstagramTips')}
          className="px-2.5 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100/40 dark:bg-zinc-900/30 hover:border-pink-500/30 hover:text-pink-400 transition-colors cursor-pointer"
        >
          Instagram Reel
        </button>
        <button 
          onClick={() => triggerPreset('https://wikipedia.org/wiki/Artificial_intelligence')}
          className="px-2.5 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100/40 dark:bg-zinc-900/30 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors cursor-pointer"
        >
          Wiki Webpage
        </button>
        <button 
          onClick={() => triggerPreset('Focus blocks keep attention residue at exactly zero. Implement rhythmic sessions.')}
          className="px-2.5 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100/40 dark:bg-zinc-900/30 hover:border-purple-500/40 hover:text-purple-400 transition-colors cursor-pointer"
        >
          Quick Text Note
        </button>
      </div>
    </div>
  );
};
