import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { WelcomeBriefing } from '../components/Hub/WelcomeBriefing';
import { HomeMessageBanner } from '../components/Hub/HomeMessageBanner';

// Module-scoped flag: resets whenever the page is refreshed/reloaded in the browser.
// Ensures tactical briefing opens by default on homepage load, and stays closed once dismissed until refresh.
let briefingDismissedUntilRefresh = false;

const Home = () => {
  const navigate = useNavigate();

  // Viewport breakpoint detection (matches sm: 640px where GlobalSideRail and MobileBottomNav switch)
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') return window.innerWidth < 640;
    return false;
  });

  const [showWelcomeBriefing, setShowWelcomeBriefing] = useState(() => {
    return !briefingDismissedUntilRefresh;
  });
  const joinCodeHandled = useRef(false);

  // Clear legacy persistent localStorage item so briefing is open by default on reload
  useEffect(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('tangent_welcome_briefing_dismissed')) {
      localStorage.removeItem('tangent_welcome_briefing_dismissed');
    }
  }, []);

  const handleDismissBriefing = () => {
    briefingDismissedUntilRefresh = true;
    setShowWelcomeBriefing(false);
  };

  useEffect(() => {
    const handleOpenBriefing = () => {
      briefingDismissedUntilRefresh = false;
      setShowWelcomeBriefing(true);
    };
    window.addEventListener('open-welcome-briefing', handleOpenBriefing);
    return () => window.removeEventListener('open-welcome-briefing', handleOpenBriefing);
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Redirect direct team invite links (/?join=GRP-XXXXXX) straight to Network Squads invites tab
  useEffect(() => {
    if (joinCodeHandled.current) return;
    const params = new URLSearchParams(window.location.search);
    const joinCode = params.get('join');
    if (joinCode) {
      joinCodeHandled.current = true;
      navigate(`/network?view=squads&join=${encodeURIComponent(joinCode)}`, { replace: true });
    }
  }, [navigate]);

  return (
    <div className="h-full w-full relative tangent-grid-bg text-slate-100 font-sans flex flex-col overflow-hidden select-none">
      {/* ── Main Workspace Body with Center Workspace ── */}
      <div className="flex-1 min-h-0 flex flex-row overflow-hidden no-scrollbar relative z-10">
        {/* Center Workspace Area */}
        <div className="flex-1 min-h-0 w-full p-2.5 sm:p-4 lg:p-5 flex flex-col gap-2 sm:gap-3 overflow-hidden">
          {/* ── Top Admin Broadcast Banner (Top-anchored, expanding downward) ── */}
          <HomeMessageBanner position="top" className="shrink-0 self-start origin-top" />

          {/* ── Center Workspace / Mobile Welcome Briefing ── */}
          {!isMobile ? (
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden" />
          ) : showWelcomeBriefing ? (
            <div className="flex-1 min-h-0 flex flex-col items-center justify-start p-2 sm:p-3 pt-1 pb-6 overflow-y-auto w-full max-h-full">
              <WelcomeBriefing isMobile onDismiss={handleDismissBriefing} />
            </div>
          ) : (
            <div className="flex-1 min-h-0" />
          )}

          {/* ── Bottom Admin Broadcast Banner (Bottom-anchored, expanding upward) ── */}
          <HomeMessageBanner position="bottom" className="shrink-0 mt-auto self-end origin-bottom" />
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full shrink-0 py-2 bg-[#080d14]/90 backdrop-blur-md border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-400 gap-2 px-4 relative z-10">
        <span className="font-light text-[10px] sm:text-[11px] text-cyan-400 tracking-wider select-none shrink-0">
          Wolfe.BT@TangentLLC
        </span>
        <span className="shrink-0">CYBERNETIC INTERFACE INITIALIZED</span>
      </footer>
    </div>
  );
};

export default Home;
