import React from 'react';
import { useRecall } from '../context/RecallContext';
import { Youtube, Globe, FileText, ArrowUpRight } from 'lucide-react';

interface AnalyticsProps {
  onSelectType?: (type: 'all' | 'video' | 'website' | 'text') => void;
  activeFilter?: string;
}

export const Analytics: React.FC<AnalyticsProps> = ({ onSelectType, activeFilter }) => {
  const { vaultItems } = useRecall();

  const videoCount = vaultItems.filter(item => item.type === 'video').length;
  const websiteCount = vaultItems.filter(item => item.type === 'website').length;
  const notesCount = vaultItems.filter(item => item.type === 'text').length;

  const cards = [
    {
      id: 'video',
      title: 'Videos',
      count: videoCount,
      icon: Youtube,
      iconBg: 'bg-rose-50 text-rose-500',
      trendBg: 'bg-rose-50 text-rose-500',
      borderColor: 'border-[#ECECEC]'
    },
    {
      id: 'website',
      title: 'Websites',
      count: websiteCount,
      icon: Globe,
      iconBg: 'bg-blue-50 text-blue-500',
      trendBg: 'bg-blue-50 text-[#7B61FF]',
      borderColor: 'border-[#ECECEC]'
    },
    {
      id: 'text',
      title: 'Notes',
      count: notesCount,
      icon: FileText,
      iconBg: 'bg-emerald-50 text-emerald-500',
      trendBg: 'bg-emerald-50 text-emerald-500',
      borderColor: 'border-[#ECECEC]'
    }
  ];

  return (
    <div id="vault-analytics-dashboard" className="w-full space-y-3.5 text-left font-sans">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black dark:text-zinc-50 text-zinc-900 tracking-tight font-display">
          Your Vault
        </h3>
      </div>
      
      <div className="grid grid-cols-3 gap-3">
        {cards.map((card) => {
          const Icon = card.icon;
          const isActive = activeFilter === card.id;

          return (
            <button
              key={card.id}
              onClick={() => onSelectType && onSelectType(isActive ? 'all' : (card.id as any))}
              className={`flex flex-col p-4 bg-white dark:bg-zinc-900 rounded-[20px] border text-left transition-all duration-300 relative cursor-pointer group shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:scale-[1.01] ${
                isActive 
                  ? 'border-[#7B61FF] ring-2 ring-purple-100/40 dark:ring-purple-950/20' 
                  : 'border-[#ECECEC]'
              }`}
            >
              {/* Left Top Float - Red/Blue/Green Core Indicator Icon */}
              <div className="flex justify-between items-center w-full">
                <div className={`p-2 rounded-xl ${card.iconBg} flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Right Top Float - Subtle Premium Trend Circle */}
                <div className={`w-6 h-6 rounded-full ${card.trendBg} flex items-center justify-center shrink-0`}>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
              </div>

              {/* Large styled metrics & subtitle layout */}
              <div className="mt-4">
                <span className="text-2xl font-extrabold tracking-tight dark:text-zinc-50 text-[#111827] font-display">
                  {card.count}
                </span>
                <p className="text-[11px] font-bold tracking-normal mt-0.5 text-[#6B7281]">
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
