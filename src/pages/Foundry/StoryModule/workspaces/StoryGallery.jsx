/**
 * @file StoryGallery.jsx
 * @description Master Element Forge shell wrapper for ADE.
 * Tactical Maps are managed in Map Architect / Stage Setup, Situational Modifiers
 * and VTT Module compilation are consolidated in The Stage VTT workspace.
 */

import React from 'react';
import ElementForge from '../../ElementForge/ElementForge';

export const StoryGallery = ({ activeElementType, onSelectElementType }) => {
  return (
    <div className="flex-1 min-w-0 h-full flex flex-col tangent-grid-bg text-slate-200 select-none font-sans overflow-hidden">
      <div className="flex-1 min-h-0 w-full overflow-hidden">
        <ElementForge
          activeType={activeElementType}
          onSelectType={onSelectElementType}
          hideSidebar
        />
      </div>
    </div>
  );
};

export default StoryGallery;
