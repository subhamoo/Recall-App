import React, { useState } from 'react';
import { useRecall } from '../context/RecallContext';
import { getAccentClasses } from '../utils/theme';
import { BaseVaultItem } from '../types';
import { 
  X, ExternalLink, Trash2, Clipboard, 
  MessageSquare, Layers, Tag, BookmarkCheck,
  Check, PlayCircle, Globe, FileText, Bookmark, Share2
} from 'lucide-react';

interface Props {
  item: BaseVaultItem;
  onClose: () => void;
}

// Simple dynamic Markdown-to-HTML formatter to keep it super lightweight and robust
const formatSummaryMarkdown = (markdown: string = '') => {
  return markdown.split('\n').map((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('###')) {
      return <h3 key={idx} className="text-sm font-bold dark:text-zinc-150 text-zinc-800 mt-4 mb-2 first:mt-0 font-display">{trimmed.replace('###', '').trim()}</h3>;
    }
    if (trimmed.startsWith('##')) {
      return <h2 key={idx} className="text-base font-bold dark:text-zinc-100 text-zinc-800 mt-5 mb-2 first:mt-0 font-display">{trimmed.replace('##', '').trim()}</h2>;
    }
    if (trimmed.startsWith('-')) {
      const parts = trimmed.substring(1).trim().split('**');
      // Highlight **bold** sections nicely
      if (parts.length >= 3) {
        return (
          <li key={idx} className="list-disc ml-5 text-xs text-zinc-650 dark:text-zinc-350 leading-relaxed py-1">
            <strong>{parts[1]}</strong>
            {parts.slice(2).join('')}
          </li>
        );
      }
      return <li key={idx} className="list-disc ml-5 text-xs text-zinc-650 dark:text-zinc-350 leading-relaxed py-1">{trimmed.substring(1).trim()}</li>;
    }
    if (trimmed.length === 0) return <div key={idx} className="h-2" />;
    
    return <p key={idx} className="text-xs text-zinc-650 dark:text-zinc-350 leading-relaxed mb-3">{trimmed}</p>;
  });
};

