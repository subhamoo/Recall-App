import React from 'react';
import { useRecall } from '../context/RecallContext';
import { getAccentClasses } from '../utils/theme';
import { BaseVaultItem } from '../types';
import { PlayCircle, Globe, FileText, CheckCircle2, Bookmark, Lightbulb } from 'lucide-react';

interface Props {
  onSelectItem: (item: BaseVaultItem) => void;
}

export const ReadLater: React.FC<Props> = ({ onSelectItem }) => {
  const { vaultItems, toggleItemReadLater, user } = useRecall();
  const accent = getAccentClasses(user.colorTheme);

  // Filter items flagged as Read Later
  const readLaterItems = vaultItems
    .filter(item => item.readLater === true)
    .sort((a, b) => b.lastAccessed - a.lastAccessed);

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Bookmark className="w-4 h-4 text-amber-500 fill-amber-500/20" />
          <h3 className="text-xs font-bold uppercase tracking-wider dark:text-zinc-400 text-zinc-500">Read Later</h3>
        </div>
        <span className="text-[10px] font-semibold dark:text-zinc-500 text-zinc-450 uppercase">
          {readLaterItems.length} Saved
        </span>
      </div>

      {readLaterItems.length === 0 ? (
        <div className="p-4.5 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-900/10 text-left space-y-2">
          <div className="flex items-center gap-1.5 text-zinc-450 dark:text-zinc-550">
            <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="text-[11px] font-bold uppercase tracking-wider">Queue Future Consumption</span>
          </div>
          <p className="text-[11px] dark:text-zinc-550 text-zinc-500 leading-relaxed font-sans">
            Nothing queued here yet! Bookmark items of interest in your <strong className="font-semibold text-zinc-700 dark:text-zinc-300">Knowledge vault</strong> to save for future reading.
          </p>
        </div>
      ) : (
        /* Horizontal scrolling strip */
        <div className="flex gap-3.5 overflow-x-auto pb-4 pt-1 snap-x scrollbar-thin">
          {readLaterItems.map((item) => {
            return (
              <div
                key={item.id}
                className="w-40 shrink-0 select-none snap-start group relative"
              >
                <button
                  onClick={() => onSelectItem(item)}
                  className="w-full text-left cursor-pointer focus:outline-none"
                >
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-zinc-150 dark:bg-zinc-850 shadow-sm border border-zinc-100 dark:border-zinc-800">
                    {/* Thumbnail */}
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Bottom left source/type indicator */}
                    <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 text-white">
                      {item.type === 'video' ? (
                        <PlayCircle className="w-4 h-4 text-rose-400 drop-shadow" />
                      ) : item.type === 'website' ? (
                        <Globe className="w-4 h-4 text-amber-400 drop-shadow" />
                      ) : (
                        <FileText className="w-4 h-4 text-emerald-400 drop-shadow" />
                      )}
                    </div>

                    {/* Checkbox overlay if completed */}
                    {item.completed && (
                      <div className="absolute top-2 right-10 p-1 bg-zinc-950/80 rounded-full border border-emerald-500/30">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      </div>
                    )}
                  </div>
                </button>

                {/* Instant toggle action right on the card top-right corner to unflag easily */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleItemReadLater(item.id);
                  }}
                  className="absolute top-2 right-2 p-1.5 bg-zinc-950/85 backdrop-blur dark:bg-zinc-900/90 rounded-full border border-zinc-800 text-amber-500 hover:text-white transition-colors cursor-pointer z-10"
                  title="Remove from Read Later"
                >
                  <Bookmark className="w-3.5 h-3.5 fill-amber-500 text-amber-500 group-hover:scale-110 transition-transform" />
                </button>

                {/* Title & tags detail */}
                <button
                  onClick={() => onSelectItem(item)}
                  className="w-full text-left mt-2 space-y-0.5 cursor-pointer block"
                >
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 line-clamp-2 leading-snug group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                    {item.title}
                  </h4>
                  
                  {/* Tags */}
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1 opacity-75">
                      {item.tags.slice(0, 2).map((tag, i) => (
                        <span key={i} className="text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
