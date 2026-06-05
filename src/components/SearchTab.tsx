import React, { useState, useMemo } from 'react';
import { useRecall } from '../context/RecallContext';
import { getAccentClasses } from '../utils/theme';
import { BaseVaultItem } from '../types';
import { Search, Sparkles, SlidersHorizontal, Calendar, ArrowUpDown, Tag } from 'lucide-react';

interface Props {
  onSelectItem: (item: BaseVaultItem) => void;
}

export const SearchTab: React.FC<Props> = ({ onSelectItem }) => {
  const { vaultItems, user } = useRecall();
  const [query, setQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'All' | 'video' | 'website' | 'text'>('All');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest' | 'alphabetical'>('newest');
  
  const accent = getAccentClasses(user.colorTheme);

  const filteredItems = useMemo(() => {
    let result = [...vaultItems];

    // Filter by type
    if (selectedType !== 'All') {
      result = result.filter(item => item.type === selectedType);
    }

    // Filter by text search query
    if (query.trim()) {
      const q = query.toLowerCase().trim();
      result = result.filter(item => {
        return (
          item.title.toLowerCase().includes(q) ||
          (item.summary && item.summary.toLowerCase().includes(q)) ||
          (item.transcript && item.transcript.toLowerCase().includes(q)) ||
          item.tags.some(t => t.toLowerCase().includes(q))
        );
      });
    }

    // Sort order
    if (sortOrder === 'newest') {
      result.sort((a, b) => b.createdAt - a.createdAt);
    } else if (sortOrder === 'oldest') {
      result.sort((a, b) => a.createdAt - b.createdAt);
    } else if (sortOrder === 'alphabetical') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [vaultItems, query, selectedType, sortOrder]);

  return (
    <div className="w-full space-y-4">
      {/* Search Header */}
      <div>
        <h2 className="text-xl font-bold dark:text-zinc-50 text-zinc-900 font-display">Global Vault Search</h2>
        <p className="text-xs dark:text-zinc-500 text-zinc-500 mt-0.5">Explore deep knowledge matching keywords, tags, summaries, and transcripts.</p>
      </div>

      {/* Input bar */}
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search videos, tag definitions, transcripts, RAG summaries..."
          className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 bg-white shadow-sm dark:text-zinc-100 text-zinc-800 placeholder-zinc-400 dark:placeholder-zinc-500 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500/20"
        />
        <div className="absolute left-4 top-3.5 text-zinc-405">
          <Search className="w-4.5 h-4.5 text-zinc-400" />
        </div>
      </div>

      {/* Quick Type Filter & Sorter controls */}
      <div className="flex flex-col gap-3 p-4 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/20 border border-zinc-100 dark:border-zinc-800/80">
        <div className="flex flex-wrap items-center justify-between gap-y-2">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-none">
            {(['All', 'video', 'website', 'text'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all ${
                  selectedType === type
                    ? `${accent.bg} text-white shadow-sm`
                    : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                }`}
              >
                {type === 'All' ? 'All' : type === 'video' ? 'Videos' : type === 'website' ? 'Webs' : 'Texts'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400" />
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as any)}
              className="text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-2.5 py-1.5 text-zinc-550 dark:text-zinc-300 outline-none select-none cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="alphabetical">Alphanumerical</option>
            </select>
          </div>
        </div>
      </div>

      {/* Query results count */}
      <div className="flex items-center justify-between text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest px-1">
        <span>Search Results</span>
        <span>{filteredItems.length} Match{filteredItems.length !== 1 && 'es'}</span>
      </div>

      {/* Render list of filtered results */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-2.5">
          {filteredItems.map((item) => {
            return (
              <button
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="w-full text-left p-4 rounded-2xl dark:bg-zinc-900/40 bg-white border border-zinc-150 dark:border-zinc-800/80 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 hover:-translate-y-[1px] transition-all duration-200 flex flex-col gap-2 cursor-pointer"
              >
                <div className="flex justify-between items-start w-full gap-2">
                  <div className="space-y-0.5">
                    <span className="text-[9px] uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-wider">
                      {item.sourceType === 'youtube' ? 'YouTube' : item.sourceType === 'instagram' ? 'Instagram' : item.sourceType === 'website' ? 'Website' : 'Plain Text'}
                    </span>
                    <h4 className="text-xs font-bold dark:text-zinc-150 text-zinc-800 leading-snug line-clamp-2 pr-2">
                      {item.title}
                    </h4>
                  </div>

                  {/* Thumbnail snippet */}
                  <div className="relative w-15 h-11 rounded-lg overflow-hidden shrink-0 border border-zinc-100 dark:border-zinc-800 bg-zinc-100">
                    <img 
                      src={item.thumbnailUrl} 
                      alt="" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                </div>

                {/* Highlight summary matching query keywords */}
                {item.summary && (
                  <p className="text-[11px] text-zinc-450 dark:text-zinc-400 line-clamp-2 border-l border-zinc-200 dark:border-zinc-800/80 pl-2 mt-0.5 select-none text-justify">
                    {item.summary.replace(/[#*`_\[\]]/g, '')}
                  </p>
                )}

                {/* Dynamic tag badges */}
                {item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1 opacity-80">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md dark:bg-zinc-800 bg-zinc-100 font-medium text-zinc-400 dark:text-zinc-500">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl flex flex-col items-center justify-center gap-1">
          <SlidersHorizontal className="w-6 h-6 text-zinc-300 dark:text-zinc-700" />
          <h4 className="text-xs font-bold dark:text-zinc-400 text-zinc-650 mt-2">No Matching Vault Content</h4>
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500">Try searching for other tags, or capture new items using the dashboard save bar.</p>
        </div>
      )}
    </div>
  );
};