export const DetailView: React.FC<Props> = ({ item, onClose }) => {
  const { 
    user, 
    collections, 
    deleteVaultItem, 
    toggleItemCompleted, 
    updateItemProgress, 
    updateItemTags, 
    assignItemToCollection,
    toggleItemReadLater,
    setActiveTab,
    setChatHistory
  } = useRecall();

  const [activeTab, setActiveTabInternal] = useState<'summary' | 'transcript' | 'manage'>('summary');
  const [newTag, setNewTag] = useState('');
  const [copied, setCopied] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [shareCopiedType, setShareCopiedType] = useState<'link' | 'snippet' | null>(null);
  
  const accent = getAccentClasses(user.colorTheme);

  const getShareLink = () => {
    return `${window.location.origin}/share/${item.id}`;
  };

  const getShareSnippet = () => {
    const tagString = item.tags.map(t => `#${t}`).join(' ') || '#recall';
    return `🧠 Recalled from my Vault: "${item.title}" (${item.sourceType === 'youtube' ? 'YouTube Video' : item.sourceType === 'instagram' ? 'Instagram' : item.sourceType === 'website' ? 'Web Link' : 'Personal Note'})

🏷️ Tags: ${tagString}

📝 Key Insights:
${item.summary || 'No summary points generated yet.'}

🔗 Source: ${item.url || 'Personal draft'}
Shared via Recall AI ✨`;
  };

  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) {
      console.warn('navigator.clipboard.writeText raised error, using document fallback:', err);
    }

    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.top = '0';
      textArea.style.left = '0';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      return successful;
    } catch (fallbackErr) {
      console.error('Core fallback copy-to-clipboard operation failed:', fallbackErr);
      return false;
    }
  };

  const handleCopyShareLink = async () => {
    const success = await copyToClipboard(getShareLink());
    if (success) {
      setShareCopiedType('link');
      setTimeout(() => setShareCopiedType(null), 2000);
    }
  };

  const handleCopyShareSnippet = async () => {
    const success = await copyToClipboard(getShareSnippet());
    if (success) {
      setShareCopiedType('snippet');
      setTimeout(() => setShareCopiedType(null), 2000);
    }
  };

  const handleCopyText = async () => {
    const textToCopy = `${item.title}\n\nSummary:\n${item.summary}\n\nURL: ${item.url || 'Manual Entry'}`;
    const success = await copyToClipboard(textToCopy);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDelete = () => {
    deleteVaultItem(item.id);
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTag.trim()) return;
    const cleaned = newTag.trim().toLowerCase();
    if (!item.tags.includes(cleaned)) {
      updateItemTags(item.id, [...item.tags, cleaned]);
    }
    setNewTag('');
  };

  const handleRemoveTag = (tagToRemove: string) => {
    updateItemTags(item.id, item.tags.filter(t => t !== tagToRemove));
  };

  const triggerDirectChat = () => {
    setChatHistory(prev => [
      ...prev,
      {
        id: 'user-direct-' + Date.now(),
        role: 'user',
        content: `Tell me more about my saved bookmark: "${item.title}". Summarize its core points.`,
        timestamp: Date.now()
      }
    ]);
    setActiveTab('AI Chat');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl dark:bg-zinc-900 bg-white border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
        
        {/* Detail Header area */}
        <div className="p-4.5 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 max-w-[80%]">
            {item.type === 'video' ? (
              <PlayCircle className="w-5 h-5 text-rose-500 shrink-0" />
            ) : item.type === 'website' ? (
              <Globe className="w-5 h-5 text-amber-500 shrink-0" />
            ) : (
              <FileText className="w-5 h-5 text-emerald-500 shrink-0" />
            )}
            <h2 className="text-xs font-bold dark:text-zinc-150 text-zinc-800 truncate font-sans">
              {item.title}
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-850 dark:hover:text-zinc-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Big Preview Banner content */}
        <div className="relative aspect-video w-full bg-zinc-950 shrink-0 flex items-center justify-center overflow-hidden border-b border-zinc-100 dark:border-zinc-800">
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-60 filter blur-[1px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
          
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div className="max-w-[70%]">
              <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full ${accent.badgeBg}`}>
                {item.sourceType === 'youtube' ? 'YouTube' : item.sourceType === 'instagram' ? 'Instagram' : item.sourceType === 'website' ? 'Website' : 'Personal Note'}
              </span>
              <h3 className="text-sm font-bold text-white mt-1.5 line-clamp-2 leading-snug font-display">
                {item.title}
              </h3>
            </div>
            
            {/* Quick action shortcuts */}
            <div className="flex gap-1.5 font-sans">
              {item.url && (
                <a 
                  href={item.url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-2 bg-zinc-900/80 backdrop-blur text-zinc-400 hover:text-white rounded-xl border border-zinc-700/30 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <button 
                onClick={() => setShowShareMenu(true)}
                className="p-2 bg-zinc-900/80 backdrop-blur text-[#7B61FF] hover:text-white rounded-xl border border-[#7B61FF]/30 transition-colors cursor-pointer"
                title="Share Item"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={handleCopyText}
                className="p-2 bg-zinc-900/80 backdrop-blur text-zinc-400 hover:text-white rounded-xl border border-zinc-700/30 transition-colors cursor-pointer"
                title="Copy Summary"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Clipboard className="w-3.5 h-3.5" />}
              </button>
              <button 
                onClick={() => toggleItemReadLater(item.id)}
                className={`p-2 bg-zinc-900/80 backdrop-blur rounded-xl border border-zinc-700/30 transition-colors cursor-pointer ${
                  item.readLater ? 'text-amber-400' : 'text-zinc-400 hover:text-white'
                }`}
                title={item.readLater ? "Unflag Read Later" : "Save for Read Later"}
              >
                <Bookmark className={`w-3.5 h-3.5 ${item.readLater ? 'fill-amber-400' : ''}`} />
              </button>
              <button 
                onClick={triggerDirectChat}
                className="p-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl shadow-md cursor-pointer hover:opacity-90 transition-opacity"
                title="Ask AI about this"
              >
                <MessageSquare className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-zinc-100 dark:border-zinc-800 shrink-0 bg-zinc-50/50 dark:bg-zinc-900/10">
          {(['summary', 'transcript', 'manage'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTabInternal(tab)}
              className={`flex-1 py-3 text-xs font-semibold capitalize border-b-2 transition-all cursor-pointer ${
                activeTab === tab
                  ? `${accent.text} ${accent.border} border-current`
                  : 'border-transparent text-zinc-400 dark:text-zinc-500 hover:text-zinc-750 dark:hover:text-zinc-350'
              }`}
            >
              {tab === 'manage' ? 'Organize' : tab}
            </button>
          ))}
        </div>

        {/* Inner Tab contents */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          
          {/* TAP 1: Summary */}
          {activeTab === 'summary' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Cognitive Blueprint</span>
                <span className="text-[10px] font-semibold text-emerald-500 flex items-center gap-1">
                  <BookmarkCheck className="w-3 h-3" /> Fully Synced
                </span>
              </div>
              <div className="prose prose-sm dark:prose-invert max-w-none pt-1">
                {item.summary ? formatSummaryMarkdown(item.summary) : (
                  <p className="text-xs text-zinc-400 italic">No summary points generated.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: Transcript */}
          {activeTab === 'transcript' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Extracted Content Breakdown</span>
                <span className="text-[10px] font-mono text-zinc-500">
                  {item.type === 'video' ? 'Interactive Timeline' : 'Structured Content'}
                </span>
              </div>

              {item.transcript ? (
                <div className="space-y-2 pt-1">
                  {item.transcript.split('\n').map((line, idx) => {
                    const trimmed = line.trim();
                    if (!trimmed) return null;

                    // Support format [00:00] or [Chapter 1]
                    const match = trimmed.match(/^\[(.*?)\](.*)$/);
                    if (match) {
                      const time = match[1];
                      const content = match[2];
                      return (
                        <div key={idx} className="flex gap-3 text-xs p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-100/60 dark:border-zinc-800/40">
                          <span className={`font-mono font-bold shrink-0 ${accent.text}`}>{time}</span>
                          <span className="dark:text-zinc-300 text-zinc-650 font-sans">{content.trim()}</span>
                        </div>
                      );
                    }

                    return (
                      <p key={idx} className="text-xs text-zinc-650 dark:text-zinc-350 leading-relaxed font-sans">{trimmed}</p>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-zinc-400 italic py-4">No content breakdown available.</p>
              )}
            </div>
          )}

          {/* TAB 3: Management Options */}
          {activeTab === 'manage' && (
            <div className="space-y-5">
              
              {/* Plan progress Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold dark:text-zinc-300 text-zinc-700">Learning Progress</span>
                  <span className={`font-mono font-bold ${accent.text}`}>{item.progress}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={item.progress}
                  onChange={(e) => updateItemProgress(item.id, parseInt(e.target.value))}
                  className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  style={{
                    accentColor: accent.accentHex
                  }}
                />
                <div className="flex justify-between text-[10px] text-zinc-450 uppercase font-bold pt-1">
                  <button onClick={() => updateItemProgress(item.id, 0)} className="hover:text-zinc-850">0%</button>
                  <button onClick={() => updateItemProgress(item.id, 50)} className="hover:text-zinc-850">50%</button>
                  <button onClick={() => toggleItemCompleted(item.id)} className="hover:text-zinc-850 font-sans flex items-center gap-1">
                    {item.completed ? 'Completed ✓' : 'Mark Completed ✓'}
                  </button>
                </div>
              </div>

              {/* Read Later option toggle */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/45 border border-zinc-150 dark:border-zinc-800/80">
                <div className="flex items-center gap-2.5 text-left">
                  <Bookmark className={`w-4 h-4 ${item.readLater ? 'text-amber-500 fill-amber-500' : 'text-zinc-400'}`} />
                  <div>
                    <h4 className="text-xs font-bold dark:text-zinc-200 text-zinc-700">Save for Later Consumption</h4>
                    <p className="text-[10px] text-zinc-400">Flag this item to save in your 'Read Later' space.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleItemReadLater(item.id)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] uppercase font-bold tracking-wider transition-all duration-200 cursor-pointer border ${
                    item.readLater 
                      ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' 
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border-transparent hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  {item.readLater ? 'Flagged Later' : 'Flag For Later'}
                </button>
              </div>

              {/* Assign to folder list */}
              <div className="space-y-2 border-t border-zinc-100 dark:border-zinc-800/80 pt-4">
                <span className="text-xs font-bold dark:text-zinc-300 text-zinc-700 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-zinc-400" /> Assign Collection
                </span>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => assignItemToCollection(item.id, undefined)}
                    className={`p-2.5 rounded-xl text-xs border text-center transition-colors cursor-pointer ${
                      !item.collectionId 
                        ? `${accent.text} border-current bg-zinc-50 dark:bg-zinc-900/60 font-bold` 
                        : 'border-zinc-100 dark:border-zinc-800/80 text-zinc-500 hover:bg-zinc-100/40 dark:hover:bg-zinc-900/20'
                    }`}
                  >
                    Unassigned
                  </button>
                  {collections.map((col) => (
                    <button
                      key={col.id}
                      onClick={() => assignItemToCollection(item.id, col.id)}
                      className={`p-2.5 rounded-xl text-xs border text-left transition-colors flex items-center gap-2 cursor-pointer ${
                        item.collectionId === col.id
                          ? 'border-zinc-950 dark:border-zinc-50 text-zinc-950 dark:text-zinc-50 bg-zinc-50 dark:bg-zinc-900/60 font-bold'
                          : 'border-zinc-100 dark:border-zinc-800/80 text-zinc-500 hover:bg-zinc-100/40 dark:hover:bg-zinc-900/20'
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: col.color }} />
                      <span className="truncate">{col.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tags Editor */}
              <div className="space-y-2 border-t border-zinc-100 dark:border-zinc-800/80 pt-4">
                <span className="text-xs font-bold dark:text-zinc-300 text-zinc-700 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-zinc-400" /> Edit Metadata Tags
                </span>
                
                {/* tags wrapper list */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-650 dark:text-zinc-300 font-medium"
                    >
                      #{tag}
                      <button 
                        onClick={() => handleRemoveTag(tag)}
                        className="text-zinc-400 hover:text-red-500 cursor-pointer font-bold text-[10px]"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <form onSubmit={handleAddTag} className="flex gap-2 pt-1.5">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="Add dynamic tag..."
                    className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 bg-zinc-50 dark:text-zinc-100 text-zinc-800 outline-none"
                  />
                  <button 
                    type="submit"
                    className={`px-4.5 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer ${accent.bg}`}
                  >
                    Add
                  </button>
                </form>
              </div>

              {/* Delete button layout */}
              <div className="border-t border-red-500/10 dark:border-red-500/10 pt-4 flex justify-end">
                <button
                  onClick={() => {
                    if (confirm('Are you absolutely sure you want to permanently erase this item from your memory vault?')) {
                      handleDelete();
                      onClose();
                    }
                  }}
                  className="px-4.5 py-3 rounded-2xl border border-red-500/20 text-red-500 hover:bg-red-50 hover:dark:bg-red-950/20 font-bold text-xs flex items-center gap-1.5 cursor-pointer leading-none"
                >
                  <Trash2 className="w-4 h-4" /> Delete Material
                </button>
              </div>

            </div>
          )}

        </div>

        {/* Share Modal Dialog Overlay */}
        {showShareMenu && (
          <div className="absolute inset-0 z-55 flex items-center justify-center p-4 bg-zinc-950/70 backdrop-blur-xs font-sans text-left">
            <div className="w-full max-w-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[24px] p-5.5 shadow-2xl relative space-y-4">
              
              <button 
                onClick={() => setShowShareMenu(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-850 dark:hover:text-zinc-100 cursor-pointer transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-[#7B61FF]">
                  <Share2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-zinc-900 dark:text-zinc-50 tracking-tight leading-none">Share Memory</h3>
                  <p className="text-[10px] text-[#6B7280] font-sans font-bold mt-1.5 block leading-none">Export or copy format references</p>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Unique Active Link</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    readOnly 
                    value={getShareLink()} 
                    className="flex-1 text-[11px] font-mono px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50/50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 outline-none select-all font-bold"
                  />
                  <button 
                    onClick={handleCopyShareLink}
                    className="px-4 py-2 rounded-xl text-xs font-black text-white bg-[#7B61FF] hover:bg-purple-600 shadow-[0_4px_12px_rgba(123,97,255,0.15)] active:scale-95 transition-all cursor-pointer whitespace-nowrap min-w-[85px] flex items-center justify-center border border-transparent"
                  >
                    {shareCopiedType === 'link' ? 'Copied ✓' : 'Copy Link'}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Formatted Insight Snippet</label>
                <textarea 
                  readOnly 
                  value={getShareSnippet()} 
                  rows={5}
                  className="w-full text-[10px] font-sans leading-relaxed p-3 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50/50 dark:bg-zinc-950 text-zinc-650 dark:text-zinc-350 outline-none resize-none select-all font-medium"
                />
                <button 
                  onClick={handleCopyShareSnippet}
                  className="w-full py-2.5 rounded-xl text-xs font-black text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-750 transition-colors cursor-pointer flex items-center justify-center gap-1.5 border border-zinc-200/40 dark:border-zinc-800"
                >
                  {shareCopiedType === 'snippet' ? (
                    <span className="text-emerald-500 font-extrabold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 stroke-[3]" /> Copied Formatted Snippet!
                    </span>
                  ) : (
                    <>
                      <Clipboard className="w-3.5 h-3.5" />
                      <span>Copy Formatted Snippet</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[10px] text-zinc-400 leading-relaxed font-sans text-center px-4">
                Share this with friends, team channels, or saved workspaces.
              </p>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
