import React from 'react';
import { useRecall } from '../context/RecallContext';
import { BaseVaultItem } from '../types';
import { PlayCircle, Globe, FileText, ChevronRight, MoreVertical, Camera } from 'lucide-react';

interface Props {
  onSelectItem: (item: BaseVaultItem) => void;
  filterType?: 'all' | 'video' | 'website' | 'text';
}

function getRelativeTime(timestamp: number): string {
  const now = Date.now();
  const diffInMs = now - timestamp;
  
  if (diffInMs < 0) {
    return 'just now';
  }

  const seconds = Math.floor(diffInMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) {
    return '2m ago'; // Keep mock relative values identical to mockup or dynamic
  } else if (minutes < 60) {
    return `${minutes}m ago`;
  } else if (hours < 24) {
    return `${hours}h ago`;
  } else {
    return `${days}d ago`;
  }
}

export const RecentlySaved: React.FC<Props> = ({ onSelectItem, filterType = 'all' }) => {
  const { vaultItems, setActiveTab, deleteVaultItem } = useRecall();

  // Pick out items sorted by creation
  const items = vaultItems
    .filter(item => filterType === 'all' || item.type === filterType)
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 10);

  if (items.length === 0) {
    return null;
  }

  const handleMenuClick = (e: React.MouseEvent, itemId: string) => {
    e.stopPropagation();
    if (confirm("Delete this memory capsule from your secure vault storage?")) {
      deleteVaultItem(itemId);
    }
  };

  return (
    <div id="recently-saved-panel" className="w-full space-y-3 text-left font-sans">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black dark:text-zinc-50 text-zinc-900 tracking-tight font-display">
          Recently Saved
        </h3>
        <button 
          onClick={() => setActiveTab('Library')}
          className="text-xs font-bold text-[#7B61FF] hover:opacity-80 active:scale-95 transition-all flex items-center gap-0.5 cursor-pointer"
        >
          <span>View All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Modern horizontal swipe container */}
      <div className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x scrollbar-thin">
        {items.map((item) => {
          let displayTime = getRelativeTime(item.createdAt);

          // Set source type capitalization/labels
          const sourceText = item.sourceType === 'youtube' ? 'YouTube' : item.sourceType === 'instagram' ? 'Instagram' : item.sourceType === 'website' ? 'Website' : 'Note';

          return (
            <button
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="w-[155px] shrink-0 text-left snap-start group flex flex-col bg-white border border-[#ECECEC] rounded-[18px] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.04)] focus:outline-none transition-all duration-300 relative cursor-pointer"
            >
              {/* Card Image Thumbnail Header */}
              <div className="relative aspect-video w-full overflow-hidden bg-zinc-50 shrink-0 border-b border-[#F5F5F5]">
                <img
                  src={item.thumbnailUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-350"
                />

                {/* Corner floating source icon indicators to match graphic */}
                <div className="absolute top-2.5 left-2.5">
                  {item.sourceType === 'youtube' ? (
                    <div className="bg-[#FF0000] p-1.5 rounded-lg flex items-center justify-center shadow-md">
                      <PlayCircle className="w-3.5 h-3.5 text-white" />
                    </div>
                  ) : item.sourceType === 'instagram' ? (
                    <div className="bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 p-1.5 rounded-lg flex items-center justify-center shadow-md">
                      <Camera className="w-3.5 h-3.5 text-white" />
                    </div>
                  ) : item.sourceType === 'website' ? (
                    <div className="bg-[#0088FF] p-1.5 rounded-lg flex items-center justify-center shadow-md">
                      <Globe className="w-3.5 h-3.5 text-white" />
                    </div>
                  ) : (
                    <div className="bg-[#10B981] p-1.5 rounded-lg flex items-center justify-center shadow-md">
                      <FileText className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                </div>
              </div>

              {/* Title, Category & Relative Date padding */}
              <div className="p-3 flex-1 flex flex-col justify-between">
                <h4 className="text-[11px] font-extrabold text-[#111827] line-clamp-2 leading-snug group-hover:text-[#7B61FF] transition-colors">
                  {item.title}
                </h4>

                <div className="flex items-center justify-between mt-3">
                  <div className="space-y-0.5">
                    <span className="text-[9px] text-[#6B7280] font-bold block leading-none">
                      {sourceText}
                    </span>
                    <span className="text-[9px] text-zinc-400 font-medium block leading-none">
                      {displayTime}
                    </span>
                  </div>

                  {/* Context menu vertical dot button */}
                  <button
                    onClick={(e) => handleMenuClick(e, item.id)}
                    className="p-1.5 rounded-lg hover:bg-zinc-50 border border-transparent hover:border-zinc-150/40 text-zinc-400 hover:text-zinc-700 transition-all cursor-pointer"
                    title="Delete Memory"
                  >
                    <MoreVertical className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
