export interface ThemeAccent {
  bg: string;
  badgeBg: string;
  text: string;
  textLight: string;
  border: string;
  borderInteractive: string;
  gradient: string;
  gradientStart: string;
  gradientEnd: string;
  glow: string;
  hoverText: string;
  hoverBg: string;
  accentHex: string;
  secondaryHex: string;
}

export const getAccentClasses = (theme: string): ThemeAccent => {
  switch (theme) {
    case 'blue':
      return {
        bg: 'bg-blue-600',
        badgeBg: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        text: 'text-blue-400',
        textLight: 'text-blue-600',
        border: 'border-blue-500/20',
        borderInteractive: 'focus-within:border-blue-500 focus:border-blue-500',
        gradient: 'from-blue-500 to-indigo-600',
        gradientStart: '#00B4FF',
        gradientEnd: '#004DFF',
        glow: 'shadow-blue-500/20',
        hoverText: 'hover:text-blue-400',
        hoverBg: 'hover:bg-blue-500/10',
        accentHex: '#0088FF',
        secondaryHex: '#00B4FF'
      };
    case 'green':
      return {
        bg: 'bg-emerald-500',
        badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        text: 'text-emerald-400',
        textLight: 'text-emerald-600',
        border: 'border-emerald-500/20',
        borderInteractive: 'focus-within:border-emerald-500 focus:border-emerald-500',
        gradient: 'from-emerald-400 to-teal-600',
        gradientStart: '#00D26A',
        gradientEnd: '#00FF88',
        glow: 'shadow-emerald-500/20',
        hoverText: 'hover:text-emerald-400',
        hoverBg: 'hover:bg-emerald-500/10',
        accentHex: '#10B981',
        secondaryHex: '#00D26A'
      };
    case 'orange':
      return {
        bg: 'bg-orange-500',
        badgeBg: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
        text: 'text-orange-400',
        textLight: 'text-orange-600',
        border: 'border-orange-500/20',
        borderInteractive: 'focus-within:border-orange-500 focus:border-orange-500',
        gradient: 'from-orange-500 to-amber-600',
        gradientStart: '#FF7B00',
        gradientEnd: '#FF9500',
        glow: 'shadow-orange-500/20',
        hoverText: 'hover:text-orange-400',
        hoverBg: 'hover:bg-orange-500/10',
        accentHex: '#F59E0B',
        secondaryHex: '#FF7B00'
      };
    case 'pink':
      return {
        bg: 'bg-pink-500',
        badgeBg: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
        text: 'text-pink-400',
        textLight: 'text-pink-600',
        border: 'border-pink-500/20',
        borderInteractive: 'focus-within:border-pink-500 focus:border-pink-500',
        gradient: 'from-pink-500 to-rose-600',
        gradientStart: '#FF4F9A',
        gradientEnd: '#FF80BF',
        glow: 'shadow-pink-500/20',
        hoverText: 'hover:text-pink-400',
        hoverBg: 'hover:bg-pink-500/10',
        accentHex: '#EC4899',
        secondaryHex: '#FF4F9A'
      };
    case 'purple':
    default:
      return {
        bg: 'bg-purple-600',
        badgeBg: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
        text: 'text-purple-400',
        textLight: 'text-purple-600',
        border: 'border-purple-500/20',
        borderInteractive: 'focus-within:border-purple-500 focus:border-purple-500',
        gradient: 'from-purple-500 to-indigo-600',
        gradientStart: '#7B61FF',
        gradientEnd: '#A855F7',
        glow: 'shadow-purple-500/20',
        hoverText: 'hover:text-purple-400',
        hoverBg: 'hover:bg-purple-500/10',
        accentHex: '#7B61FF',
        secondaryHex: '#A855F7'
      };
  }
};
