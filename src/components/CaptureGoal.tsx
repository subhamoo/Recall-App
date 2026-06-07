import React, { useState } from 'react';
import { useRecall } from '../context/RecallContext';
import { getAccentClasses } from '../utils/theme';
import { Check, Flame, Trophy, Trash2, Calendar, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const CaptureGoal: React.FC = () => {
  const { vaultItems, user, updateUser } = useRecall();
  const accent = getAccentClasses(user?.colorTheme || 'purple');

  // Load and default target goal
  const dailyGoal = user?.captureGoal || 3;

  // Determine items captured today (local midnight to now)
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const itemsCapturedToday = vaultItems.filter(item => item.createdAt >= startOfDay.getTime());
  const todayCount = itemsCapturedToday.length;

  // Calculate percentage
  const percentage = dailyGoal > 0 ? Math.min(Math.round((todayCount / dailyGoal) * 100), 100) : 0;
  const isGoalAchieved = todayCount >= dailyGoal;

  // SVG parameters for progress ring
  const strokeWidth = 8;
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const handleUpdateGoal = async (newGoal: number) => {
    if (newGoal < 1 || newGoal > 50) return;
    await updateUser({ captureGoal: newGoal });
  };

  return (
    <div id="capture-goal-card" className="w-full bg-white dark:bg-zinc-900/40 border border-zinc-150 dark:border-zinc-800 rounded-3xl p-5 hover:shadow-md transition-shadow relative overflow-hidden text-left">
      {/* Background soft glow when achieved */}
      {isGoalAchieved && (
        <div className="absolute inset-0 bg-emerald-500/[0.02] dark:bg-emerald-500/[0.01] pointer-events-none" />
      )}

      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1 z-10 flex-1">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-zinc-400" />
            <h3 className="text-xs font-semibold uppercase tracking-wider dark:text-zinc-500 text-zinc-400 font-sans">
              Daily Capture goal
            </h3>
          </div>
          
          <div className="mt-1.5">
            <h4 className="text-base font-bold dark:text-zinc-50 text-zinc-900 tracking-tight font-display">
              {isGoalAchieved ? (
                <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                  <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
                  Goal Achieved! ({todayCount}/{dailyGoal})
                </span>
              ) : (
                <span>
                  Capture {dailyGoal - todayCount} more {dailyGoal - todayCount === 1 ? 'item' : 'items'} today
                </span>
              )}
            </h4>
            <p className="text-[10px] text-zinc-450 dark:text-zinc-500 leading-normal font-sans mt-0.5">
              Build a strong learning habit. Save videos, websites, or research notes to automatically log progress here.
            </p>
          </div>

          {/* Goal adjusters */}
          <div className="flex items-center gap-2 pt-2.5">
            <span className="text-[10px] uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-wide">
              Adjust Goal:
            </span>
            <div className="flex items-center gap-1 bg-zinc-55 dark:bg-zinc-800/40 border border-zinc-100 dark:border-zinc-800 rounded-xl p-0.5">
              <button
                onClick={() => handleUpdateGoal(dailyGoal - 1)}
                disabled={dailyGoal <= 1}
                className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                title="Decrease daily goal"
              >
                -
              </button>
              <span className="w-5 text-center text-xs font-extrabold text-zinc-805 dark:text-zinc-150 font-mono">
                {dailyGoal}
              </span>
              <button
                onClick={() => handleUpdateGoal(dailyGoal + 1)}
                disabled={dailyGoal >= 30}
                className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                title="Increase daily goal"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Visual Progress Ring */}
        <div className="relative shrink-0 flex items-center justify-center w-24 h-24">
          <svg className="w-full h-full -rotate-90">
            {/* Background Track ring */}
            <circle
              cx="48"
              cy="48"
              r={radius}
              className="stroke-zinc-100 dark:stroke-zinc-800 fill-none"
              strokeWidth={strokeWidth}
            />
            {/* Active colorful stroke */}
            <motion.circle
              cx="48"
              cy="48"
              r={radius}
              className="fill-none stroke-linecap-round"
              strokeWidth={strokeWidth}
              stroke={isGoalAchieved ? '#10B981' : accent.accentHex}
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: strokeDashoffset }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </svg>
          
          {/* Central numeric display or check circle */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            {isGoalAchieved ? (
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center"
              >
                <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md">
                  <Check className="w-4 h-4 stroke-[3px]" />
                </div>
                <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 mt-1 uppercase tracking-wider">
                   {percentage}%
                </span>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center">
                <span className="text-lg font-black dark:text-zinc-50 text-zinc-900 font-mono leading-none">
                  {percentage}%
                </span>
                <span className="text-[9px] font-semibold text-zinc-400 dark:text-zinc-500 mt-0.5 uppercase tracking-wide">
                  {todayCount} of {dailyGoal}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mini Streak indicator inside the goal card if some progress is made */}
      {todayCount > 0 && (
        <div className="mt-3.5 pt-3 border-t border-zinc-100/75 dark:border-zinc-800/50 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 dark:text-zinc-400 font-sans">
            <Flame className={`w-3.5 h-3.5 ${isGoalAchieved ? 'text-orange-500 animate-pulse' : accent.text}`} />
            <span>Today's additions:</span>
          </div>
          <div className="flex -space-x-1 overflow-hidden">
            {itemsCapturedToday.slice(0, 4).map((item, index) => {
              const typesColors: Record<string, string> = {
                video: 'bg-rose-500 border-white',
                website: 'bg-amber-500 border-white',
                text: 'bg-emerald-500 border-white',
              };
              return (
                <div
                  key={item.id}
                  className={`w-4 h-4 rounded-full border-2 ${typesColors[item.type] || 'bg-purple-500 border-white'} dark:border-zinc-950 flex items-center justify-center`}
                  title={item.title}
                />
              );
            })}
            {itemsCapturedToday.length > 4 && (
              <div className="w-4 h-4 rounded-full bg-zinc-200 dark:bg-zinc-800 border-2 border-white dark:border-zinc-950 flex items-center justify-center text-[7px] font-bold text-zinc-650 dark:text-zinc-400">
                +{itemsCapturedToday.length - 4}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
