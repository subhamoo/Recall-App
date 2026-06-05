import React from 'react';
import { useRecall } from '../context/RecallContext';
import { getAccentClasses } from '../utils/theme';
import { PlayCircle, Globe, FileText, TrendingUp, Sparkles } from 'lucide-react';

interface AnalyticsProps {
  onSelectType?: (type: 'all' | 'video' | 'website' | 'text') => void;
  activeFilter?: string;
}

export const Analytics: React.FC<AnalyticsProps> = ({ onSelectType, activeFilter }) => {
  const { vaultItems, user } = useRecall();
  const accent = getAccentClasses(user.colorTheme);

  // Derive counts dynamically
  const videoCount = vaultItems.filter(item => item.type === 'video').length;
  const webCount = vaultItems.filter(item => item.type === 'website').length;
  const textCount = vaultItems.filter(item => item.type === 'text').length;
  const totalCount = vaultItems.length;

  const cards = [
    {
      id: 'video',
      title: 'Videos',
      count: videoCount,
      icon: PlayCircle,
      color: 'from-rose-500 to-pink-600 dark:from-rose-500/10 dark:to-pink-500/5',
      glow: 'shadow-rose-500/15',
      iconColor: 'text-rose-500 dark:text-rose-400',
      borderColor: 'border-rose-500/10 dark:border-rose-500/20'
    },
    {
      id: 'website',
      title: 'Webs',
      count: webCount,
      icon: Globe,
      color: 'from-amber-500 to-orange-600 dark:from-amber-500/10 dark:to-orange-500/5',
      glow: 'shadow-orange-500/15',
      iconColor: 'text-amber-500 dark:text-amber-400',
      borderColor: 'border-amber-500/10 dark:border-amber-500/20'
    },
    {
      id: 'text',
      title: 'Texts',
      count: textCount,
      icon: FileText,
      color: 'from-emerald-500 to-teal-600 dark:from-emerald-500/10 dark:to-emerald-500/5',
      glow: 'shadow-emerald-500/15',
      iconColor: 'text-emerald-500 dark:text-emerald-400',
      borderColor: 'border-emerald-500/10 dark:border-emerald-500/20'
    }
  ];

  return (
    <div className="w-full space-y-3.5">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider dark:text-zinc-500 text-zinc-400">Vault Composition</h3>
        <div className="flex items-center gap-1.5 text-xs font-medium dark:text-zinc-400 text-zinc-600 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1 rounded-full">
          <TrendingUp className="w-3 h-3 text-emerald-500" />
          <span>{totalCount} Total Items</span>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-3">
        {cards.map((card) => {
          const Icon = card.icon;
          const isActive = activeFilter === card.id;

          return (
            <button
              key={card.id}
              onClick={() => onSelectType && onSelectType(isActive ? 'all' : (card.id as any))}
              className={`group flex flex-col p-4.5 rounded-2xl border text-left transition-all duration-300 relative cursor-pointer ${
                isActive 
                  ? 'ring-2 dark:ring-zinc-200 ring-zinc-950 scale-[1.02] bg-zinc-100 dark:bg-zinc-850' 
                  : 'bg-white dark:bg-zinc-900/40 hover:scale-[1.01]'
              } ${card.borderColor} ${card.glow} hover:shadow-md`}
            >
              {/* Visual mini-spark corner badge */}
              {card.count > 0 && (
                <span className={`absolute right-3.5 top-3.5 flex h-2 w-2 rounded-full ${card.id === 'video' ? 'bg-rose-500' : card.id === 'website' ? 'bg-amber-500' : 'bg-emerald-500'} dark:opacity-75`} />
              )}
              
              <div className="flex items-center gap-2">
                <div className={`p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-100 dark:border-zinc-800 group-hover:scale-110 transition-transform ${card.iconColor}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-4">
                <span className="text-2xl font-bold tracking-tight dark:text-zinc-50 text-zinc-90) font-display">
                  {card.count}
                </span>
                <p className="text-[11px] font-semibold tracking-wide uppercase mt-0.5 dark:text-zinc-500 text-zinc-400">
                  {card.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
