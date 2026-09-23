import React from 'react';

const FuturisticBackdrop = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#03020a]">
      <div className="ambient-depth absolute -inset-y-40 inset-x-0 bg-[radial-gradient(circle_at_18%_18%,rgba(0,245,255,0.28),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(255,0,229,0.22),transparent_30%),radial-gradient(circle_at_60%_86%,rgba(255,214,0,0.16),transparent_26%),linear-gradient(135deg,#03020a_0%,#0a0520_48%,#020817_100%)]" />
      <div className="absolute inset-0 cyber-grid opacity-55" />
      <div className="absolute inset-0 scanlines opacity-45" />
      <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/20 shadow-[0_0_90px_rgba(0,245,255,0.24)] animate-pulse-ring" />
      <div className="absolute left-[7%] top-[14%] h-36 w-36 rounded-full border border-fuchsia-400/30 shadow-[0_0_55px_rgba(255,0,229,0.26)] animate-float-slow" />
      <div className="absolute bottom-[9%] right-[10%] h-44 w-44 rounded-full border border-amber-300/25 shadow-[0_0_65px_rgba(255,214,0,0.22)] animate-float-slower" />
    </div>
  );
};

export default FuturisticBackdrop;
