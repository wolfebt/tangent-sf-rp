import React from 'react';

const NARRATIVE_FIELDS = [
  { key: 'summary', label: 'Executive Summary' },
  { key: 'appearance', label: 'Appearance & Bearing' },
  { key: 'voice', label: 'Voice & Mannerisms', altKeys: ['mannerisms'] },
  { key: 'backstory', label: 'Backstory & History' },
  { key: 'definingTrauma', label: 'Defining Trauma / Turning Point' },
  { key: 'greatestAccomplishment', label: 'Greatest Accomplishment' },
  { key: 'worldview', label: 'Worldview & Philosophy' },
  { key: 'deepestFear', label: 'Deepest Fear' },
  { key: 'goals', label: 'Goals & Ambitions' },
  { key: 'stakes', label: 'Stakes & Primary Conflict', altKeys: ['primaryConflict'] },
  { key: 'keyRelationships', label: 'Key Relationships' },
  { key: 'plotHooks', label: 'Plot Hooks' }
];

/**
 * Page 4 dossier block for PrintFolio combining populated NarrativeTab fields
 * with session notes & scratchpad entries.
 */
export default function PrintNarrativeSection({ characterData = {}, notes = [] }) {
  const populatedNarrative = NARRATIVE_FIELDS.map((field) => {
    const primary = String(characterData?.[field.key] || '').trim();
    const extras = (field.altKeys || [])
      .map((k) => String(characterData?.[k] || '').trim())
      .filter(Boolean);
    const combined = [primary, ...extras].filter(Boolean).join(' — ');
    return combined ? { ...field, value: combined } : null;
  }).filter(Boolean);

  const nonEmptyNotes = (Array.isArray(notes) ? notes : []).filter((n) => {
    const text = typeof n === 'object' ? String(n?.text || '') : String(n || '');
    return text.trim().length > 0;
  });

  const fillerCount = Math.max(0, 26 - populatedNarrative.length * 2 - nonEmptyNotes.length * 4);

  return (
    <div className="folio-box p-2 flex-1 flex flex-col gap-2">
      <div className="folio-section-banner text-center text-xs">
        PERSONA NARRATIVE, BACKSTORY &amp; SESSION JOURNAL
      </div>

      {populatedNarrative.length > 0 && (
        <div className="grid grid-cols-2 gap-1.5 text-[8px]">
          {populatedNarrative.map((entry) => (
            <div key={entry.key} className="p-1.5 border border-black bg-gray-50">
              <div className="font-bold uppercase text-[7px] border-b border-black pb-0.5 mb-0.5">
                {entry.label}
              </div>
              <div className="whitespace-pre-wrap leading-snug">{entry.value}</div>
            </div>
          ))}
        </div>
      )}

      <div className="flex-1 space-y-1">
        {nonEmptyNotes.map((n, i) => (
          <div key={i} className="mb-1.5 p-1.5 border border-black bg-gray-50 text-[8.5px]">
            <div className="font-bold uppercase text-[7.5px] border-b border-black pb-0.5 mb-1">
              {(typeof n === 'object' && n?.title) ? n.title : `NOTE ENTRY #${i + 1}`}
            </div>
            <div className="whitespace-pre-wrap leading-relaxed">
              {typeof n === 'object' ? n.text : n}
            </div>
          </div>
        ))}

        {Array.from({ length: fillerCount }).map((_, idx) => (
          <div key={idx} className="folio-line-row h-4"></div>
        ))}
      </div>
    </div>
  );
}
