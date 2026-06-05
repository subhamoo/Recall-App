import React from 'react';
import { useRecall } from '../context/RecallContext';
import { getAccentClasses } from '../utils/theme';
import { BaseVaultItem } from '../types';
import { Play, BookOpen, FileText, ChevronRight } from 'lucide-react';

interface Props {
  onSelectItem: (item: BaseVaultItem) => void;
}

export const ContinueLearning: React.FC<Props> = ({ onSelectItem }) => {
  const { vaultItems, user } = useRecall();
  const accent = getAccentClasses(user.colorTheme);

  // Retrieve incomplete items that have some progress (> 0 and < 100), or sorted by last accessed
  const learningItems = vaultItems
    .filter(item => !item.completed && item.progress > 0)
    .sort((a, b) => b.lastAccessed - a.lastAccessed)
    .slice(0, 3);

  if (learningItems.length === 0) {
    // If none are in progress, fallback to show the top items in the archive that are not completed
    const uncompleted = vaultItems.filter(i => !i.completed).slice(0, 2);
    if (uncompleted.length > 0) {
      learningItems.push(...uncompleted);
    } else {
      return null;
    }
  }

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider dark:text-zinc-500 text-zinc-400">Continue Learning</h3>
        <button 
          onClick={() => {}} 
          className="text-xs font-semibold flex items-center gap-0.5 dark:text-zinc-450 text-zinc-650"
        >
          <span>View All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="space-y-2.5">
        {learningItems.map((item) => {
          // Circular progress dimensions
          const radius = 18;
          const strokeWidth = 3.5;
          const circumference = 2 * Math.PI * radius;
          const strokeDashoffset = circumference - (item.progress / 100) * circumference;

          return (
            <button
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-zinc-100 dark:border-zinc-800/60 dark:bg-zinc-900/40 bg-white hover:bg-zinc-50/50 dark:hover:bg-zinc-900/60 transition-all duration-200 text-left group cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                {/* Visual Thumbnail */}
                <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-850 shrink-0">
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                    {item.type === 'video' ? (
                      <Play className="w-4 h-4 text-white drop-shadow-md" />
                    ) : item.type === 'website' ? (
                      <BookOpen className="w-4 h-4 text-white drop-shadow-md" />
                    ) : (
                      <FileText className="w-4 h-4 text-white drop-shadow-md" />
                    )}
                  </div>
                </div>

                <div className="min-w-0">
                  <h4 className="text-xs font-bold dark:text-zinc-50 text-zinc-800 line-clamp-1 font-sans">
                    {item.title}
                  </h4>
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 mt-1 block">
                    {item.sourceType === 'youtube' ? 'YouTube' : item.sourceType === 'instagram' ? 'Instagram' : item.sourceType === 'website' ? 'Website' : 'Text Note'}
                  </span>
                  {/* Miniature linear progress tracker for extra density */}
                  <div className="w-24 h-1 bg-zinc-100 dark:bg-zinc-800 rounded-full mt-2 overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${accent.gradient}`} 
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Ring progress widget */}
              <div className="flex items-center gap-3 shrink-0 pl-1">
                <div className="relative flex items-center justify-center h-12 w-12 shrink-0">
                  <svg className="w-12 h-12 transform -rotate-90">
                    <circle
                      cx="24"
                      cy="24"
                      r={radius}
                      className="text-zinc-100 dark:text-zinc-800"
                      strokeWidth={strokeWidth}
                      stroke="currentColor"
                      fill="transparent"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r={radius}
                      strokeWidth={strokeWidth}
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      stroke={accent.accentHex}
                      fill="transparent"
                    />
                  </svg>
                  <span className="absolute text-[10px] font-bold dark:text-zinc-200 text-zinc-700">
                    {item.progress}%
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
