import React from 'react';
import {
  Radio,
  AlertTriangle,
  Sparkles,
  Shield,
  Terminal,
  Bell,
  ArrowUpToLine,
  ArrowDownToLine,
  Eye,
  Gauge,
  AlignLeft,
  AlignRight,
  Activity,
  Sun,
  Layers,
  Check,
  Ban,
  ExternalLink
} from 'lucide-react';
import { BannerMessageDisplay } from '../Hub/BannerMessageDisplay';
import { AudioService } from '../../services/audioService';
import {
  BANNER_COLOR_THEMES,
  AVAILABLE_BANNER_COLORS,
  BANNER_SPEEDS,
  TICKER_SPEEDS,
  STATIC_FADE_OPTIONS,
  STATIC_GLOW_OPTIONS,
  BANNER_MODES
} from '../../services/bannerService';

const BANNER_ICON_COMPONENTS = {
  Radio,
  AlertTriangle,
  Sparkles,
  Shield,
  Terminal,
  Bell
};

export const SettingsMarqueeTab = ({
  marqueeSubTab,
  setMarqueeSubTab,
  topBannerForm,
  bottomBannerForm,
  bannerForm,
  setBannerForm
}) => {
  return (
  <div className="space-y-4 animate-fadeIn">
    <div className="flex items-center justify-between">
      <div>
        <h4 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider mb-1 flex items-center gap-2">
          <Radio size={14} className="text-cyan-400" />
          <span>Tactical Broadcast Marquee</span>
        </h4>
        <p className="text-[11px] text-slate-400">
          Configure independent top and bottom marquees with character ticker effects, static dynamics, styles, and {AVAILABLE_BANNER_COLORS.length} sci-fi colors.
        </p>
      </div>
      <span className="px-2 py-0.5 rounded text-[9.5px] font-mono font-bold bg-cyan-500/20 border border-cyan-500/50 text-cyan-300">
        ADMIN / DEV ACCESS
      </span>
    </div>

    {/* Marquee Position Sub-Tabs: Top Marquee / Bottom Marquee */}
    <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-slate-950 border border-slate-800">
      <button
        type="button"
        onClick={() => {
          AudioService.playTerminalBeep(1000, 0.02);
          setMarqueeSubTab('top');
        }}
        className={`py-2 px-3 rounded-lg font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
          marqueeSubTab === 'top'
            ? 'bg-cyan-500/25 border border-cyan-500/60 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
            : 'text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent'
        }`}
      >
        <ArrowUpToLine size={14} className={marqueeSubTab === 'top' ? 'text-cyan-400' : 'text-slate-400'} />
        <span>Top Marquee</span>
        <span className={`text-[9.5px] px-1.5 py-0.5 rounded font-normal ${
          topBannerForm.enabled ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-500'
        }`}>
          {topBannerForm.enabled ? 'ACTIVE' : 'OFFLINE'}
        </span>
      </button>

      <button
        type="button"
        onClick={() => {
          AudioService.playTerminalBeep(1000, 0.02);
          setMarqueeSubTab('bottom');
        }}
        className={`py-2 px-3 rounded-lg font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
          marqueeSubTab === 'bottom'
            ? 'bg-cyan-500/25 border border-cyan-500/60 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
            : 'text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent'
        }`}
      >
        <ArrowDownToLine size={14} className={marqueeSubTab === 'bottom' ? 'text-cyan-400' : 'text-slate-400'} />
        <span>Bottom Marquee</span>
        <span className={`text-[9.5px] px-1.5 py-0.5 rounded font-normal ${
          bottomBannerForm.enabled ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-500'
        }`}>
          {bottomBannerForm.enabled ? 'ACTIVE' : 'OFFLINE'}
        </span>
      </button>
    </div>

    {/* Live Interactive Preview Box */}
    <div className="space-y-1.5">
      {(() => {
        const curTheme = BANNER_COLOR_THEMES[bannerForm.colorTheme] || BANNER_COLOR_THEMES.cyan;
        const IconComp = bannerForm.icon === 'none' ? null : (BANNER_ICON_COMPONENTS[bannerForm.icon] || Radio);

        const rawText = typeof bannerForm.textBlock === 'string'
          ? bannerForm.textBlock
          : [bannerForm.line1, bannerForm.line2, bannerForm.line3].filter(Boolean).join('\n');
        const previewLines = rawText
          .split(/\r?\n/)
          .map(l => l.trim())
          .filter(l => l.length > 0);
        const safePreview = previewLines.length > 0 ? previewLines : ['NO TRANSMISSION ENTERED'];
        const isBottomPreview = marqueeSubTab === 'bottom';

        return (
          <>
            <div className="flex items-center justify-between text-[10px] text-slate-400 uppercase tracking-widest font-mono">
              <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <Eye size={12} />
                LIVE PREVIEW ({isBottomPreview ? 'BOTTOM MARQUEE • EXPANDS UP ↑' : 'TOP MARQUEE • EXPANDS DOWN ↓'})
              </span>
              <span>
                {bannerForm.mode === 'ticker'
                  ? `TICKER (${(Number(bannerForm.tickerSpeed) || TICKER_SPEEDS[bannerForm.speed]?.interval || 30)}ms/char • ${(bannerForm.tickerAlignment || 'left').toUpperCase()} • ${bannerForm.showBackground !== false ? 'GEL-FRAME' : 'TEXT-ONLY'})`
                  : bannerForm.mode === 'scrolling'
                    ? `MARQUEE (${bannerForm.speed?.toUpperCase()} • ${bannerForm.showBackground !== false ? 'GEL-FRAME' : 'TEXT-ONLY'})`
                    : `STATIC (${bannerForm.staticFade && bannerForm.staticFade !== 'none' ? `FADE:${bannerForm.staticFade.toUpperCase()}` : 'SOLID'} • GLOW:${(bannerForm.staticGlow || 'subtle').toUpperCase()} • ${bannerForm.showBackground !== false ? 'GEL-FRAME' : 'TEXT-ONLY'})`}
              </span>
            </div>

            {(() => {
              const hasBg = bannerForm.showBackground !== false;
              return (
                <div className={`relative overflow-hidden rounded-lg sm:rounded-xl transition-all duration-300 w-full flex items-center justify-between gap-3 ${
                  isBottomPreview ? 'origin-bottom' : 'origin-top'
                } ${
                  hasBg
                    ? `border ${curTheme.border} ${curTheme.bg} ${curTheme.boxGlow} bg-[#060a14]/85 backdrop-blur-xl px-3`
                    : 'border border-dashed border-slate-800/80 bg-transparent shadow-none px-2'
                } ${
                  safePreview.length >= 3
                    ? 'min-h-[64px] sm:min-h-[72px] h-auto py-2'
                    : safePreview.length === 2
                      ? 'min-h-[48px] sm:min-h-[54px] h-auto py-1.5'
                      : 'min-h-[38px] sm:min-h-[42px] h-auto py-1'
                }`}>
                  {/* Anchor Edge Accent Line */}
                  {hasBg && (
                    <div className={`absolute ${isBottomPreview ? 'bottom-0' : 'top-0'} left-4 right-4 h-[1px] opacity-60 ${curTheme.accentLine}`} />
                  )}

                  <div className="flex items-center gap-2 shrink-0 z-10">
                    {hasBg && (
                      <div className="relative flex items-center justify-center">
                        <span className={`w-2 h-2 rounded-full ${curTheme.beacon}`} />
                        <span className={`absolute w-3.5 h-3.5 rounded-full ${curTheme.beacon} opacity-75 animate-ping`} />
                      </div>
                    )}

                    {bannerForm.badge && bannerForm.badge.trim().length > 0 && (
                      <div className={`hidden sm:flex px-2 py-0.5 rounded text-[9.5px] font-mono font-bold tracking-wider items-center gap-1.5 uppercase ${
                        hasBg
                          ? curTheme.badgeBg
                          : 'text-slate-400 bg-transparent border border-slate-700/60'
                      }`}>
                        {IconComp && <IconComp size={12} className="shrink-0" />}
                        <span className="whitespace-nowrap">{bannerForm.badge.trim()}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 overflow-hidden relative mx-1 sm:mx-2 min-w-0">
                    <BannerMessageDisplay
                      lines={safePreview}
                      mode={bannerForm.mode}
                      speed={bannerForm.speed}
                      tickerSpeed={bannerForm.tickerSpeed}
                      tickerAlignment={bannerForm.tickerAlignment || 'left'}
                      staticFade={bannerForm.staticFade || 'none'}
                      staticGlow={bannerForm.staticGlow || 'subtle'}
                      hasTarget={Boolean(bannerForm.linkUrl && bannerForm.linkUrl.trim())}
                      theme={curTheme}
                    />
                  </div>

                  <div className="flex items-center gap-2 shrink-0 z-10">
                    {hasBg && (
                      <div className="relative flex items-center justify-center w-4 shrink-0">
                        <span className={`w-2 h-2 rounded-full ${curTheme.beacon}`} />
                        <span className={`absolute w-3.5 h-3.5 rounded-full ${curTheme.beacon} opacity-75 animate-ping`} />
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </>
        );
      })()}
    </div>

    {/* Status Toggle */}
    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
      <div>
        <span className="font-mono font-bold text-slate-200 block text-xs">
          {marqueeSubTab === 'bottom' ? 'Bottom' : 'Top'} Marquee Visibility
        </span>
        <span className="text-[10.5px] text-slate-400">
          Toggle whether the {marqueeSubTab === 'bottom' ? 'bottom' : 'top'} marquee message is broadcast on the Home screen.
        </span>
      </div>
      <button
        type="button"
        onClick={() => {
          AudioService.playTerminalBeep(900, 0.02);
          setBannerForm(prev => ({ ...prev, enabled: !prev.enabled }));
        }}
        className={`px-3 py-1.5 rounded-lg font-mono font-bold text-xs border transition-all cursor-pointer ${
          bannerForm.enabled 
            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)]' 
            : 'bg-slate-900 border-slate-700 text-slate-500'
        }`}
      >
        {bannerForm.enabled ? 'ACTIVE & VISIBLE' : 'DISABLED (OFFLINE)'}
      </button>
    </div>

    {/* Multi-Line Text Input Block */}
    {(() => {
      const currentTextBlock = typeof bannerForm.textBlock === 'string'
        ? bannerForm.textBlock
        : [bannerForm.line1, bannerForm.line2, bannerForm.line3].filter(Boolean).join('\n');
      const parsedLines = currentTextBlock
        .split(/\r?\n/)
        .map(l => l.trim())
        .filter(Boolean);
      const totalRows = currentTextBlock.length > 0 ? currentTextBlock.split(/\r?\n/).length : 0;

      return (
        <div className="space-y-2 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <label
              htmlFor="marquee-multiline-textarea"
              className="text-[10.5px] font-mono text-cyan-400 uppercase tracking-widest block font-bold flex items-center gap-1.5"
            >
              <Terminal size={13} />
              <span>{marqueeSubTab === 'bottom' ? 'Bottom' : 'Top'} Multi-Line Transmission Block</span>
            </label>
            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
              <span className="px-1.5 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
                {parsedLines.length} Active {parsedLines.length === 1 ? 'Line' : 'Lines'}
              </span>
              <span>{currentTextBlock.length} chars</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>
              Press <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300 font-bold">Enter</kbd> to add a new line.{' '}
              {marqueeSubTab === 'bottom'
                ? 'Bottom-anchored: expands UP ↑ as lines increase.'
                : 'Top-anchored: expands DOWN ↓ as lines increase.'}
            </span>
            <span className="text-slate-500">{totalRows} {totalRows === 1 ? 'row' : 'rows'}</span>
          </div>

          <textarea
            id="marquee-multiline-textarea"
            data-testid="marquee-multiline-input"
            rows={Math.max(4, Math.min(10, totalRows + 1))}
            value={currentTextBlock}
            onChange={(e) => {
              const val = e.target.value;
              const nonEmptyLines = val
                .split(/\r?\n/)
                .map(l => l.trim())
                .filter(Boolean);
              setBannerForm(prev => ({
                ...prev,
                textBlock: val,
                lines: nonEmptyLines,
                line1: nonEmptyLines[0] || '',
                line2: nonEmptyLines[1] || '',
                line3: nonEmptyLines[2] || ''
              }));
            }}
            placeholder={
              marqueeSubTab === 'bottom'
                ? "e.g. SECURE COMM LINK OPERATIONAL // ENCRYPTION AES-GCM-256 ACTIVE\nNODE ROUTING: KUIPER DRIFT RELAY 04 // LATENCY 14MS NOMINAL\nGRID SYNCHRONIZATION RUNNING // ALL SUB-SYSTEMS VERIFIED"
                : "e.g. WELCOME TO TANGENT SF RP // TERRAN DATA NET PROTOCOLS ONLINE\nBASTION RULES ENGINE ACTIVE // REAL-TIME OPS SYNCHRONIZED\nSELECT ANY MODULE FROM THE GUIDANCE RAIL TO BEGIN"
            }
            className="w-full px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-700/80 focus:border-cyan-400 text-slate-200 outline-none text-xs font-mono leading-relaxed resize-y min-h-[92px]"
          />
        </div>
      );
    })()}

    {/* Mode & Speed */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="space-y-1.5">
        <label className="text-[10.5px] font-mono text-slate-400 uppercase tracking-widest block font-bold">
          Display Mode
        </label>
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800">
          {Object.values(BANNER_MODES).map((bm) => (
            <button
              key={bm.id}
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1000, 0.02);
                setBannerForm(prev => ({ ...prev, mode: bm.id }));
              }}
              className={`py-1.5 px-1 rounded-lg text-center font-mono font-bold transition-all text-xs cursor-pointer ${
                bannerForm.mode === bm.id
                  ? 'bg-cyan-500/25 border border-cyan-500/60 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.25)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {bm.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[10.5px] font-mono text-slate-400 uppercase tracking-widest block font-bold flex items-center gap-1">
            <Gauge size={12} className="text-cyan-400" />
            <span>{bannerForm.mode === 'ticker' ? 'Ticker Print Speed' : 'Marquee Velocity'}</span>
          </label>
        </div>

        {bannerForm.mode === 'static' ? (
          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-center font-mono text-cyan-300 text-xs flex items-center justify-center gap-2">
            <Sparkles size={13} className="text-cyan-400" />
            <span>Fade: {STATIC_FADE_OPTIONS[bannerForm.staticFade]?.label || 'Solid (Off)'} • Glow: {STATIC_GLOW_OPTIONS[bannerForm.staticGlow]?.label || 'Subtle Neon'}</span>
          </div>
        ) : bannerForm.mode === 'ticker' ? (
          <div className="space-y-2 p-2 rounded-xl bg-slate-950 border border-slate-800 font-mono">
            {/* Top Row: Character Speed Input Field in ms (1ms - 150ms, default 30ms) */}
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-[10px] text-slate-400">Character Speed</span>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  data-testid="ticker-speed-ms-input"
                  min={1}
                  max={150}
                  step={1}
                  value={bannerForm.tickerSpeed ?? 30}
                  onChange={(e) => {
                    const rawVal = e.target.value;
                    if (rawVal === '') {
                      setBannerForm(prev => ({ ...prev, tickerSpeed: '' }));
                      return;
                    }
                    const parsed = parseInt(rawVal, 10);
                    if (!Number.isNaN(parsed)) {
                      setBannerForm(prev => ({ ...prev, tickerSpeed: Math.min(150, Math.max(1, parsed)) }));
                    }
                  }}
                  onBlur={(e) => {
                    const parsed = parseInt(e.target.value, 10);
                    const clamped = Number.isNaN(parsed) ? 30 : Math.min(150, Math.max(1, parsed));
                    setBannerForm(prev => ({ ...prev, tickerSpeed: clamped }));
                  }}
                  className="w-16 px-2 py-0.5 rounded bg-slate-900 border border-slate-700 focus:border-cyan-400 text-cyan-300 text-center font-mono font-bold text-xs outline-none"
                />
                <span className="text-[10px] text-cyan-300 font-bold">ms / char</span>
              </div>
            </div>
            {/* Slider (1ms Fast to 150ms Slow) */}
            <div className="px-1 flex items-center gap-2">
              <span className="text-[9.5px] text-slate-500">Fast</span>
              <input
                type="range"
                data-testid="ticker-speed-slider"
                min={1}
                max={150}
                step={1}
                value={Math.min(150, Math.max(1, Number(bannerForm.tickerSpeed) || 30))}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  setBannerForm(prev => ({ ...prev, tickerSpeed: val }));
                }}
                className="flex-1 accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <span className="text-[9.5px] text-slate-500">Slow</span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800">
            {Object.values(BANNER_SPEEDS).map((spd) => (
              <button
                key={spd.id}
                type="button"
                onClick={() => {
                  AudioService.playTerminalBeep(1000, 0.02);
                  setBannerForm(prev => ({ ...prev, speed: spd.id }));
                }}
                className={`py-1.5 rounded-lg text-center font-mono font-bold text-xs transition-all cursor-pointer ${
                  bannerForm.speed === spd.id
                ? 'bg-cyan-500/25 border border-cyan-500/60 text-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.2)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {spd.label.split(' ')[0]}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>

    {/* Ticker Text Justification (Left vs. Right Justified) */}
    {bannerForm.mode === 'ticker' && (
      <div className="space-y-1.5 p-3 rounded-xl bg-slate-950/80 border border-slate-800">
        <div className="flex items-center justify-between">
          <label className="text-[10.5px] font-mono text-cyan-400 uppercase tracking-widest block font-bold flex items-center gap-1.5">
            <AlignLeft size={13} />
            <span>Ticker Text Justification</span>
          </label>
          <span className="text-[10px] font-mono text-slate-400 uppercase">
            {bannerForm.tickerAlignment === 'right' ? 'Right Justified' : 'Left Justified'}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(1000, 0.02);
              setBannerForm(prev => ({ ...prev, tickerAlignment: 'left' }));
            }}
            className={`py-2 px-3 rounded-lg font-mono font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
              (bannerForm.tickerAlignment || 'left') === 'left'
                ? 'bg-cyan-500/25 border border-cyan-500/60 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.25)]'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <AlignLeft size={14} />
            <span>Left Justified</span>
          </button>

          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(1000, 0.02);
              setBannerForm(prev => ({ ...prev, tickerAlignment: 'right' }));
            }}
            className={`py-2 px-3 rounded-lg font-mono font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
              bannerForm.tickerAlignment === 'right'
                ? 'bg-cyan-500/25 border border-cyan-500/60 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.25)]'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <AlignRight size={14} />
            <span>Right Justified</span>
          </button>
        </div>
      </div>
    )}

    {/* Static Display Dynamics: Fade & Glow Options */}
    {bannerForm.mode === 'static' && (
      <div className="space-y-3 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
        <div className="border-b border-slate-800 pb-2 flex items-center justify-between">
          <div className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles size={13} />
            <span>Static Display Dynamics: Fade &amp; Glow Options</span>
          </div>
          <span className="text-[10px] font-mono text-slate-500 uppercase">
            Static Controls
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* 1. Static Fade Option */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[10.5px] font-mono text-slate-300 uppercase tracking-wider block font-bold flex items-center gap-1">
                <Activity size={12} className="text-cyan-400" />
                <span>Fade Effect</span>
              </label>
              <span className="text-[9.5px] font-mono text-cyan-400">
                {STATIC_FADE_OPTIONS[bannerForm.staticFade]?.label || 'Solid (Off)'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800">
              {Object.values(STATIC_FADE_OPTIONS).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    AudioService.playTerminalBeep(1000, 0.02);
                    setBannerForm(prev => ({ ...prev, staticFade: opt.id }));
                  }}
                  className={`py-1.5 px-1 rounded-lg text-center font-mono font-bold text-[11px] transition-all cursor-pointer ${
                    (bannerForm.staticFade || 'none') === opt.id
                      ? 'bg-cyan-500/25 border border-cyan-500/60 text-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.2)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {opt.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Static Glow Option */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[10.5px] font-mono text-slate-300 uppercase tracking-wider block font-bold flex items-center gap-1">
                <Sun size={12} className="text-cyan-400" />
                <span>Glow Radiance</span>
              </label>
              <span className="text-[9.5px] font-mono text-cyan-400">
                {STATIC_GLOW_OPTIONS[bannerForm.staticGlow]?.label || 'Subtle Neon'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800">
              {Object.values(STATIC_GLOW_OPTIONS).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    AudioService.playTerminalBeep(1000, 0.02);
                    setBannerForm(prev => ({ ...prev, staticGlow: opt.id }));
                  }}
                  className={`py-1.5 px-1 rounded-lg text-center font-mono font-bold text-[11px] transition-all cursor-pointer ${
                    (bannerForm.staticGlow || 'subtle') === opt.id
                      ? 'bg-cyan-500/25 border border-cyan-500/60 text-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.2)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {opt.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )}

    {/* Frame & Background Style (Cyber-Gel Frame vs. Clean Text Only) */}
    <div className="space-y-1.5 p-3 rounded-xl bg-slate-950/80 border border-slate-800">
      <div className="flex items-center justify-between">
        <label className="text-[10.5px] font-mono text-cyan-400 uppercase tracking-widest block font-bold flex items-center gap-1.5">
          <Layers size={13} />
          <span>Frame &amp; Background Style</span>
        </label>
        <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">
          {bannerForm.showBackground !== false ? 'Cyber-Gel Frame' : 'Clean Text Only'}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => {
            AudioService.playTerminalBeep(1000, 0.02);
            setBannerForm(prev => ({ ...prev, showBackground: true }));
          }}
          className={`py-2 px-3 rounded-lg font-mono font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
            bannerForm.showBackground !== false
              ? 'bg-cyan-500/25 border border-cyan-500/60 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.25)]'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
          }`}
        >
          <Shield size={14} />
          <span>Cyber-Gel Frame</span>
        </button>

        <button
          type="button"
          onClick={() => {
            AudioService.playTerminalBeep(1000, 0.02);
            setBannerForm(prev => ({ ...prev, showBackground: false }));
          }}
          className={`py-2 px-3 rounded-lg font-mono font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
            bannerForm.showBackground === false
              ? 'bg-cyan-500/25 border border-cyan-500/60 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.25)]'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
          }`}
        >
          <Sparkles size={14} />
          <span>Clean Text Only</span>
        </button>
      </div>
      <p className="text-[10px] text-slate-500 font-mono">
        {bannerForm.showBackground !== false
          ? 'Framed: Full cyber-gel backdrop, glowing border, accent line, and beacon pulsing dots.'
          : 'Clean: No frame, no pulsing dots, no gel background — displays colored text directly.'}
      </p>
    </div>

    {/* Sci-Fi Color Palette */}
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-[10.5px] font-mono text-slate-400 uppercase tracking-widest block font-bold">
          Sci-Fi Color Palette ({AVAILABLE_BANNER_COLORS.length} Available Colors)
        </label>
        <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">
          {BANNER_COLOR_THEMES[bannerForm.colorTheme]?.label}
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {AVAILABLE_BANNER_COLORS.map((colorKey) => {
          const theme = BANNER_COLOR_THEMES[colorKey];
          if (!theme) return null;
          const isSelected = bannerForm.colorTheme === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1100, 0.02);
                setBannerForm(prev => ({ ...prev, colorTheme: theme.id }));
              }}
              className={`p-2 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                isSelected
                  ? `${theme.border} ${theme.bg} ${theme.boxGlow} ring-1 ring-white/30`
                  : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 opacity-70 hover:opacity-100'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span 
                  className="w-3.5 h-3.5 rounded-full border border-white/40 shrink-0 shadow-sm" 
                  style={{ backgroundColor: theme.hex }}
                />
                <span className={`text-[11px] font-mono font-bold truncate ${theme.text}`}>
                  {theme.id.charAt(0).toUpperCase() + theme.id.slice(1)}
                </span>
              </div>
              {isSelected && <Check size={13} className={theme.text} />}
            </button>
          );
        })}
      </div>
    </div>

    {/* Category Icon and Badge Tag */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {/* Icon Picker */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[10.5px] font-mono text-slate-400 uppercase tracking-widest block font-bold">
            Category Icon
          </label>
          <span className="text-[10px] font-mono text-slate-500 uppercase">
            {bannerForm.icon === 'none' ? 'No Icon' : bannerForm.icon || 'Default'}
          </span>
        </div>
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800 justify-between">
          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(1100, 0.02);
              setBannerForm(prev => ({ ...prev, icon: 'none' }));
            }}
            className={`p-2 rounded-lg transition-all cursor-pointer ${
              bannerForm.icon === 'none' 
                ? 'bg-cyan-500/25 border border-cyan-500/60 text-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.25)]' 
                : 'text-slate-400 hover:text-white'
            }`}
            title="None (No Icon)"
            aria-label="None (No Icon)"
          >
            <Ban size={15} />
          </button>
          {Object.entries(BANNER_ICON_COMPONENTS).map(([key, Comp]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1100, 0.02);
                setBannerForm(prev => ({ ...prev, icon: key }));
              }}
              className={`p-2 rounded-lg transition-all cursor-pointer ${
                bannerForm.icon === key 
                  ? 'bg-cyan-500/25 border border-cyan-500/60 text-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.25)]' 
                  : 'text-slate-400 hover:text-white'
              }`}
              title={key}
            >
              <Comp size={15} />
            </button>
          ))}
        </div>
      </div>

      {/* Badge Text */}
      <div className="space-y-1.5">
        <label className="text-[10.5px] font-mono text-slate-400 uppercase tracking-widest block font-bold">
          Badge Header Label
        </label>
        <input
          type="text"
          value={bannerForm.badge}
          onChange={(e) => setBannerForm(prev => ({ ...prev, badge: e.target.value.toUpperCase() }))}
          placeholder={marqueeSubTab === 'bottom' ? "SYSTEM TELEMETRY" : "TACTICAL BROADCAST"}
          maxLength={30}
          className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-400 text-slate-200 outline-none text-xs font-mono uppercase"
        />
      </div>
    </div>

    {/* Optional Target Route or URL (Clickable Marquee Navigation) */}
    <div className="space-y-1.5 pt-1">
      <div className="flex items-center justify-between">
        <label className="text-[10.5px] font-mono text-slate-400 uppercase tracking-widest block font-bold flex items-center gap-1.5">
          <ExternalLink size={12} className="text-cyan-400" />
          <span>Optional Target Route or URL (Click Marquee to Navigate)</span>
        </label>
        <span className="text-[10px] font-mono text-cyan-400">
          {bannerForm.linkUrl?.trim() ? 'CLICKABLE • FAINT PULSE ACTIVE' : 'DISPLAY ONLY'}
        </span>
      </div>
      <input
        type="text"
        data-testid="marquee-target-url-input"
        value={bannerForm.linkUrl || ''}
        onChange={(e) => setBannerForm(prev => ({ ...prev, linkUrl: e.target.value }))}
        placeholder="e.g. /comms, /folio, /dbm, or https://..."
        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-400 text-slate-200 outline-none text-xs font-mono"
      />
    </div>
  </div>
  );
};

export default SettingsMarqueeTab;
