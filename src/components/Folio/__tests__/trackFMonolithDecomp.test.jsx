import React, { useRef, useState } from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { IdentityPillarModalShell } from '../tabs/identity/IdentityPillarModalShell';
import { FeaturesHindrancesPanel } from '../tabs/features/FeaturesHindrancesPanel';
import { TacticalSkillsDeck } from '../views/tactical/TacticalSkillsDeck';
import { TacticalPropertyDeck } from '../views/tactical/TacticalPropertyDeck';

describe('Track F Wave 2: Extracted Identity, Features & Tactical Modules', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('IdentityPillarModalShell renders children, switches pillars, and confirms close', () => {
    const openPillarModal = vi.fn();
    const handleConfirmAndClose = vi.fn();

    function Wrapper() {
      const dropdownRef = useRef(null);
      const backdropRef = useRef(false);
      const [isOpen, setIsOpen] = useState(false);
      return (
        <IdentityPillarModalShell
          activePillarModal="species"
          pillarDropdownRef={dropdownRef}
          isPillarDropdownOpen={isOpen}
          setIsPillarDropdownOpen={setIsOpen}
          getPillarStatus={() => ({ label: 'Ready', isReady: true, badgeClass: 'border-emerald-500 text-emerald-300' })}
          openPillarModal={openPillarModal}
          handleBackdropMouseDown={vi.fn()}
          handleBackdropClick={vi.fn()}
          backdropMouseDownRef={backdropRef}
          handleRequestCloseModal={vi.fn()}
          handleConfirmAndClose={handleConfirmAndClose}
        >
          <div>Species Config Body</div>
        </IdentityPillarModalShell>
      );
    }

    render(<Wrapper />);
    expect(screen.getByText('Species Config Body')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Pillar:/i }));
    fireEvent.click(screen.getByRole('button', { name: /Faction/i }));
    expect(openPillarModal).toHaveBeenCalledWith('faction');

    fireEvent.click(screen.getByRole('button', { name: /Confirm & Close/i }));
    expect(handleConfirmAndClose).toHaveBeenCalledTimes(1);
  });

  it('FeaturesHindrancesPanel renders hindrances list, refund badge, and remove handler', () => {
    const handleRemoveHindrance = vi.fn();
    render(
      <FeaturesHindrancesPanel
        hindrancesList={[
          { originalIndex: 0, sourceIndex: 0, name: 'Code of Honor', cp: 3, description: 'Strict moral oath.' }
        ]}
        totalHindrancesRefund={3}
        isAdmin={false}
        onOpenAssetModal={null}
        onOpenSelectorModal={null}
        handleOpenHindranceDataset={vi.fn()}
        handleRemoveHindrance={handleRemoveHindrance}
      />
    );

    expect(screen.getByText('Code of Honor')).toBeInTheDocument();
    expect(screen.getByText('-3 CP Refund')).toBeInTheDocument();

    fireEvent.click(screen.getByTitle('Remove hindrance'));
    expect(handleRemoveHindrance).toHaveBeenCalledTimes(1);
  });

  it('TacticalSkillsDeck renders trained skill groups and invokes handleRollCheck', () => {
    const handleRollCheck = vi.fn();
    render(
      <TacticalSkillsDeck
        trainedSkillsByGroup={[
          {
            key: 'combat',
            label: 'Combat Skills',
            skills: [
              { id: 'combat-firearms', name: 'Firearms', rank: 4, attrKey: 'AGI', attrScore: 3, total: 7, group: 'combat' }
            ]
          }
        ]}
        isAdmin={false}
        handleOpenSkillDataset={vi.fn()}
        handleRollCheck={handleRollCheck}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Firearms/i }));
    expect(handleRollCheck).toHaveBeenCalledWith('Firearms Check', 7);
  });

  it('TacticalPropertyDeck filters items, toggles categories, and rolls attack/damage', () => {
    const toggleCategory = vi.fn();
    const handleRollCheck = vi.fn();
    const handleRollWeaponDamage = vi.fn();

    render(
      <TacticalPropertyDeck
        propertyCatalog={{
          allItems: [
            { id: 'w1', name: 'Pulse Carbine', qty: 1, weight: 6, tl: 4, damage: '2d8', attackMod: 5, desc: 'Burst energy rifle.' }
          ],
          categories: [
            {
              id: 'weaponry',
              name: 'Weaponry',
              icon: '⚔️',
              items: [
                { id: 'w1', name: 'Pulse Carbine', qty: 1, weight: 6, tl: 4, damage: '2d8', attackMod: 5, desc: 'Burst energy rifle.' }
              ]
            }
          ]
        }}
        carriedWeight={6}
        maxCapacity={200}
        isOverburdened={false}
        isEncumbered={false}
        toggleAllCategories={vi.fn()}
        propertySearchQuery=""
        setPropertySearchQuery={vi.fn()}
        openCategories={{ weaponry: true }}
        toggleCategory={toggleCategory}
        handleRollCheck={handleRollCheck}
        handleRollWeaponDamage={handleRollWeaponDamage}
      />
    );

    expect(screen.getByText('Pulse Carbine')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Hit \(\+5\)/i }));
    expect(handleRollCheck).toHaveBeenCalledWith('Pulse Carbine Attack', 5);

    fireEvent.click(screen.getByRole('button', { name: /2d8/i }));
    expect(handleRollWeaponDamage).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Weaponry/i }));
    expect(toggleCategory).toHaveBeenCalledWith('weaponry');
  });
});
