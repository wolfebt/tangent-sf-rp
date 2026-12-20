import React from 'react';
import Universal3dTurntable from '../Visuals/Universal3dTurntable';

/**
 * Thin Persona Folio wrapper over the shared Universal3dTurntable component.
 */
export default function Folio3dPreviewCard({ characterData }) {
  return (
    <Universal3dTurntable
      sourceSystem="PersonaFolio"
      categoryKey="Persona"
      record={characterData}
    />
  );
}
