import React from 'react';

export const MemoryIllustration: React.FC = () => {
  return (
    <div id="memory-dashboard-illustration" className="absolute right-[-10px] top-1/2 -translate-y-1/2 w-36 h-36 select-none pointer-events-none z-0 flex items-center justify-center">
      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Radial Ambient Glows */}
          <radialGradient id="purpleGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7B61FF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#7B61FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pinkGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
          </radialGradient>

          {/* Central Glassmorphic Brain Gradient */}
          <linearGradient id="brainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#7B61FF" stopOpacity="0.15" />
          </linearGradient>

          {/* Particle Node Shadows */}
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#7B61FF" floodOpacity="0.12" />
          </filter>

          <style>
            {`
              @keyframes floatAnim {
                0%, 100% {
                  transform: translateY(0px) scale(1);
                }
                50% {
                  transform: translateY(-5px) scale(1.02);
                }
              }
              @keyframes reverseFloat {
                0%, 100% {
                  transform: translateY(0px);
                }
                50% {
                  transform: translateY(4px);
                }
              }
              @keyframes orbitAnim {
                0% {
                  transform: rotate(0deg);
                }
                100% {
                  transform: rotate(360deg);
                }
              }
              @keyframes pulseCircle {
                0%, 100% {
                  transform: scale(0.95);
                  opacity: 0.8;
                }
                50% {
                  transform: scale(1.05);
                  opacity: 1;
                }
              }
              .float-container {
                animation: floatAnim 4.5s ease-in-out infinite;
                transform-origin: center;
              }
              .ref-float {
                animation: reverseFloat 4s ease-in-out infinite;
                transform-origin: center;
              }
              .pulse-glow {
                animation: pulseCircle 3s ease-in-out infinite;
                transform-origin: center;
              }
            `}
          </style>
        </defs>

        {/* Ambient background glowing spotlights */}
        <circle cx="80" cy="80" r="55" fill="url(#purpleGlow)" />
        <circle cx="95" cy="70" r="45" fill="url(#pinkGlow)" className="pulse-glow" />

        {/* Outer dotted cognitive orbit ring */}
        <circle 
          cx="80" 
          cy="80" 
          r="48" 
          stroke="#7B61FF" 
          strokeWidth="1.2" 
          strokeOpacity="0.22" 
          strokeDasharray="4 3" 
          className="pulse-glow"
        />

        {/* Dynamic Connected Inner Orbit path line */}
        <path 
          d="M 50 100 C 35 70, 125 40, 110 110" 
          stroke="#A855F7" 
          strokeWidth="1" 
          strokeOpacity="0.15" 
          strokeDasharray="1 3"
        />

        {/* Central brain neural cloud node layout */}
        <g className="float-container">
          {/* Glassmorphic backdrop shadow shape */}
          <circle 
            cx="80" 
            cy="80" 
            r="28" 
            fill="url(#brainGrad)" 
            stroke="#7B61FF" 
            strokeWidth="1.5" 
            strokeOpacity="0.3"
            filter="url(#softShadow)"
          />
          
          {/* Neon inner central memory core nucleus */}
          <circle cx="80" cy="80" r="11" fill="#7B61FF" fillOpacity="0.1" />
          <circle cx="80" cy="80" r="6" fill="#7B61FF" />
          <circle cx="80" cy="80" r="2" fill="white" />
        </g>

        {/* Connection rays from core to surrounding content capsule nodes */}
        <line x1="80" y1="80" x2="42" y2="52" stroke="#7B61FF" strokeWidth="1.2" strokeOpacity="0.18" strokeDasharray="3 2" />
        <line x1="80" y1="80" x2="122" y2="62" stroke="#7B61FF" strokeWidth="1.2" strokeOpacity="0.18" strokeDasharray="3 2" />
        <line x1="80" y1="80" x2="68" y2="122" stroke="#7B61FF" strokeWidth="1.2" strokeOpacity="0.18" strokeDasharray="3 2" />

        {/* Floating Capsule Node A: YouTube Video (Red) */}
        <g transform="translate(32, 42)" className="float-container" style={{ animationDelay: '0.2s' }}>
          {/* Interactive white backing border structure */}
          <circle cx="10" cy="10" r="14" fill="white" filter="url(#softShadow)" stroke="#FF0000" strokeWidth="0.5" strokeOpacity="0.1" />
          <circle cx="10" cy="10" r="11" fill="#FFF1F2" />
          <circle cx="10" cy="10" r="9" fill="#FF0000" />
          <polygon points="8.5,7 13,10 8.5,13" fill="white" />
        </g>

        {/* Floating Capsule Node B: Globe Website (Blue) */}
        <g transform="translate(112, 52)" className="ref-float" style={{ animationDelay: '0.5s' }}>
          <circle cx="10" cy="10" r="14" fill="white" filter="url(#softShadow)" stroke="#0284C7" strokeWidth="0.5" strokeOpacity="0.1" />
          <circle cx="10" cy="10" r="11" fill="#F0F9FF" />
          <circle cx="10" cy="10" r="9" fill="#0284C7" />
          {/* Elegant World Grid Overlay */}
          <circle cx="10" cy="10" r="5" stroke="white" strokeWidth="0.8" fill="none" strokeOpacity="0.8" />
          <line x1="5" y1="10" x2="15" y2="10" stroke="white" strokeWidth="0.8" strokeOpacity="0.8" />
          <line x1="10" y1="5" x2="10" y2="15" stroke="white" strokeWidth="0.8" strokeOpacity="0.8" />
        </g>

        {/* Floating Capsule Node C: Document/Text Memory (Green) */}
        <g transform="translate(58, 112)" className="float-container" style={{ animationDelay: '0.9s' }}>
          <circle cx="10" cy="10" r="14" fill="white" filter="url(#softShadow)" stroke="#10B981" strokeWidth="0.5" strokeOpacity="0.1" />
          <circle cx="10" cy="10" r="11" fill="#ECFDF5" />
          <circle cx="10" cy="10" r="9" fill="#10B981" />
          {/* Doc Text Lines inside */}
          <rect x="7.5" y="7" width="5" height="6" rx="0.5" fill="white" />
          <line x1="8.5" y1="8.5" x2="11.5" y2="8.5" stroke="#10B981" strokeWidth="0.8" />
          <line x1="8.5" y1="11" x2="10.5" y2="11" stroke="#10B981" strokeWidth="0.8" />
        </g>

        {/* Extra decorative glowing sparkles and data points */}
        <g transform="translate(132, 22)" className="pulse-glow">
          <path d="M4,0 L5,3 L8,4 L5,5 L4,8 L3,5 L0,4 L3,3 Z" fill="#F59E0B" />
        </g>
        <g transform="translate(18, 92)" className="pulse-glow" style={{ animationDelay: '1s' }}>
          <path d="M3,0 L4,2 L6,3 L4,4 L3,6 L2,4 L0,3 L2,2 Z" fill="#7B61FF" opacity="0.8" />
        </g>

        {/* Tiny connected orbits/satellites */}
        <circle cx="115" cy="112" r="3" fill="#A855F7" className="pulse-glow" />
        <circle cx="115" cy="112" r="1.5" fill="white" />

        <circle cx="24" cy="58" r="2" fill="#7B61FF" opacity="0.4" />
      </svg>
    </div>
  );
};
