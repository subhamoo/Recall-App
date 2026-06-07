import React from 'react';
import { useRecall } from '../context/RecallContext';
import { BaseVaultItem } from '../types';
import { ChevronRight, PlayCircle, Globe, FileText } from 'lucide-react';

interface Props {
  onSelectItem: (item: BaseVaultItem) => void;
}

export const ContinueLearning: React.FC<Props> = ({ onSelectItem }) => {
  const { vaultItems, setActiveTab } = useRecall();

  // Filter items that are currently in-progress
  const learningItems = vaultItems
    .filter(item => item.progress > 0 && item.progress < 100 && !item.completed)
    .sort((a, b) => b.lastAccessed - a.lastAccessed)
    .slice(0, 3);

  if (learningItems.length === 0) {
    return null;
  }

  return (
    <div id="continue-learning" className="w-full space-y-3 text-left font-sans">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black dark:text-zinc-50 text-zinc-900 tracking-tight font-display">
          Continue Learning
        </h3>
        <button 
          onClick={() => setActiveTab('Library')} 
          className="text-xs font-bold text-[#7B61FF] hover:opacity-80 active:scale-95 transition-all flex items-center gap-0.5 cursor-pointer"
        >
          <span>View All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="space-y-3">
        {learningItems.map((item) => {
          // Dynamic category tags or custom secondary traits
          let categoryLabel = 'Resource';
          if (item.tags && item.tags.length > 0) {
            categoryLabel = item.tags[0].charAt(0).toUpperCase() + item.tags[0].slice(1);
          }

          const sourceLabel = item.sourceType === 'youtube' ? 'YouTube' : item.sourceType === 'instagram' ? 'Instagram' : item.sourceType === 'website' ? 'Website' : 'Draft';

          return (
            <button
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="w-full flex items-center justify-between p-3.5 rounded-[18px] bg-white border border-[#ECECEC] shadow-[0_4px_18px_rgba(0,0,0,0.015)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.04)] focus:outline-none transition-all duration-300 text-left group cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0 flex-1">
                {/* Horizontal thumbnail layout with absolute placement */}
                <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-zinc-50 border border-zinc-100 shrink-0">
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Miniature brand icon overlay */}
                  <div className="absolute bottom-1 right-1 p-0.5 bg-black/40 rounded-md backdrop-blur-xs flex items-center justify-center">
                    {item.type === 'video' ? (
                      <PlayCircle className="w-3.5 h-3.5 text-rose-450" />
                    ) : item.type === 'website' ? (
                      <Globe className="w-3.5 h-3.5 text-blue-450" />
                    ) : (
                      <FileText className="w-3.5 h-3.5 text-emerald-450" />
                    )}
                  </div>
                </div>

                <div className="min-w-0 flex-1 pr-2">
                  <h4 className="text-xs font-extrabold text-[#111827] line-clamp-1 leading-tight group-hover:text-[#7B61FF] transition-colors">
                    {item.title}
                  </h4>
                  <span className="text-[10px] text-[#6B7280] font-bold mt-1 block">
                    {sourceLabel} • <span className="text-zinc-400 font-medium">{categoryLabel}</span>
                  </span>

                  {/* Sleek Purple Progress Tracker bar matching specifications */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex-1 h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-300 bg-[#7B61FF]" 
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-extrabold text-[#7B61FF] shrink-0">
                      {item.progress}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Minimalist interactive rounded chevron container */}
              <div className="p-1 px-1.5 rounded-lg bg-zinc-50 text-zinc-450 group-hover:text-[#7B61FF] group-hover:bg-purple-50 shrink-0 transition-all ml-1">
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
