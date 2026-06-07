import React, { useState } from 'react';
import { useRecall } from '../context/RecallContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Save, MessageCircle, Play, Link2, Globe, FileText, CheckCircle2, ChevronRight, LogIn, Mail, Info, Shield, HelpCircle
} from 'lucide-react';

// Highly elegant authentic Google logo component
const GoogleIcon = () => (
  <svg className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
);

// Framer motion easing curve
const premiumEasing = [0.16, 1, 0.3, 1];

export const Onboarding: React.FC = () => {
  const { loginWithGoogle, loginAnonymouslyWithEmail } = useRecall();
  const [emailInput, setEmailInput] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getCleanErrorMessage = (err: any): string => {
    const msg = err?.message || String(err);
    const code = err?.code || '';
    
    if (
      code === 'auth/popup-blocked' || 
      code === 'auth/iframe-directory-not-found' ||
      code === 'auth/popup-closed-by-user' ||
      msg.includes('popup') || 
      msg.includes('iframe') || 
      msg.includes('cancelled') || 
      msg.includes('closed by user')
    ) {
      return "Google Sign-In was blocked or cancelled. Because this app is running in a sandbox preview iframe, you can: (1) sign in anonymously using 'Continue with Email' below, or (2) click the square arrow icon in the preview header above to open the app in a new tab where Google Sign-In is fully supported!";
    }
    return msg;
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      await loginWithGoogle();
    } catch (err: any) {
      setError(getCleanErrorMessage(err));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const name = nameInput.trim() || emailInput.split('@')[0];
      await loginAnonymouslyWithEmail(name, emailInput);
    } catch (err: any) {
      setError(getCleanErrorMessage(err));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] text-[#FFFFFF] font-sans overflow-y-auto relative selection:bg-purple-500/30 selection:text-white">
      
      {/* Glow Ambient Orbs in Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[650px] overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{
            scale: [1, 1.1, 0.95, 1],
            opacity: [0.15, 0.22, 0.12, 0.15],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[-10%] left-[8%] w-[420px] h-[420px] bg-[#7B61FF]/20 rounded-full blur-[90px]" 
        />
        <motion.div 
          animate={{
            scale: [1, 0.9, 1.05, 1],
            opacity: [0.1, 0.15, 0.08, 0.1],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5
          }}
          className="absolute top-[25%] right-[-15%] w-[320px] h-[320px] bg-[#A855F7]/15 rounded-full blur-[80px]" 
        />
        <div className="absolute top-[45%] left-[15%] w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[70px]" />
      </div>

      {/* Main onboarding viewport (Android-first centered stack) */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.12,
              delayChildren: 0.05
            }
          }
        }}
        className="w-full max-w-md mx-auto relative z-10 px-6 pt-10 pb-16 space-y-9 flex flex-col justify-start"
      >
        
        {/* BRANDING LOGO & TYPE */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: -20 },
            visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
          }}
          className="flex flex-col items-center text-center space-y-3 pt-4 select-none"
        >
          {/* Glowing Animated Spark Launcher Container (size 72) */}
          <div className="relative group">
            <div className="absolute inset-0 rounded-[22px] bg-gradient-to-tr from-[#7B61FF] via-purple-600 to-[#A855F7] opacity-60 blur-md group-hover:opacity-80 transition-opacity duration-300" />
            <motion.div 
              whileHover={{ rotate: 12, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-[72px] h-[72px] rounded-[22px] bg-gradient-to-tr from-[#7B61FF] to-[#A855F7] p-[1.5px] shadow-2xl transition-all duration-300 transform rotate-3"
            >
              <div className="w-full h-full bg-[#0F172A] rounded-[21px] flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-white drop-shadow-[0_0_8px_rgba(123,97,255,0.7)]" />
              </div>
            </motion.div>
          </div>

          <div className="space-y-0.5">
            <h1 className="text-[34px] font-[800] tracking-tight bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent leading-none">
              Recall
            </h1>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8] block">Your AI Second Brain</span>
          </div>
        </motion.div>

        {/* HERO HEADER */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 15 },
            visible: { opacity: 1, y: 0, transition: { ease: premiumEasing, duration: 0.8 } }
          }}
          className="text-center space-y-3.5 px-1"
        >
          <h2 className="text-3xl font-extrabold tracking-tight leading-[1.15] text-white">
            Your Second Brain <br />
            <span className="bg-gradient-to-r from-[#7B61FF] via-[#9073FF] to-[#A855F7] bg-clip-text text-transparent">
              for Everything
            </span>
          </h2>
          <p className="text-xs text-[#94A3B8] leading-relaxed max-w-[95%] mx-auto font-sans font-medium text-center">
            Save videos, websites, articles, and notes. Recall AI automatically organizes everything and helps you remember what matters.
          </p>
        </motion.div>

        {/* ILLUSTRATION: Interactive 3D Cosmic Memory Core */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, scale: 0.9 },
            visible: { opacity: 1, scale: 1, transition: { ease: premiumEasing, duration: 1 } }
          }}
          className="relative w-full h-64 flex items-center justify-center select-none"
        >
          {/* Background Ambient Radial Purple Flare */}
          <div className="absolute w-48 h-48 bg-gradient-to-r from-[#7B61FF]/15 to-[#A855F7]/15 rounded-full blur-[40px] pointer-events-none" />

          {/* Central Neural Orb with breathing breathing pulse effect */}
          <motion.div 
            animate={{
              y: [0, -8, 0],
              boxShadow: [
                "0 0 35px rgba(123,97,255,0.35)",
                "0 0 55px rgba(168,85,247,0.55)",
                "0 0 35px rgba(123,97,255,0.35)",
              ]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-28 h-28 rounded-full bg-gradient-to-tr from-[#7B61FF]/50 to-[#A855F7]/40 p-[1.5px] flex items-center justify-center border border-[#7B61FF]/30 backdrop-blur-xl z-20"
          >
            <div className="w-full h-full rounded-full bg-[#050816]/90 flex items-center justify-center relative overflow-hidden">
              {/* Internal abstract grid / particles effect */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(123,97,255,0.15)_0%,transparent_70%)]" />
              <motion.div 
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="w-8 h-8 rounded-full bg-gradient-to-r from-[#7B61FF] to-[#A855F7] animate-ping opacity-35 absolute" 
              />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-full border border-dashed border-[#7B61FF]/40 absolute" 
              />
              <div className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-tr from-[#7B61FF] to-[#A855F7] opacity-60 flex items-center justify-center blur-[0.5px]">
                <Sparkles className="w-5 h-5 text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.6)]" />
              </div>
            </div>
          </motion.div>

          {/* Orbit Rings spinning on multiple axes */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute w-44 h-44 rounded-full border border-dashed border-[#7B61FF]/15 pointer-events-none" 
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute w-56 h-32 rounded-full border border-zinc-700/20 rotate-45 pointer-events-none" 
          />
          <div className="absolute w-32 h-56 rounded-full border border-purple-500/5 -rotate-45 pointer-events-none" />

          {/* Floating content nodes with looping micro-floats (incorporates the requested types) */}
          
          {/* 1. Video (Play icon) */}
          <motion.div 
            animate={{ y: [0, -10, 0], x: [0, 4, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-6 left-12 p-2.5 rounded-xl bg-[#0F172A]/90 border border-rose-500/25 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.18)] flex items-center justify-center cursor-help"
            title="Video Storage"
          >
            <Play className="w-4 h-4" />
          </motion.div>

          {/* 2. Link/Web (Link icon) */}
          <motion.div 
            animate={{ y: [-4, 6, -4], x: [0, -3, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-8 right-12 p-2.5 rounded-xl bg-[#0F172A]/90 border border-amber-500/25 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.18)] flex items-center justify-center cursor-help"
            title="Sleek Links"
          >
            <Link2 className="w-4 h-4" />
          </motion.div>

          {/* 3. Website (Globe icon) */}
          <motion.div 
            animate={{ y: [6, -6, 6], x: [0, 5, 0] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-6 right-14 p-2.5 rounded-xl bg-[#0F172A]/90 border border-[#7B61FF]/30 text-[#7B61FF] shadow-[0_0_15px_rgba(123,97,255,0.22)] flex items-center justify-center cursor-help"
            title="Portals Saved"
          >
            <Globe className="w-4 h-4" />
          </motion.div>

          {/* 4. Document / Text (FileText icon) */}
          <motion.div 
            animate={{ y: [-8, 4, -8], x: [0, -4, 0] }}
            transition={{ duration: 5.1, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            className="absolute bottom-10 left-10 p-2.5 rounded-xl bg-[#0F172A]/90 border border-emerald-500/25 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.18)] flex items-center justify-center cursor-help"
            title="Documents Parsing"
          >
            <FileText className="w-4 h-4" />
          </motion.div>

          {/* 5. Chat Indicator (MessageCircle icon) */}
          <motion.div 
            animate={{ x: [0, 8, 0], y: [-3, 5, -3] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-[#0F172A]/90 border border-[#A855F7]/30 text-[#A855F7] shadow-[0_0_15px_rgba(168,85,247,0.25)] flex items-center justify-center cursor-help"
            title="AI Knowledge Dialogue"
          >
            <MessageCircle className="w-4 h-4" />
          </motion.div>

          {/* 6. Text Note (ChevronRight indicator icon to represent text flow) */}
          <motion.div 
            animate={{ scale: [0.95, 1.05, 0.95], y: [-5, 5, -5] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-[#0F172A]/90 border border-cyan-500/25 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.18)] flex items-center justify-center cursor-help"
            title="AI Text Notes"
          >
            <Sparkles className="w-3.5 h-3.5" />
          </motion.div>
        </motion.div>

        {/* SOCIAL PROOF STATS */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 15 },
            visible: { opacity: 1, y: 0, transition: { ease: premiumEasing, duration: 0.7 } }
          }}
          className="p-4 rounded-2xl bg-[#0F172A]/70 border border-zinc-800/50 shadow-xl text-center select-none backdrop-blur-md"
        >
          <div className="grid grid-cols-3 divide-x divide-zinc-800/80">
            <div className="px-1">
              <span className="text-base font-extrabold tracking-tight text-white block">Unlimited</span>
              <span className="text-[9px] font-bold tracking-wider text-[#94A3B8] uppercase mt-1 block">Videos</span>
            </div>
            <div className="px-1">
              <span className="text-base font-extrabold tracking-tight text-white block">Unlimited</span>
              <span className="text-[9px] font-bold tracking-wider text-[#94A3B8] uppercase mt-1 block">Websites</span>
            </div>
            <div className="px-1">
              <span className="text-base font-extrabold tracking-tight text-white block">Unlimited</span>
              <span className="text-[9px] font-bold tracking-wider text-[#94A3B8] uppercase mt-1 block">Notes</span>
            </div>
          </div>
        </motion.div>

        {/* FEATURE CARDS (Detailed Bento Items) */}
        <div className="space-y-3">
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest pl-1 block">Value Focus</span>
          
          <div className="space-y-2.5">
            {/* Feature 1 — Save Anything */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, x: -15 },
                visible: { opacity: 1, x: 0, transition: { ease: premiumEasing, duration: 0.6 } }
              }}
              className="p-4 rounded-2xl bg-[#0F172A]/30 border border-zinc-800/40 flex gap-4 hover:border-[#7B61FF]/30 hover:bg-[#0F172A]/50 transition-all duration-300 group"
            >
              <div className="p-2.5 rounded-xl bg-[#7B61FF]/10 text-[#7B61FF] shrink-0 border border-[#7B61FF]/15 h-10 w-10 flex items-center justify-center mt-0.5 group-hover:bg-[#7B61FF]/20 transition-colors">
                <Save className="w-5 h-5 group-hover:scale-105 transition-transform" />
              </div>
              <div className="space-y-0.5 text-left">
                <h4 className="text-xs font-bold text-white tracking-wide group-hover:text-[#7B61FF] transition-colors">Save Anything</h4>
                <p className="text-xs text-[#94A3B8] leading-normal font-sans font-medium">Videos, websites, notes, articles and more.</p>
              </div>
            </motion.div>

            {/* Feature 2 — AI Understands */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, x: -15 },
                visible: { opacity: 1, x: 0, transition: { ease: premiumEasing, duration: 0.6 } }
              }}
              className="p-4 rounded-2xl bg-[#0F172A]/30 border border-zinc-800/40 flex gap-4 hover:border-[#A855F7]/30 hover:bg-[#0F172A]/50 transition-all duration-300 group"
            >
              <div className="p-2.5 rounded-xl bg-[#A855F7]/10 text-[#A855F7] shrink-0 border border-[#A855F7]/15 h-10 w-10 flex items-center justify-center mt-0.5 group-hover:bg-[#A855F7]/20 transition-colors">
                <Sparkles className="w-5 h-5 group-hover:scale-105 transition-transform" />
              </div>
              <div className="space-y-0.5 text-left">
                <h4 className="text-xs font-bold text-white tracking-wide group-hover:text-[#A855F7] transition-colors">AI Understands</h4>
                <p className="text-xs text-[#94A3B8] leading-normal font-sans font-medium">Automatically extracts titles, summaries, transcripts and insights.</p>
              </div>
            </motion.div>

            {/* Feature 3 — Chat With Knowledge */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, x: -15 },
                visible: { opacity: 1, x: 0, transition: { ease: premiumEasing, duration: 0.6 } }
              }}
              className="p-4 rounded-2xl bg-[#0F172A]/30 border border-zinc-800/40 flex gap-4 hover:border-cyan-500/30 hover:bg-[#0F172A]/50 transition-all duration-300 group"
            >
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0 border border-cyan-500/15 h-10 w-10 flex items-center justify-center mt-0.5 group-hover:bg-cyan-500/20 transition-colors">
                <MessageCircle className="w-5 h-5 group-hover:scale-105 transition-transform" />
              </div>
              <div className="space-y-0.5 text-left">
                <h4 className="text-xs font-bold text-white tracking-wide group-hover:text-cyan-400 transition-colors">Chat With Knowledge</h4>
                <p className="text-xs text-[#94A3B8] leading-normal font-sans font-medium">Ask questions about anything you've ever saved.</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BENEFITS: Dynamic Process Path */}
        <div className="space-y-4 border-t border-zinc-800/50 pt-7">
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest pl-1 block text-left">What happens after you save?</span>

          <div className="space-y-6 pl-2 pt-1 relative">
            {/* Ambient Process Line connecting steps */}
            <div className="absolute left-[18px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#7B61FF] via-[#A855F7] to-cyan-500/60" />

            {/* Step 1 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0, transition: { ease: premiumEasing } }
              }}
              className="flex gap-4 relative text-left"
            >
              <div className="w-5 h-5 rounded-full bg-[#7B61FF] border-4 border-[#050816] flex items-center justify-center shrink-0 mt-1.5 z-10 shadow-[0_0_10px_rgba(123,97,255,0.4)]" />
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold uppercase tracking-wider text-[#7B61FF]">Step 1</span>
                <h4 className="text-xs font-bold text-white">Save Content</h4>
                <p className="text-xs text-[#94A3B8] leading-relaxed font-sans pr-2">Paste or share a video URL, website address, or typing note.</p>
              </div>
            </motion.div>

            {/* Step 2 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0, transition: { ease: premiumEasing } }
              }}
              className="flex gap-4 relative text-left"
            >
              <div className="w-5 h-5 rounded-full bg-[#A855F7] border-4 border-[#050816] flex items-center justify-center shrink-0 mt-1.5 z-10 shadow-[0_0_10px_rgba(168,85,247,0.4)]" />
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold uppercase tracking-wider text-[#A855F7]">Step 2</span>
                <h4 className="text-xs font-bold text-white">AI Processes It</h4>
                <p className="text-xs text-[#94A3B8] leading-relaxed font-sans pr-2">Recall automatically extracts summaries, full transcripts, smart custom metadata, and memory-core insights.</p>
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0, transition: { ease: premiumEasing } }
              }}
              className="flex gap-4 relative text-left"
            >
              <div className="w-5 h-5 rounded-full bg-cyan-500 border-4 border-[#050816] flex items-center justify-center shrink-0 mt-1.5 z-10 shadow-[0_0_10px_rgba(6,182,212,0.4)]" />
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold uppercase tracking-wider text-cyan-400">Step 3</span>
                <h4 className="text-xs font-bold text-white">Ask Anything</h4>
                <p className="text-xs text-[#94A3B8] leading-relaxed font-sans pr-2">Recall AI answers complex prompt queries using only your curated factual knowledge vault.</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* AUTHENTICATION ACTION AREA */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { ease: premiumEasing, duration: 0.7 } }
          }}
          className="space-y-4 border-t border-zinc-800/50 pt-7 text-left"
        >
          <div className="flex items-center justify-between pl-1">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Get Started</span>
            <span className="text-[9px] text-[#7B61FF] font-bold uppercase tracking-wider bg-[#7B61FF]/10 px-2.5 py-0.5 rounded-full border border-[#7B61FF]/20">Secure Authentication</span>
          </div>

          {/* Error Feed */}
          {error && (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-3.5 rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-300 text-xs font-medium space-y-1 shadow-inner"
            >
              <div className="flex items-center gap-1.5 font-bold">
                <Info className="w-4 h-4 shrink-0" />
                <span>Connection Error</span>
              </div>
              <p className="leading-relaxed font-sans">{error}</p>
            </motion.div>
          )}

          <div className="space-y-3">
            {/* Premium Gaining Action Button: Continue with Google */}
            <div className="relative group">
              {/* Continuous subtle animated glow breathing effect under button */}
              <motion.div 
                animate={{
                  opacity: [0.3, 0.45, 0.3],
                  scale: [0.99, 1.01, 0.99]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#7B61FF] via-[#9073FF] to-[#A855F7] opacity-40 blur-sm pointer-events-none group-hover:opacity-60 transition-opacity" 
              />
              <motion.button
                onClick={handleGoogleSignIn}
                disabled={loading}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                className="w-full relative z-10 py-3.5 px-4 rounded-xl font-bold text-xs bg-white text-zinc-950 flex items-center justify-center gap-2.5 shadow-2xl hover:bg-zinc-50 active:bg-zinc-100 transition-all cursor-pointer leading-none disabled:opacity-50 disabled:pointer-events-none font-sans"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin shrink-0" />
                ) : (
                  <GoogleIcon />
                )}
                <span>{loading ? 'Initializing Safe Sync...' : 'Continue with Google'}</span>
              </motion.button>
            </div>

            {/* Email Form expander panel */}
            <AnimatePresence mode="wait">
              {!showEmailForm ? (
                <motion.button
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  onClick={() => setShowEmailForm(true)}
                  disabled={loading}
                  className="w-full py-3.5 px-4 rounded-xl font-bold text-xs bg-[#0F172A] border border-zinc-800 text-zinc-300 flex items-center justify-center gap-2 hover:bg-[#0F172A]/80 transition-colors cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                >
                  <Mail className="w-4 h-4 text-zinc-400" />
                  <span>Continue with Email</span>
                </motion.button>
              ) : (
                <motion.form 
                  initial={{ opacity: 0, height: 0, y: 15 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: 15 }}
                  transition={{ ease: premiumEasing, duration: 0.5 }}
                  onSubmit={handleEmailSignIn} 
                  className="p-5 rounded-2xl bg-[#0F172A]/75 border border-zinc-800/80 space-y-4 text-left shadow-2xl backdrop-blur-md"
                >
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest pl-0.5">Email Address</label>
                    <input
                      type="email"
                      required
                      disabled={loading}
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full text-xs px-3.5 py-3 rounded-xl border border-zinc-800 bg-[#050816]/80 text-white outline-none focus:border-[#7B61FF] hover:border-zinc-700 transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest pl-0.5">First Name <span className="text-[8px] text-zinc-500 lowercase">(optional)</span></label>
                    <input
                      type="text"
                      disabled={loading}
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="Alex"
                      className="w-full text-xs px-3.5 py-3 rounded-xl border border-zinc-800 bg-[#050816]/80 text-white outline-none focus:border-[#7B61FF] hover:border-zinc-700 transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div className="flex gap-2.5 pt-1">
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => setShowEmailForm(false)}
                      className="flex-1 py-3 rounded-xl text-xs font-semibold border border-zinc-800 text-zinc-400 hover:bg-[#0F172A] hover:text-white transition-colors cursor-pointer text-center disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 py-3 rounded-xl text-xs font-bold bg-gradient-to-r from-[#7B61FF] to-[#A855F7] hover:opacity-90 active:scale-98 transition-all text-white cursor-pointer disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-1.5"
                    >
                      {loading && <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                      <span>{loading ? 'Validating...' : 'Secure Go'}</span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* COMPLIANT LEGALS FOOTER */}
        <motion.div 
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { delay: 0.8, duration: 0.5 } }
          }}
          className="space-y-3 border-t border-zinc-800/40 pt-7 text-center select-none"
        >
          <p className="text-[9px] leading-relaxed text-zinc-500 max-w-[90%] mx-auto font-medium">
            By continuing, you agree to our <span className="underline cursor-pointer hover:text-zinc-400 transition-colors">Terms of Service</span> and <span className="underline cursor-pointer hover:text-zinc-400 transition-colors">Privacy Policy</span>.
          </p>
        </motion.div>

      </motion.div>
    </div>
  );
};
