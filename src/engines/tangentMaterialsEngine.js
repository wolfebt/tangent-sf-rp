// ═══════════════════════════════════════════════════════════
// TANGENT SF RP — SPECIAL MATERIALS & RHA PHYSICS ENGINE (LAW-62 / RIP-104)
// Source: 99.Tech.Materials (Q-309) — SSOT v6.310
// ═══════════════════════════════════════════════════════════

import {
  RHA_CALIBRATION_CONSTANTS,
  MATERIAL_DENSITY_TIERS,
  CANONICAL_STRUCTURAL_MATERIALS_59,
  CANONICAL_WEAPON_SUBSTRATES_32,
} from '../constants/materials.js';

export {
  RHA_CALIBRATION_CONSTANTS,
  MATERIAL_DENSITY_TIERS,
  CANONICAL_STRUCTURAL_MATERIALS_59,
  CANONICAL_WEAPON_SUBSTRATES_32,
};

/**
 * Pure deterministic LAW-62 / RIP-104 RHA material calibration calculator.
 * Matches scripts/bastion_validator.py `calculate_rha_material` bit-for-bit.
 */
export function calculateRhaMaterial({
  iDr = 1.0,
  iS = 1.0,
  thicknessIn = 1.0,
  areaSqft = 10.0,
  densityRatioRha = 1.0,
  edgeUpgradePen = 0,
  innateTypePen = 0,
  ammoPen = 0,
  scaleMultiplier = 1,
} = {}) {
  const safeIdr = Math.max(0, Number(iDr) || 0);
  const safeIs = Math.max(0, Number(iS) || 0);
  const safeThickness = Math.max(0, Number(thicknessIn) || 0);
  const safeArea = Math.max(0, Number(areaSqft) || 0);
  const safeDensity = Math.max(0, Number(densityRatioRha) || 0);
  const safeEdgePen = Math.max(0, Math.round(Number(edgeUpgradePen) || 0));
  const safeInnatePen = Math.max(0, Math.round(Number(innateTypePen) || 0));
  const safeAmmoPen = Math.max(0, Math.round(Number(ammoPen) || 0));
  const safeScale = Math.max(0, Number(scaleMultiplier) || 1);

  const drTangent = Math.round(
    RHA_CALIBRATION_CONSTANTS.DR_RHA * safeIdr * Math.pow(safeThickness, RHA_CALIBRATION_CONSTANTS.ALPHA)
  );
  const archBasePlatingDr = Math.round(RHA_CALIBRATION_CONSTANTS.ARCH_PLATING_ANCHOR * safeIdr);
  const spHomogeneous = Math.round(
    RHA_CALIBRATION_CONSTANTS.S_RHA *
      safeIs *
      Math.pow(safeArea / 10.0, RHA_CALIBRATION_CONSTANTS.BETA) *
      Math.pow(safeThickness, RHA_CALIBRATION_CONSTANTS.GAMMA)
  );
  const spUnliving = Math.round(spHomogeneous * 0.5);
  const brokenThresholdSp = Math.floor(0.5 * spHomogeneous);
  const coverDrPenetration = drTangent + Math.floor(spHomogeneous / 4);
  const baseMatPen =
    safeIdr > 0 ? Math.max(0, Math.round(RHA_CALIBRATION_CONSTANTS.PEN_PER_DOUBLING * Math.log2(safeIdr))) : 0;
  const densityPenBonus =
    safeDensity >= RHA_CALIBRATION_CONSTANTS.HYPER_DENSE_THRESHOLD_RHA
      ? RHA_CALIBRATION_CONSTANTS.HYPER_DENSE_PEN_BONUS
      : 0;
  const totalMatPen = baseMatPen + densityPenBonus;
  const totalPen = safeInnatePen + Math.max(totalMatPen, safeEdgePen) + safeAmmoPen;
  const scaledPen = Math.round(totalPen * safeScale);

  return {
    i_dr: safeIdr,
    i_s: safeIs,
    thickness_in: safeThickness,
    area_sqft: safeArea,
    density_ratio_rha: safeDensity,
    dr_tangent: drTangent,
    arch_base_plating_dr: archBasePlatingDr,
    sp_homogeneous: spHomogeneous,
    sp_unliving: spUnliving,
    broken_threshold_sp: brokenThresholdSp,
    cover_dr_penetration: coverDrPenetration,
    base_mat_pen: baseMatPen,
    density_pen_bonus: densityPenBonus,
    total_mat_pen: totalMatPen,
    total_pen: totalPen,
    scaled_pen: scaledPen,
  };
}

export function calculateWeaponMaterialSP(baseChassisSp = 0, iS = 1.0) {
  return Math.round(Math.max(0, Number(baseChassisSp) || 0) * Math.max(0, Number(iS) || 0));
}

export function calculateScaledWeaponPenetration(totalPen = 0, scaleMultiplier = 1) {
  return Math.round(Math.max(0, Number(totalPen) || 0) * Math.max(0, Number(scaleMultiplier) || 1));
}

export function lookupStructuralMaterial(idOrName) {
  const q = String(idOrName || '').trim().toLowerCase();
  if (!q) return null;
  return (
    CANONICAL_STRUCTURAL_MATERIALS_59.find(
      (m) => m.id.toLowerCase() === q || m.name.toLowerCase() === q || m.name.toLowerCase().includes(q)
    ) || null
  );
}

export function lookupWeaponSubstrate(idOrName) {
  const q = String(idOrName || '').trim().toLowerCase();
  if (!q) return null;
  return (
    CANONICAL_WEAPON_SUBSTRATES_32.find(
      (m) => m.id.toLowerCase() === q || m.name.toLowerCase() === q || m.name.toLowerCase().includes(q)
    ) || null
  );
}
