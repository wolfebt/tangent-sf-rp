import React from 'react';
import { ChevronDown, ChevronRight, Plus, Trash2, Coins, Receipt, Pencil, Check } from 'lucide-react';
import FolioTooltip from '../../shared/FolioTooltip';

export const CoreStatsWealthAndApBlock = ({ characterData, derivedStats, economyBreakdown, getArrayFromData, getNum, handleAddDebit, handleAddTradeGood, handleCycleDebtRollover, handleDeleteDebit, handleDeleteTradeGood, handleUpdateDebit, handleUpdateTradeGood, isCreditsAccordionOpen, isDebitsAccordionOpen, isRowReadOnly, isSheetLocked, payExperienceDebt, setIsCreditsAccordionOpen, setIsDebitsAccordionOpen, toggleRowEditing, updateField }) => (
  <>
          {/* Wealth & Financial Status Trait Block */}
          {(() => {
            const wealthScore = derivedStats?.wealthScore ?? 10;
            const wealthStatus = derivedStats?.wealthStatus;
            const statusName = derivedStats?.wealthStatusName || wealthStatus?.name || 'Middle Class';
            const autoBuyCr = derivedStats?.wealthAutoBuyCr ?? 600;
            const creditValue = derivedStats?.wealthCreditValue ?? 600;
            const breakdown = derivedStats?.wealthBreakdown || {};
            const customWealthMod = getNum('wealth-score-mod', 0);

            // Credits & Debits totals
            const rawCredits = characterData['credits'] ?? characterData['wealth-credits'] ?? 0;
            const liquidCredits = Math.max(0, parseInt(rawCredits, 10) || 0);

            const tradeGoods = getArrayFromData('trade-goods', 'wealth-trade-goods');
            const totalTradeGoodsCr = tradeGoods.reduce((sum, item) => sum + (Number(item?.creditValue) || 0), 0);
            const totalLiquidCr = liquidCredits + totalTradeGoodsCr;

            const debits = getArrayFromData('debits', 'wealth-debits');
            const totalDebtCr = debits.reduce((sum, item) => sum + (Number(item?.amount) || 0), 0);
            const netLiquidPosition = totalLiquidCr - totalDebtCr;

            const getStatusBadgeStyle = (name) => {
              switch (name) {
                case 'Indebted':
                case 'Impoverished':
                  return 'bg-rose-950/80 text-rose-300 border-rose-500/50 shadow-[0_0_8px_rgba(244,63,94,0.3)]';
                case 'Struggling':
                  return 'bg-amber-950/80 text-amber-300 border-amber-500/50 shadow-[0_0_8px_rgba(245,158,11,0.3)]';
                case 'Middle Class':
                  return 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50 shadow-[0_0_8px_rgba(16,185,129,0.3)]';
                case 'Affluent':
                  return 'bg-cyan-950/80 text-cyan-300 border-cyan-500/50 shadow-[0_0_8px_rgba(6,182,212,0.3)]';
                case 'Wealthy':
                  return 'bg-blue-950/80 text-blue-300 border-blue-500/50 shadow-[0_0_8px_rgba(59,130,246,0.3)]';
                case 'Hegemon':
                case 'Industrialist':
                  return 'bg-purple-950/80 text-purple-300 border-purple-500/50 shadow-[0_0_8px_rgba(168,85,247,0.3)]';
                case 'Dynastic':
                case 'System Lord':
                case 'Sector Ruler':
                case 'Faction Ruler':
                  return 'bg-yellow-950/80 text-yellow-300 border-yellow-500/50 shadow-[0_0_8px_rgba(234,179,8,0.3)]';
                default:
                  return 'bg-slate-800 text-slate-300 border-slate-700';
              }
            };

            const traitFeatureMod = breakdown.traitFeatureMod ?? 0;
            const formulaText = `WS ${wealthScore} = Occu Base (${breakdown.occupationBase ?? 2}) + Origin (${(breakdown.originMod ?? 0) >= 0 ? '+' : ''}${breakdown.originMod ?? 0}) + Faction (${(breakdown.factionMod ?? 0) >= 0 ? '+' : ''}${breakdown.factionMod ?? 0}) + TL (${(breakdown.tlMod ?? 0) >= 0 ? '+' : ''}${breakdown.tlMod ?? 0}) + Vocation (${(breakdown.skillBonus ?? 0) >= 0 ? '+' : ''}${breakdown.skillBonus ?? 0})${traitFeatureMod !== 0 ? ` + Traits/Features (${traitFeatureMod >= 0 ? '+' : ''}${traitFeatureMod})` : ''}${customWealthMod !== 0 ? ` + Mod (${customWealthMod >= 0 ? '+' : ''}${customWealthMod})` : ''}`;

            return (
              <div className="bg-slate-900/60 border border-amber-900/50 rounded-lg p-2 space-y-1.5 shadow-sm">
                <div className="flex items-center justify-between border-b border-amber-900/60 pb-1 gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-xs shrink-0">💎</span>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 truncate">
                      Wealth &amp; Status
                    </h3>
                  </div>
                </div>

                {/* Unified Wealth Score & Financial Status Block */}
                <FolioTooltip
                  title={`Wealth Score: ${wealthScore} (${statusName})`}
                  badge="EUFT Baseline"
                  badgeColor="amber"
                  description={`Base WS ${breakdown.occupationBase ?? 2} (${breakdown.occupation || 'Standard'}). Standard lifestyle: ${wealthStatus?.lifestyle || 'Stable dwelling'}. Net worth benchmark is ${wealthStatus?.netWorth || '~25k Cr'}. Single-transaction auto-buy threshold is ${autoBuyCr.toLocaleString()} Cr (Crafting DC ≤ ${wealthScore}) without depletion checks or lifestyle reduction.`}
                  formula={formulaText}
                  cost={`Auto-Buy: ${autoBuyCr.toLocaleString()} Cr | Net: ${wealthStatus?.netWorth || '~25k Cr'}`}
                  tags={['Wealth Score', statusName, `${autoBuyCr.toLocaleString()} Cr Auto-Buy`, 'EUFT Golden Rule', wealthStatus?.lifestyle || 'Standard']}
                >
                  <div className="flex flex-col justify-between bg-slate-800/40 px-2.5 py-1.5 rounded border border-slate-700/80 gap-1.5 hover:border-amber-500/40 transition-colors">
                    {/* Row 1: Wealth Score & Status / Net */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300 leading-tight">
                            Wealth Score
                          </span>
                          <span className="text-[8.5px] text-slate-400 font-mono">(WS)</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0 ml-1">
                          {isSheetLocked ? (
                            <span className="text-sm font-mono font-bold text-amber-300 px-1 py-0.5">
                              {wealthScore}
                            </span>
                          ) : (
                            <div className="flex items-center gap-1">
                              <span className="text-sm font-mono font-bold text-amber-300">
                                {wealthScore}
                              </span>
                              <input
                                type="number"
                                title="Custom / situational Wealth Score modifier"
                                placeholder="±Mod"
                                value={customWealthMod || ''}
                                onChange={(e) => updateField('wealth-score-mod', parseInt(e.target.value, 10) || 0)}
                                className="w-10 h-6 bg-slate-950 border border-slate-700 focus:border-amber-400 rounded px-1 py-0.5 text-[10px] font-mono text-center font-bold text-slate-100 outline-none transition-colors"
                              />
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border shrink-0 ${getStatusBadgeStyle(statusName)}`}>
                          {statusName}
                        </span>
                        <span className="text-[9px] font-mono text-slate-400 shrink-0">
                          Net: {wealthStatus?.netWorth || '~25k Cr'}
                        </span>
                      </div>
                    </div>

                    {/* Row 2: Occupation Base & Single Purchase */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[8.5px] font-mono leading-none text-slate-400 truncate">
                        Base {breakdown.occupationBase ?? 2} | {breakdown.occupation || 'Occu'}
                      </span>
                      <span className="text-[9px] font-mono text-slate-400 shrink-0">
                        Single Purchase: {autoBuyCr >= 1000000 ? `${(autoBuyCr / 1000000).toFixed(1)}M Cr` : autoBuyCr >= 1000 ? `${(autoBuyCr / 1000).toFixed(1)}k Cr` : `${autoBuyCr} Cr`}
                      </span>
                    </div>
                  </div>
                </FolioTooltip>

                {/* ═══════════════════════════════════════════════════════════ */}
                {/* ACCORDIONS: CREDITS (LIQUID ASSETS) & DEBITS (LIABILITIES) */}
                {/* ═══════════════════════════════════════════════════════════ */}
                <div className="space-y-1.5 pt-1.5 border-t border-amber-900/40">
                  {/* 1. Credits Accordion: Liquid Assets */}
                  <div className="border border-cyan-900/60 rounded bg-slate-950/40 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setIsCreditsAccordionOpen(prev => !prev)}
                      className="w-full flex items-center justify-between p-2 hover:bg-slate-800/50 transition-colors text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        {isCreditsAccordionOpen ? (
                          <ChevronDown className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                        <Coins className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                          Liquid Assets
                        </span>
                        <span className="text-[9px] font-mono text-slate-400 hidden sm:inline">
                          ({tradeGoods.length} {tradeGoods.length === 1 ? 'custom asset' : 'custom assets'})
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 font-mono text-[10px]">
                        <span className="px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-bold">
                          {totalLiquidCr.toLocaleString()} Cr Total
                        </span>
                      </div>
                    </button>

                    {isCreditsAccordionOpen && (
                      <div className="p-2 pt-0 space-y-2 border-t border-cyan-950">
                        {/* Primary Liquid Credits Field */}
                        <div className="bg-slate-900/70 p-2 rounded border border-slate-700/80 flex flex-wrap items-center justify-between gap-2 mt-2">
                          <div className="flex flex-col">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs">🪙</span>
                              <label htmlFor="wealth-credits-input" className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 cursor-pointer">
                                Liquid Standard Credits (Cr)
                              </label>
                            </div>
                            <span className="text-[9px] font-mono text-slate-400">
                              Direct spendable universal credit reserves
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            {isSheetLocked ? (
                              <span className="text-sm font-mono font-bold text-cyan-300 px-2 py-0.5 bg-slate-950 rounded border border-slate-800">
                                {liquidCredits.toLocaleString()} Cr
                              </span>
                            ) : (
                              <div className="relative flex items-center">
                                <input
                                  id="wealth-credits-input"
                                  type="number"
                                  min="0"
                                  value={liquidCredits}
                                  onChange={(e) => {
                                    const val = Math.max(0, parseInt(e.target.value, 10) || 0);
                                    updateField('credits', val);
                                    updateField('wealth-credits', val);
                                  }}
                                  className="w-28 h-7 bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded px-2 text-xs font-mono text-right font-bold text-cyan-200 outline-none transition-colors"
                                  placeholder="0"
                                />
                                <span className="ml-1 text-[10px] font-mono text-slate-400">Cr</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Trade Goods & Custom Currencies Table */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                              Trade Goods &amp; Currencies
                            </span>
                            {!isSheetLocked && (
                              <button
                                type="button"
                                onClick={handleAddTradeGood}
                                className="px-2 py-0.5 rounded bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/50 text-[9.5px] font-bold text-cyan-300 transition-colors flex items-center gap-1 shadow-sm cursor-pointer"
                              >
                                <Plus className="w-3 h-3" /> Add Good / Currency
                              </button>
                            )}
                          </div>

                          {tradeGoods.length === 0 ? (
                            <div className="p-2 rounded bg-slate-900/40 border border-dashed border-slate-800 text-center">
                              <span className="text-[10px] text-slate-500 italic">
                                No custom trade goods or regional currencies recorded. Click "+ Add Good / Currency" to log materials, cargo, or local specie.
                              </span>
                            </div>
                          ) : (
                            <div className="space-y-1">
                              {tradeGoods.map((item, idx) => (
                                <div 
                                  key={item.id || idx}
                                  className="bg-slate-900/80 p-1.5 rounded border border-slate-700/80 flex flex-wrap sm:flex-nowrap items-center gap-1.5 text-xs hover:border-cyan-500/40 transition-colors"
                                >
                                  {/* Goods Classification (Currency or Material) */}
                                  <div className="w-24 shrink-0">
                                    {isRowReadOnly(item, idx) ? (
                                      <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 border border-slate-700 block text-center">
                                        {item.goods || 'material'}
                                      </span>
                                    ) : (
                                      <select
                                        value={item.goods || 'material'}
                                        onChange={(e) => handleUpdateTradeGood(idx, 'goods', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded px-1.5 py-1 text-[10px] font-mono text-cyan-300 outline-none cursor-pointer uppercase font-bold"
                                        title="Goods classification (currency or material)"
                                      >
                                        <option value="material">Material</option>
                                        <option value="currency">Currency</option>
                                        <option value="commodity">Commodity</option>
                                      </select>
                                    )}
                                  </div>

                                  {/* Description / Name */}
                                  <div className="flex-1 min-w-[120px]">
                                    {isRowReadOnly(item, idx) ? (
                                      <span className="text-[11px] font-bold text-slate-200 px-1 truncate block">
                                        {item.name || 'Unnamed Good'}
                                      </span>
                                    ) : (
                                      <input
                                        type="text"
                                        placeholder="Good or currency description..."
                                        value={item.name || ''}
                                        onChange={(e) => handleUpdateTradeGood(idx, 'name', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded px-2 py-1 text-[11px] text-slate-100 outline-none transition-colors"
                                      />
                                    )}
                                  </div>

                                  {/* Amount / Qty */}
                                  <div className="w-16 shrink-0">
                                    {isRowReadOnly(item, idx) ? (
                                      <span className="text-[11px] font-mono text-slate-300 block text-center">
                                        x{item.amount || 1}
                                      </span>
                                    ) : (
                                      <input
                                        type="number"
                                        min="0"
                                        placeholder="Qty"
                                        value={item.amount ?? 1}
                                        onChange={(e) => handleUpdateTradeGood(idx, 'amount', parseInt(e.target.value, 10) || 0)}
                                        className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded px-1.5 py-1 text-[10px] font-mono text-center text-slate-200 outline-none transition-colors"
                                        title="Amount / Units"
                                      />
                                    )}
                                  </div>

                                  {/* Credit Value */}
                                  <div className="w-24 shrink-0">
                                    {isRowReadOnly(item, idx) ? (
                                      <span className="text-[11px] font-mono font-bold text-amber-300 block text-right pr-1">
                                        {(Number(item.creditValue) || 0).toLocaleString()} Cr
                                      </span>
                                    ) : (
                                      <div className="relative flex items-center">
                                        <input
                                          type="number"
                                          min="0"
                                          placeholder="Cr Value"
                                          value={item.creditValue ?? 0}
                                          onChange={(e) => handleUpdateTradeGood(idx, 'creditValue', parseInt(e.target.value, 10) || 0)}
                                          className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded px-1.5 py-1 text-[10px] font-mono text-right font-bold text-amber-300 outline-none transition-colors"
                                          title="Credit Value (Cr)"
                                        />
                                        <span className="ml-1 text-[9px] font-mono text-slate-400">Cr</span>
                                      </div>
                                    )}
                                  </div>

                                  {/* Edit / Done / Delete actions */}
                                  {!isSheetLocked && (
                                    <div className="flex items-center gap-0.5 shrink-0">
                                      {isRowReadOnly(item, idx) ? (
                                        <button
                                          type="button"
                                          onClick={() => toggleRowEditing(item, idx)}
                                          className="p-1 text-slate-500 hover:text-cyan-300 transition-colors cursor-pointer shrink-0"
                                          title="Edit item"
                                        >
                                          <Pencil className="w-3.5 h-3.5" />
                                        </button>
                                      ) : (
                                        <>
                                          <button
                                            type="button"
                                            onClick={() => toggleRowEditing(item, idx)}
                                            className="p-1 text-slate-500 hover:text-emerald-400 transition-colors cursor-pointer shrink-0"
                                            title="Done editing"
                                          >
                                            <Check className="w-3.5 h-3.5" />
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => handleDeleteTradeGood(idx)}
                                            className="p-1 text-slate-500 hover:text-red-400 transition-colors cursor-pointer shrink-0"
                                            title="Remove item"
                                          >
                                            <Trash2 className="w-3.5 h-3.5" />
                                          </button>
                                        </>
                                      )}
                                    </div>
                                  )}
                                </div>
                              ))}

                              {/* Subtotal row */}
                              <div className="flex justify-between items-center px-2 py-1 text-[10px] font-mono text-slate-400 border-t border-slate-800">
                                <span>Goods Subtotal: <strong className="text-amber-300">{totalTradeGoodsCr.toLocaleString()} Cr</strong></span>
                                <span>Total Liquid Wealth: <strong className="text-cyan-300">{totalLiquidCr.toLocaleString()} Cr</strong></span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 2. Debits Accordion: Debts */}
                  <div className="border border-rose-900/60 rounded bg-slate-950/40 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setIsDebitsAccordionOpen(prev => !prev)}
                      className="w-full flex items-center justify-between p-2 hover:bg-slate-800/50 transition-colors text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        {isDebitsAccordionOpen ? (
                          <ChevronDown className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                        <Receipt className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-rose-300">
                          Debts
                        </span>
                        <span className="text-[9px] font-mono text-slate-400 hidden sm:inline">
                          ({debits.length} {debits.length === 1 ? 'liability' : 'liabilities'})
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 font-mono text-[10px]">
                        <span className={`px-1.5 py-0.5 rounded font-bold border ${totalDebtCr > 0 ? 'bg-rose-950/80 border-rose-500/50 text-rose-300' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                          {totalDebtCr > 0 ? `-${totalDebtCr.toLocaleString()} Cr Debt` : 'Debt-Free'}
                        </span>
                      </div>
                    </button>

                    {isDebitsAccordionOpen && (
                      <div className="p-2 pt-0 space-y-2 border-t border-rose-950">
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                            Outstanding Debts, Mortgages &amp; Liens
                          </span>
                          {!isSheetLocked && (
                            <button
                              type="button"
                              onClick={handleAddDebit}
                              className="px-2 py-0.5 rounded bg-rose-950/80 hover:bg-rose-900 border border-rose-500/50 text-[9.5px] font-bold text-rose-300 transition-colors flex items-center gap-1 shadow-sm cursor-pointer"
                            >
                              <Plus className="w-3 h-3" /> Add Debt
                            </button>
                          )}
                        </div>

                        {debits.length === 0 ? (
                          <div className="p-2 rounded bg-slate-900/40 border border-dashed border-slate-800 text-center">
                            <span className="text-[10px] text-slate-500 italic">
                              No active debts or financial liens recorded. Persona has zero recorded debt.
                            </span>
                          </div>
                        ) : (
                          <div className="space-y-1.5">
                            {/* Wealth Cycle Rollover Bar */}
                            {!isSheetLocked && (
                              <div className="p-2 rounded bg-slate-900/90 border border-amber-800/50 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
                                <div className="text-slate-300">
                                  <span className="font-bold text-amber-300 uppercase">Cycle Wealth Rollover:</span>{' '}
                                  <span>Pay off debt (or part up to <strong className="text-cyan-300">{creditValue.toLocaleString()} Cr</strong> WS capacity), or mark unpaid issue.</span>
                                </div>
                                <div className="flex flex-wrap items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => handleCycleDebtRollover('rollover')}
                                    className="px-2 py-0.5 rounded bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-300 font-bold cursor-pointer transition-colors"
                                    title={`Apply cycle WS purchasing power (${creditValue.toLocaleString()} Cr) toward active debts`}
                                  >
                                    ↻ Rollover Pay ({creditValue.toLocaleString()} Cr)
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleCycleDebtRollover('full')}
                                    className="px-2 py-0.5 rounded bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/50 text-emerald-300 font-bold cursor-pointer transition-colors"
                                    title="Pay off all outstanding cycle debts in full"
                                  >
                                    ✓ Pay All Off
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleCycleDebtRollover('unpaid')}
                                    className="px-2 py-0.5 rounded bg-rose-950 hover:bg-rose-900 border border-rose-500/50 text-rose-300 font-bold cursor-pointer transition-colors"
                                    title="Debt not paid this cycle due to an issue or default — debt remains with -2 WS & creditor repercussions"
                                  >
                                    ⚠️ Unpaid / Issue
                                  </button>
                                </div>
                              </div>
                            )}

                            {debits.map((item, idx) => {
                              const isDelinquent = item.status === 'delinquent' || (Number(item.missedCycles) || 0) > 0;
                              return (
                                <div 
                                  key={item.id || idx}
                                  className={`bg-slate-900/80 p-1.5 rounded border flex flex-wrap sm:flex-nowrap items-center gap-1.5 text-xs transition-colors ${
                                    isDelinquent
                                      ? 'border-rose-500/70 bg-rose-950/20'
                                      : 'border-slate-700/80 hover:border-rose-500/40'
                                  }`}
                                >
                                  {/* Amount (Cr) */}
                                  <div className="w-28 shrink-0">
                                    {isRowReadOnly(item, idx) ? (
                                      <span className="text-[11px] font-mono font-bold text-rose-300 block">
                                        -{(Number(item.amount) || 0).toLocaleString()} Cr
                                      </span>
                                    ) : (
                                      <div className="relative flex items-center">
                                        <input
                                          type="number"
                                          min="0"
                                          placeholder="Debt (Cr)"
                                          value={item.amount ?? 0}
                                          onChange={(e) => handleUpdateDebit(idx, 'amount', parseInt(e.target.value, 10) || 0)}
                                          className="w-full bg-slate-950 border border-slate-700 focus:border-rose-400 rounded px-1.5 py-1 text-[10px] font-mono text-right font-bold text-rose-300 outline-none transition-colors"
                                          title="Amount owed in Credits"
                                        />
                                        <span className="ml-1 text-[9px] font-mono text-slate-400">Cr</span>
                                      </div>
                                    )}
                                  </div>

                                  {/* Debtor / Creditor & Cycle Badge */}
                                  <div className="w-40 shrink-0">
                                    {isRowReadOnly(item, idx) ? (
                                      <div className="truncate">
                                        <span className="text-[11px] font-bold text-slate-200 truncate block">
                                          {item.debtor || 'Unspecified Creditor'}
                                        </span>
                                        <span className={`text-[9px] font-mono block truncate ${isDelinquent ? 'text-rose-400 font-bold' : 'text-amber-300/80'}`}>
                                          {isDelinquent
                                            ? `⚠️ Delinquent (${item.missedCycles || 1}x missed • -2 WS)`
                                            : (item.repaymentCycle || 'Due: Next Cycle')}
                                        </span>
                                      </div>
                                    ) : (
                                      <input
                                        type="text"
                                        placeholder="Debtor / Creditor..."
                                        value={item.debtor || ''}
                                        onChange={(e) => handleUpdateDebit(idx, 'debtor', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-700 focus:border-rose-400 rounded px-2 py-1 text-[11px] text-slate-100 outline-none transition-colors"
                                      />
                                    )}
                                  </div>

                                  {/* Notes / Terms */}
                                  <div className="flex-1 min-w-[140px]">
                                    {isRowReadOnly(item, idx) ? (
                                      <span className="text-[10px] text-slate-400 truncate block italic">
                                        {item.notes || 'No terms noted'}
                                      </span>
                                    ) : (
                                      <input
                                        type="text"
                                        placeholder="Terms, collateral, repayment cycles, interest notes..."
                                        value={item.notes || ''}
                                        onChange={(e) => handleUpdateDebit(idx, 'notes', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-700 focus:border-rose-400 rounded px-2 py-1 text-[10px] text-slate-300 outline-none transition-colors"
                                      />
                                    )}
                                  </div>

                                  {/* Per-row Rollover & Edit / Done / Delete actions */}
                                  {!isSheetLocked && (
                                    <div className="flex items-center gap-0.5 shrink-0">
                                      {isRowReadOnly(item, idx) ? (
                                        <>
                                          <button
                                            type="button"
                                            onClick={() => handleCycleDebtRollover('rollover', idx)}
                                            className="px-1.5 py-0.5 rounded bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-700/50 text-[9px] font-mono text-cyan-300 cursor-pointer shrink-0"
                                            title="Rollover: Apply WS purchasing power toward this debt"
                                          >
                                            Pay
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => handleCycleDebtRollover('unpaid', idx)}
                                            className="px-1.5 py-0.5 rounded bg-rose-950/80 hover:bg-rose-900 border border-rose-700/50 text-[9px] font-mono text-rose-300 cursor-pointer shrink-0"
                                            title="Mark unpaid / issue for this cycle (triggers -2 WS delinquent repercussion)"
                                          >
                                            Issue
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => toggleRowEditing(item, idx)}
                                            className="p-1 text-slate-500 hover:text-rose-300 transition-colors cursor-pointer shrink-0"
                                            title="Edit debt"
                                          >
                                            <Pencil className="w-3.5 h-3.5" />
                                          </button>
                                        </>
                                      ) : (
                                        <>
                                          <button
                                            type="button"
                                            onClick={() => toggleRowEditing(item, idx)}
                                            className="p-1 text-slate-500 hover:text-emerald-400 transition-colors cursor-pointer shrink-0"
                                            title="Done editing"
                                          >
                                            <Check className="w-3.5 h-3.5" />
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => handleDeleteDebit(idx)}
                                            className="p-1 text-slate-500 hover:text-red-400 transition-colors cursor-pointer shrink-0"
                                            title="Remove debt"
                                          >
                                            <Trash2 className="w-3.5 h-3.5" />
                                          </button>
                                        </>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}

                            {/* Subtotal row */}
                            <div className="flex justify-between items-center px-2 py-1 text-[10px] font-mono text-slate-400 border-t border-slate-800">
                              <span>Total Outstanding Debt: <strong className="text-rose-400">-{totalDebtCr.toLocaleString()} Cr</strong></span>
                              <span>Net Liquid Position: <strong className={netLiquidPosition >= 0 ? 'text-emerald-400' : 'text-rose-400'}>{netLiquidPosition >= 0 ? `+${netLiquidPosition.toLocaleString()}` : netLiquidPosition.toLocaleString()} Cr</strong></span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Advancement Points (AP) Block */}
          <div className="bg-slate-900/60 border border-emerald-900/50 rounded-lg p-2.5 space-y-2">
            <div className="flex flex-wrap justify-between items-center border-b border-emerald-900/60 pb-1.5 gap-2">
              <div className="flex items-center gap-2">
                <span className="text-sm">🎖️</span>
                <FolioTooltip
                  title="Advancement Points (AP)"
                  badge="Heroic Advancement"
                  badgeColor="emerald"
                  description="System of persona progression. Advancement Points (AP) are converted 1:1 into Creation Points (CP) to buy attribute points, skills, and features."
                  formula="1 AP = 1 CP"
                  tags={['Advancement', 'AP', 'CP']}
                  showInfoIcon={true}
                >
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 hover:text-emerald-300 transition-colors">
                    Advancement Points
                  </h3>
                </FolioTooltip>
              </div>
            </div>

            {/* Advancement Telemetry Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-center font-mono">
              {(() => {
                const earnedAP = Number(characterData?.earned_ap || 0);
                const availableAP = economyBreakdown?.availableAP ?? earnedAP;
                const spentAP = Number(characterData?.spent_ap || 0);
                const debt = Number(characterData?.experience_debt || 0);

                return (
                  <>
                    <FolioTooltip
                      title="Earned Advancement Points"
                      badge="Lifetime Total"
                      badgeColor="emerald"
                      description="Total career Advancement Points awarded by the Architect for session attendance, roleplay, and mission completions."
                      formula={`Total: +${earnedAP} AP`}
                    >
                      <div className="p-1.5 py-1 rounded border bg-slate-800/50 border-emerald-700/60 text-center flex flex-col justify-between w-full hover:border-emerald-400 transition-colors">
                        <span className="text-[9.5px] uppercase font-bold text-emerald-400 leading-tight">Earned AP</span>
                        <span className="text-sm font-black text-emerald-300 leading-tight my-0.5">+{earnedAP}</span>
                        <span className="text-[8px] text-slate-500 leading-tight">Lifetime Total</span>
                      </div>
                    </FolioTooltip>

                    <FolioTooltip
                      title="Available Advancement Points"
                      badge="Advancement Capital"
                      badgeColor="cyan"
                      description="Unspent Advancement Points ready to be invested into attributes (5 AP), skills (1 AP), or features (3 AP)."
                      formula={`Available: ${availableAP} AP`}
                    >
                      <div className="p-1.5 py-1 rounded border bg-slate-800/50 border-cyan-700/60 text-center flex flex-col justify-between w-full hover:border-cyan-400 transition-colors">
                        <span className="text-[9.5px] uppercase font-bold text-cyan-300 leading-tight">Available</span>
                        <span className="text-sm font-black text-cyan-200 leading-tight my-0.5">{availableAP}</span>
                        <span className="text-[8px] text-slate-500 leading-tight">Unspent AP</span>
                      </div>
                    </FolioTooltip>

                    <FolioTooltip
                      title="Spent Advancement Points"
                      badge="Invested Progression"
                      badgeColor="slate"
                      description="Total Advancement Points allocated towards persona growth across attributes, skills, and traits."
                      formula={`Invested: ${spentAP} AP`}
                    >
                      <div className="p-1.5 py-1 rounded border bg-slate-800/50 border-slate-700 text-center flex flex-col justify-between w-full hover:border-slate-500 transition-colors">
                        <span className="text-[9.5px] uppercase font-bold text-slate-400 leading-tight">Spent AP</span>
                        <span className="text-sm font-bold text-slate-200 leading-tight my-0.5">{spentAP}</span>
                        <span className="text-[8px] text-slate-500 leading-tight">Invested AP</span>
                      </div>
                    </FolioTooltip>

                    <FolioTooltip
                      title="Advancement Debt"
                      badge="Mortality Penalty"
                      badgeColor="rose"
                      description="Debt incurred when a persona undergoes emergency Revivification from death. Future earned AP will automatically repay debt first."
                      formula={debt > 0 ? `Debt: -${debt} AP` : 'Clear (No Debt)'}
                    >
                      <div className={`p-1.5 py-1 rounded border text-center flex flex-col justify-between w-full transition-colors ${
                        debt > 0 
                          ? 'bg-rose-950/40 border-rose-500/60 text-rose-300 hover:border-rose-400' 
                          : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-500'
                      }`}>
                        <span className="text-[9.5px] uppercase font-bold text-slate-400 leading-tight">AP Debt</span>
                        <span className={`text-sm font-black leading-tight my-0.5 ${debt > 0 ? 'text-rose-400' : 'text-slate-500'}`}>
                          {debt > 0 ? `-${debt}` : '0'}
                        </span>
                        <span className="text-[8px] text-slate-500 leading-tight">
                          {debt > 0 ? 'High Cost' : 'Clear'}
                        </span>
                      </div>
                    </FolioTooltip>
                  </>
                );
              })()}
            </div>

            {/* Advancement Debt Action Banner if Debt > 0 */}
            {(characterData?.experience_debt || 0) > 0 && (
              <div className="p-1.5 rounded bg-rose-950/30 border border-rose-800/40 flex items-center justify-between gap-2 text-xs">
                <span className="text-rose-300 text-[10.5px]">
                  ⚠️ <strong>AP Debt Active (-{characterData.experience_debt}):</strong> Future earned AP automatically settles debt.
                </span>
                {(economyBreakdown?.availableAP ?? characterData?.earned_ap ?? 0) > 0 && (
                  <button
                    type="button"
                    onClick={() => payExperienceDebt(1)}
                    className="px-2 py-0.5 bg-rose-900 hover:bg-rose-800 text-rose-100 rounded text-[9.5px] font-bold border border-rose-600 transition-colors shrink-0 cursor-pointer"
                    title="Pay 1 AP towards AP Debt"
                  >
                    Pay 1 AP
                  </button>
                )}
              </div>
            )}
          </div>

  </>
);

export default CoreStatsWealthAndApBlock;
