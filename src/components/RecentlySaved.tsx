import React from 'react';
import { useRecall } from '../context/RecallContext';
import { getAccentClasses } from '../utils/theme';
import { BaseVaultItem } from '../types';
import { PlayCircle, Globe, FileText, CheckCircle2 } from 'lucide-react';

interface Props {
  onSelectItem: (item: BaseVaultItem) => void;
  filterType?: 'all' | 'video' | 'website' | 'text';
}

export const RecentlySaved: React.FC<Props> = ({ onSelectItem, filterType = 'all' }) => {
  const { vaultItems, user } = useRecall();
  const accent = getAccentClasses(user.colorTheme);

  // Filter & limit to recent 15
  const items = vaultItems
    .filter(item => filterType === 'all' || item.type === filterType)
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 15);

  if (items.length === 0) {
    return (
      <div className="w-full text-center py-8 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
        <p className="text-xs dark:text-zinc-500 text-zinc-400">No items captured in this category yet.</p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider dark:text-zinc-500 text-zinc-400">Recently Saved</h3>
        <button className="text-xs font-semibold dark:text-zinc-450 text-zinc-650">View All</button>
      </div>

      {/* Horizontal scrolling strip on mobile or desktop layout */}
      <div className="flex gap-3.5 overflow-x-auto pb-4 pt-1 snap-x scrollbar-thin">
        {items.map((item) => {
          return (
            <button
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="w-40 shrink-0 text-left snap-start group cursor-pointer focus:outline-none"
            >
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-zinc-150 dark:bg-zinc-850 shadow-sm border border-zinc-100 dark:border-zinc-800">
                {/* Thumbnail */}
                <img
                  src={item.thumbnailUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Processing State Badge or Icon Overlay banner */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Bottom left icon indicating type */}
                <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 text-white">
                  {item.type === 'video' ? (
                    <PlayCircle className="w-4 h-4 text-rose-400 drop-shadow" />
                  ) : item.type === 'website' ? (
                    <Globe className="w-4 h-4 text-amber-400 drop-shadow" />
                  ) : (
                    <FileText className="w-4 h-4 text-emerald-400 drop-shadow" />
                  )}
                </div>

                {/* Completed Checklist Indicator overlay */}
                {item.completed && (
                  <div className="absolute top-2 right-2 p-1 bg-zinc-950/80 rounded-full border border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                )}
              </div>

              {/* Title & tags detail */}
              <div className="mt-2 space-y-0.5">
                <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 line-clamp-2 leading-snug group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                  {item.title}
                </h4>
                
                {/* Render principal tags */}
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1 opacity-75">
                    {item.tags.slice(0, 2).map((tag, i) => (
                      <span key={i} className="text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
