import React, { useState } from 'react';
import { 
  Sparkles, Save, MessageCircle, Play, Link2, Globe, FileText, CheckCircle2, ChevronRight, LogIn, Mail, Info, Shield, HelpCircle
} from 'lucide-react';

interface OnboardingProps {
  onSignIn: (name: string, email: string) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onSignIn }) => {
  const [emailInput, setEmailInput] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [nameInput, setNameInput] = useState('');

  const handleGoogleSignIn = () => {
    onSignIn('Alex', 'alex.recall@gmail.com');
  };

  const handleEmailSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    const name = nameInput.trim() || emailInput.split('@')[0];
    onSignIn(name, emailInput);
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white font-sans overflow-y-auto relative selection:bg-purple-500/30 selection:text-white">
      {/* Dynamic ambient backgrounds */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-md h-[550px] overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[10%] w-[350px] h-[350px] bg-purple-600/15 rounded-full blur-[80px]" />
        <div className="absolute top-[20%] right-[-10%] w-[280px] h-[280px] bg-indigo-600/10 rounded-full blur-[70px]" />
        <div className="absolute top-[40%] left-[20%] w-[250px] h-[250px] bg-fuchsia-500/5 rounded-full blur-[60px]" />
      </div>

      {/* Main onboarding container configured for our sleek viewport layout */}
      <div className="w-full max-w-md mx-auto relative z-10 px-6 pt-10 pb-16 space-y-9 flex flex-col justify-start">
        
        {/* BRANDING */}
        <div className="flex flex-col items-center text-center space-y-3 pt-4 select-none">
          {/* Logo container matching size 72 (w-18, h-18) */}
          <div className="w-18 h-18 rounded-[22px] bg-gradient-to-tr from-[#7B61FF] to-[#A855F7] p-[1.5px] shadow-2xl shadow-purple-500/25 transform rotate-3 hover:rotate-6 hover:scale-105 transition-all duration-300">
            <div className="w-full h-full bg-[#0F172A] rounded-[21px] flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white drop-shadow-[0_0_8px_rgba(123,97,255,0.6)]" />
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="text-[34px] font-[800] tracking-tight bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent leading-none">
              Recall
            </h1>
            <span className="text-[11px] uppercase font-bold tracking-widest text-[#94A3B8]">Your AI Second Brain</span>
          </div>
        </div>

        {/* HERO TITLE & TEXT */}
        <div className="text-center space-y-3.5 px-2">
          <h2 className="text-3xl font-extrabold tracking-tight leading-[1.15] text-white">
            Your Second Brain <br />
            <span className="bg-gradient-to-r from-[#7B61FF] to-[#A855F7] bg-clip-text text-transparent">
              for Everything
            </span>
          </h2>
          <p className="text-sm text-[#94A3B8] leading-relaxed select-none text-justify">
            Save videos, websites, articles, and notes. Recall AI automatically organizes everything and helps you remember what matters.
          </p>
        </div>

        {/* ILLUSTRATION: Glowing 3D Memory Core */}
        <div className="relative w-full h-64 flex items-center justify-center pointer-events-none select-none z-10">
          
          {/* Glowing Neural Core Orb */}
          <div className="absolute w-28 h-28 rounded-full bg-gradient-to-tr from-[#7B61FF]/60 to-[#A855F7]/40 flex items-center justify-center animate-pulse shadow-[0_0_60px_rgba(123,97,255,0.4)] border border-[#7B61FF]/30">
            <div className="w-24 h-24 rounded-full bg-[#050816]/90 flex items-center justify-center">
              {/* Inner ambient visual core */}
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#7B61FF] to-[#A855F7] animate-ping opacity-45 absolute" />
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#7B61FF] to-[#A855F7] opacity-60 flex items-center justify-center blur-[1px]">
                <Sparkles className="w-6 h-6 text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.5)]" />
              </div>
            </div>
          </div>

          {/* Orbit rings */}
          <div className="absolute w-44 h-44 rounded-full border border-dashed border-[#7B61FF]/20 animate-[spin_30s_linear_infinite]" />
          <div className="absolute w-56 h-32 rounded-full border border-zinc-700/25 rotate-45 animate-[spin_20s_linear_infinite]" />
          <div className="absolute w-32 h-56 rounded-full border border-purple-500/10 -rotate-45" />

          {/* Floating icons around neural core with staggering float animations */}
          {/* 1. Video (rose glow) */}
          <div className="absolute top-8 left-16 p-2 rounded-xl bg-[#0F172A]/90 border border-rose-500/20 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.15)] animate-[bounce_4s_ease-in-out_infinite]">
            <Play className="w-4 h-4" />
          </div>

          {/* 2. Link (amber glow) */}
          <div className="absolute top-10 right-14 p-2 rounded-xl bg-[#0F172A]/90 border border-amber-500/20 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)] animate-[bounce_5s_ease-in-out_1s_infinite]">
            <Link2 className="w-4 h-4" />
          </div>

          {/* 3. Website (indigo glow) */}
          <div className="absolute bottom-8 right-16 p-2 rounded-xl bg-[#0F172A]/90 border border-[#7B61FF]/30 text-[#7B61FF] shadow-[0_0_15px_rgba(123,97,255,0.2)] animate-[bounce_6s_ease-in-out_2s_infinite]">
            <Globe className="w-4 h-4" />
          </div>

          {/* 4. Document (emerald glow) */}
          <div className="absolute bottom-12 left-12 p-2 rounded-xl bg-[#0F172A]/90 border border-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)] animate-[bounce_5.5s_ease-in-out_0.5s_infinite]">
            <FileText className="w-4 h-4" />
          </div>

          {/* 5. Chat indicator (purple glow) */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-[#0F172A]/90 border border-[#A855F7]/30 text-[#A855F7] shadow-[0_0_15px_rgba(168,85,247,0.2)] animate-[bounce_4.5s_ease-in-out_1.5s_infinite]">
            <MessageCircle className="w-4 h-4" />
          </div>
        </div>

        {/* SOCIAL PROOF STATS */}
        <div className="p-4.5 rounded-2xl bg-[#0F172A]/80 border border-zinc-800/60 shadow-lg text-center select-none">
          <div className="grid grid-cols-3 divide-x divide-zinc-805">
            <div>
              <span className="text-lg font-extrabold tracking-tight text-white block">Unlimited</span>
              <span className="text-[10px] font-semibold tracking-wider text-[#94A3B8] uppercase mt-0.5 block">Videos</span>
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight text-white block">Unlimited</span>
              <span className="text-[10px] font-semibold tracking-wider text-[#94A3B8] uppercase mt-0.5 block">Websites</span>
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight text-white block">Unlimited</span>
              <span className="text-[10px] font-semibold tracking-wider text-[#94A3B8] uppercase mt-0.5 block">Notes</span>
            </div>
          </div>
        </div>

        {/* FEATURE CARDS */}
        <div className="space-y-3">
          <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest pl-1 block">Key Features</span>
          
          <div className="space-y-2.5">
            {/* Feature 1 */}
            <div className="p-4 rounded-2xl bg-[#0F172A]/40 border border-zinc-800/40 flex gap-4 hover:border-zinc-700/50 transition-colors">
              <div className="p-2.5 rounded-xl bg-[#7B61FF]/10 text-[#7B61FF] shrink-0 border border-[#7B61FF]/10 h-10 w-10 flex items-center justify-center mt-0.5">
                <Save className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-extrabold text-white">Save Anything</h4>
                <p className="text-xs text-[#94A3B8] leading-normal font-sans">Videos, websites, notes, articles and more.</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="p-4 rounded-2xl bg-[#0F172A]/40 border border-zinc-800/40 flex gap-4 hover:border-zinc-700/50 transition-colors">
              <div className="p-2.5 rounded-xl bg-[#A855F7]/10 text-[#A855F7] shrink-0 border border-[#A855F7]/10 h-10 w-10 flex items-center justify-center mt-0.5">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-extrabold text-white">AI Understands</h4>
                <p className="text-xs text-[#94A3B8] leading-normal font-sans">Automatically extracts titles, summaries, transcripts and insights.</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="p-4 rounded-2xl bg-[#0F172A]/40 border border-zinc-800/40 flex gap-4 hover:border-zinc-700/50 transition-colors">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0 border border-cyan-500/10 h-10 w-10 flex items-center justify-center mt-0.5">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-extrabold text-white">Chat With Knowledge</h4>
                <p className="text-xs text-[#94A3B8] leading-normal font-sans">Ask questions about anything you've ever saved.</p>
              </div>
            </div>
          </div>
        </div>

        {/* BENEFITS & FLOW DIAGRAM */}
        <div className="space-y-3.5 border-t border-zinc-800/60 pt-6">
          <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest pl-1 block">What happens after you save?</span>

          <div className="space-y-5 pl-2 pt-1 relative">
            {/* Absolute stem connecting lines */}
            <div className="absolute left-4.5 top-5 bottom-5 w-0.5 bg-gradient-to-b from-[#7B61FF] via-[#A855F7] to-cyan-500/60" />

            {/* Step 1 */}
            <div className="flex gap-4.5 relative">
              <div className="w-5 h-5 rounded-full bg-[#7B61FF] border-4 border-[#050816] flex items-center justify-center shrink-0 mt-1 z-10" />
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#7B61FF]">Step 1</span>
                <h4 className="text-xs font-extrabold text-white">Save Content</h4>
                <p className="text-[11px] text-[#94A3B8] leading-normal font-sans text-justify pr-2">Paste or share a video, website, or note.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-4.5 relative">
              <div className="w-5 h-5 rounded-full bg-[#A855F7] border-4 border-[#050816] flex items-center justify-center shrink-0 mt-1 z-10" />
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A855F7]">Step 2</span>
                <h4 className="text-xs font-extrabold text-white">AI Processes It</h4>
                <p className="text-[11px] text-[#94A3B8] leading-normal font-sans text-justify pr-2">Recall extracts summaries, transcripts, metadata and insights.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-4.5 relative">
              <div className="w-5 h-5 rounded-full bg-cyan-500 border-4 border-[#050816] flex items-center justify-center shrink-0 mt-1 z-10" />
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">Step 3</span>
                <h4 className="text-xs font-extrabold text-white">Ask Anything</h4>
                <p className="text-[11px] text-[#94A3B8] leading-normal font-sans text-justify pr-2">Recall AI can answer questions using only your saved knowledge.</p>
              </div>
            </div>
          </div>
        </div>

        {/* AUTHENTICATION ACTION SECTOR */}
        <div className="space-y-3.5 border-t border-zinc-800/60 pt-6">
          <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest pl-1 block">Get Started</span>

          <div className="space-y-3">
            {/* Google provider button */}
            <button
              onClick={handleGoogleSignIn}
              className="w-full py-3.5 px-4 rounded-xl font-bold text-xs bg-white text-zinc-950 flex items-center justify-center gap-2.5 shadow-lg shadow-purple-500/5 hover:bg-zinc-100 active:scale-[0.98] transition-all cursor-pointer leading-none relative overflow-hidden group"
            >
              <LogIn className="w-4 h-4 text-zinc-800 group-hover:translate-x-0.5 transition-transform" />
              <span>Continue with Google</span>
            </button>

            {/* Email mock fold toggle */}
            {!showEmailForm ? (
              <button
                onClick={() => setShowEmailForm(true)}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-xs bg-[#0F172A] border border-zinc-800 text-zinc-300 flex items-center justify-center gap-2 hover:bg-[#0F172A]/80 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Continue with Email</span>
              </button>
            ) : (
              <form onSubmit={handleEmailSignIn} className="p-4 rounded-2xl bg-[#0F172A]/60 border border-zinc-800 space-y-3 animate-fade-in text-left">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-zinc-800 bg-[#050816] text-white outline-none focus:border-[#7B61FF] transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">First Name (Optional)</label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Alex"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-zinc-800 bg-[#050816] text-white outline-none focus:border-[#7B61FF] transition-colors"
                  />
                </div>

                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowEmailForm(false)}
                    className="flex-1 py-2.5 rounded-xl text-xs font-semibold border border-zinc-800 text-[#94A3B8] hover:bg-[#0F172A] cursor-pointer text-center"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#7B61FF] to-[#A855F7] hover:opacity-90 transition-opacity text-white cursor-pointer"
                  >
                    Go
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* FOOTER */}
        <div className="space-y-3.5 border-t border-zinc-800/50 pt-7 text-center">
          <p className="text-[10px] leading-normal text-zinc-500">
            By continuing you agree to our <span className="underline cursor-pointer hover:text-zinc-400">Terms of Service</span> and <span className="underline cursor-pointer hover:text-zinc-400">Privacy Policy</span>.
          </p>
        </div>

      </div>
    </div>
  );
};
