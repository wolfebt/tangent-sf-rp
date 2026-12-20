#!/usr/bin/env python3
"""
BASTION Deterministic Archival Linter, JSON Schema Validator & EUFT/CP Math Engine (v6 Canonical)

Capabilities:
1. Markdown Linter (.md): Enforces all 12 Mandatory Mechanical Normalization Rules + v6 updates
   (Award Points [AP], Diminishing Returns Armor Stacking, Zero-Stamina Pool Scaling, Canonical Skills),
   plus optional --ssot Two-Tier /game_rules Hub/Leaf structural checks.
2. JSON Asset & Statblock Validator (.json): Zero-dependency Draft 2020-12 JSON Schema validator against
   ../assets/schemas.json plus cross-field mathematical proofs for OperatorCharacter, MechaAndAutomata,
   ArchitectureAndBase, PlanetarySystem, and EquipmentAndWeaponry (Weapons, Armor, Companions, Cosmic Entities).
3. Tabular Google Sheets Auditor (.tsv / .csv): Audits exported spreadsheets for legacy terminology drift
   and verifies EUFT Credit Valuation columns against Crafting CR.
4. CLI Math Calculators:
   - python bastion_validator.py --calc-euft 18 --ws 15
   - python bastion_validator.py --calc-armor 18,8,4 --pen 5 --sta 3 --raw 30
"""
import argparse
import csv
import json
import math
import os
import re
import sys
from typing import Any, Dict, List, Optional, Tuple

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
_VENDORED_SCHEMA = os.path.normpath(os.path.join(SCRIPT_DIR, "..", "src", "schemas", "bastionSchemasV6.json"))
_SKILL_SCHEMA = os.path.normpath(os.path.join(SCRIPT_DIR, "..", ".agents", "skills", "bastion-arbiter", "assets", "schemas.json"))
DEFAULT_SCHEMAS_PATH = _VENDORED_SCHEMA if os.path.exists(_VENDORED_SCHEMA) else _SKILL_SCHEMA

PROHIBITED_PATTERNS: List[Tuple[str, re.Pattern]] = [
    ("Rule 1 (1d20/d20/2d20)", re.compile(r"\b(?:1d20|2d20|d20)\b", re.I)),
    ("Rule 2 (Difficulty Class/DC)", re.compile(r"\b(?:Difficulty Class|DCs?)\b")),
    ("Rule 3 (Rolling with Hindrance)", re.compile(r"Rolling with Hindrance", re.I)),
    ("Rule 5 (Build Point/BP)", re.compile(r"\b(?:Build Points?|BP)\b")),
    ("Rule 5/Mortality (Legacy XP Debt -> use -5 AP Debt)", re.compile(r"-\s*5\s*(?:XP|Experience(?:\s+Points?)?)\s+Debt\b", re.I)),
    ("Rule 7 (Dexterity -> use Agility)", re.compile(r"\bDexterity\b", re.I)),
    ("Rule 7 (Constitution -> use Stamina)", re.compile(r"\bConstitution\b", re.I)),
    ("Rule 8 (Legacy Stamina-Scaled HP)", re.compile(r"\b30\s*\+\s*\[?\(?5\s*\*\s*STA\b", re.I)),
    ("Rule 11 (Awareness -> use Alertness)", re.compile(r"\bAwareness\b")),
    ("Rule 11 (Sense Motive -> use Insight)", re.compile(r"\bSense Motive\b")),
    ("Rule 11 (Linguistics -> use Knowledge [Language])", re.compile(r"\bLinguistics\b")),
    ("Rule 11 (Animal Handling -> use Vocation [Handler])", re.compile(r"\bAnimal Handling\b")),
    ("Rule 11 (FirstAid Skill ID -> use Medicine)", re.compile(r"\bFirstAid\b")),
    (
        "Rule 12 (Legacy Non-Stacking Armor Cap -> use Diminishing Returns Armor Stacking)",
        re.compile(r"\b(?:Armor Layering Cap|DR\s+(?:never|does\s+not)\s+stack|single\s+highest\s+domain\s+DR)\b", re.I),
    ),
     ("Directory Topology (book_and_page -> use operator/)", re.compile(r"book_and_page", re.I)),
     ("Legacy Terminology (Bonus Features -> use Recommended Features)", re.compile(r"Bonus Features", re.I)),
     ("LAW-42 Rev. 2 (Retired CRISP / 4k-8k-16k Raw Resolution Visual Tags)", re.compile(r"(?:\bCRISP\b|\b(?:4k|8k|16k)\s+raw(?:\s+imagery)?\b)")),
     ("Rule 13/LAW-59 (Retired 15/25 CP Companion Split or Super Colossal)", re.compile(r"\b(?:15\s+CP\s+Form\s*\+\s*25\s+CP\s+Function|Super\s+Colossal)\b", re.I)),
     ("LAW-36 (Trademarked Vanta Black / Vulcan / Kevlar / Earth Touchstones)", re.compile(r"\b(?:Vanta\s*Black|Vulcan\s+(?:Cannon|Autocannon|Point-Defense|Minigun)|Kevlar|Sol-Analogue|Venusian)\b", re.I)),
     ("Redaction / Placeholder ([REDACTED]/TBD/...)", re.compile(r"\[REDACTED\]|\bTBD\b|\.\.\.")),
     ("ASCII Tree Diagram", re.compile(r"[├└│]")),
]

NEGATIVE_INSTRUCTION_SCRUBBERS: List[re.Pattern] = [
    re.compile(r"Never\s+(?:use|emit|apply|allow|charge|add|stack|a\s+standalone)[^\n.;|]*", re.I),
    re.compile(r"\(\s*(?:never|not|replaces(?:\s+legacy)?)\s+[^)]+\)", re.I),
    re.compile(r"(?:such\s+as|like|including)\s+(?:legacy\s+|D&D\s+or\s+Pathfinder\s+mechanics\s+like\s+)?`?[^`\n.;|]+`?", re.I),
    re.compile(r"Replace\s+`?Dexterity`?\s+with\s+`?Agility`?(?:\s+and\s+`?Constitution`?\s+with\s+`?Stamina`?)?", re.I),
    re.compile(r"PROHIBITED_PATTERNS\s*=\s*\[.*?\]", re.S),
]

REQUIRED_HUB_HEADERS = [
    "## Overview & Mechanical Authority Block",
    "## Part I — Alignment & Summary Matrix Table",
    "## Part II — Complete Unabridged Profiles & Rules Entries",
    "## Part III — Discrepancy & Restoration Ledger",
]

LINEAR_MICRO_MODS: Dict[int, float] = {
    -5: 0.25,
    -2: 0.575,
    -1: 0.75,
    0: 1.00,
    1: 1.30,
    2: 1.75,
    3: 2.30,
    4: 3.00,
}

CANONICAL_MECHA_SCALES: Dict[str, float] = {
    "Small": 0.5,
    "Medium": 1,
    "Large": 2,
    "Huge": 5,
    "Gargantuan": 10,
    "Colossal": 20,
    "Enormous": 40,
    "Titanic": 80,
    "Super Gargantuan": 160,
    "Mega Colossal": 320,
}

CANONICAL_TRADE_CODES = {
    "Ag", "As", "Ba", "De", "Fl", "Ga", "Hi", "Ht", "Ic",
    "In", "Lo", "Lt", "Mi", "Na", "Ni", "Po", "Ri", "Va", "Wa",
}

CANONICAL_SIZE_TIERS: Dict[str, int] = {
    "Miniscule": 10, "Fine": 8, "Diminutive": 6, "Tiny": 4, "Small": 2,
    "Medium": 0, "Large": 2, "Huge": 4, "Gargantuan": 6, "Colossal": 8,
    "Enormous": 10, "Titanic": 12, "Super Gargantuan": 14, "Mega Colossal": 16,
}

SIZE_ORDER: List[str] = [
    "Miniscule", "Fine", "Diminutive", "Tiny", "Small", "Medium",
    "Large", "Huge", "Gargantuan", "Colossal", "Enormous", "Titanic",
    "Super Gargantuan", "Mega Colossal",
]


def get_law56_complexity_tier(cr: int) -> str:
    """Maps Crafting CR to its LAW-56 Skill-Stage Complexity Tier."""
    if cr < 5:
        return "Scrap / Trivial (CR 0-4)"
    tiers = [
        (9, "Untrained / Simple (CR 5-9)"),
        (14, "Novice (CR 10-14)"),
        (19, "Trained (CR 15-19)"),
        (24, "Expert (CR 20-24)"),
        (29, "Master (CR 25-29)"),
        (34, "Grand Master (CR 30-34)"),
        (39, "Pinnacle (CR 35-39)"),
        (44, "Legendary (CR 40-44)"),
        (49, "Mythic (CR 45-49)"),
        (54, "Transcendent (CR 50-54)"),
        (59, "Ascendant (Apex / Super-Capital) (CR 55-59)"),
        (60, "Sovereign Playable Ceiling (CR 60)"),
    ]
    for upper, name in tiers:
        if cr <= upper:
            return name
    return "Plot-Scale Megastructure (CR 61-85)"


# ============================================================================
# 1. DETERMINISTIC MATHEMATICAL ENGINES (EUFT & DIMINISHING RETURNS ARMOR)
# ============================================================================

def calculate_euft_value(cr: int, has_flaw: bool = False, wealth_score: Optional[int] = None) -> Dict[str, Any]:
    """Calculates canonical EUFT Credit Value using Base-5 intervals + Linear Micro-Modifiers."""
    if cr < 0:
        raise ValueError(f"Crafting CR must be >= 0 (got {cr})")

    if has_flaw and cr % 5 == 0:
        base_cr = cr
        offset = -1
        mult = LINEAR_MICRO_MODS[-1]
    elif cr % 5 == 4 and has_flaw:
        base_cr = cr + 1
        offset = -1
        mult = LINEAR_MICRO_MODS[-1]
    else:
        base_cr = (cr // 5) * 5
        offset = cr - base_cr
        mult = LINEAR_MICRO_MODS[offset]

    base_val = 10 * (4 ** (base_cr // 5))
    exact_val = max(8, round(base_val * mult)) if (cr == 0 and offset == -1) else round(base_val * mult)
    pristine_50 = exact_val * 0.5
    pristine_out = int(pristine_50) if pristine_50.is_integer() else round(pristine_50, 2)
    scrap_10 = exact_val * 0.1
    scrap_out = int(scrap_10) if scrap_10.is_integer() else round(scrap_10, 2)

    result: Dict[str, Any] = {
        "cr": cr,
        "base_5_cr": base_cr,
        "offset": offset,
        "linear_multiplier": mult,
        "credit_value": exact_val,
        "pristine_material_cost_50pct": pristine_out,
        "legal_resale_50pct": pristine_out,
        "black_market_fence_20_to_25pct": [round(exact_val * 0.20), round(exact_val * 0.25)],
        "scrap_resale_10pct": scrap_out,
        "unrefined_scrap_mass_required_5x": exact_val * 5,
    }

    if wealth_score is not None:
        ws_val = 0 if wealth_score <= 0 else calculate_euft_value(wealth_score)["credit_value"]
        auto_buy = cr <= wealth_score and wealth_score > 0
        result["wealth_score"] = wealth_score
        result["wealth_tier_value"] = ws_val
        result["auto_buy_eligible"] = auto_buy
        result["liquidity_gap_credits"] = 0 if auto_buy else max(0, exact_val - ws_val)

    return result


def calculate_cross_domain_armor_dr(
    domain_drs: List[int],
    penetration: int = 0,
    stamina_mod: int = 0,
    raw_damage: Optional[int] = None,
    is_force_damage: bool = False,
) -> Dict[str, Any]:
    """
    Computes canonical Cross-Domain Diminishing Returns Armor Stacking:
    Effective Stacked DR = Highest_DR + sum(ceil(Additional_Layer_DR / 5))
    Final Damage = max(0, Raw_Damage - max(0, Effective_DR - Penetration) - Stamina_Mod)
    """
    positive = sorted([int(d) for d in domain_drs if int(d) > 0], reverse=True)
    if not positive:
        highest = 0
        bonus = 0
    else:
        highest = positive[0]
        bonus = sum(math.ceil(d / 5.0) for d in positive[1:])

    stacked_dr = highest + bonus
    effective_vs_type = stacked_dr // 2 if is_force_damage else stacked_dr
    post_pen_dr = max(0, effective_vs_type - max(0, penetration))

    out: Dict[str, Any] = {
        "input_domain_layers": domain_drs,
        "highest_base_dr": highest,
        "diminishing_returns_bonus_dr": bonus,
        "effective_stacked_dr": stacked_dr,
        "is_force_damage": is_force_damage,
        "penetration": penetration,
        "effective_dr_after_penetration": post_pen_dr,
        "stamina_base_toughness": stamina_mod,
        "total_static_mitigation_pre_pen": stacked_dr + stamina_mod,
    }

    if raw_damage is not None:
        after_armor = max(0, raw_damage - post_pen_dr)
        final_damage = max(0, after_armor - stamina_mod)
        out["raw_damage"] = raw_damage
        out["damage_after_armor"] = after_armor
        out["final_net_damage_min_0"] = final_damage

    return out


def calculate_rha_material(
    i_dr: float,
    i_s: float = 1.0,
    thickness_in: float = 1.0,
    area_sqft: float = 10.0,
    density_ratio_rha: float = 1.0,
    edge_upgrade_pen: int = 0,
    innate_type_pen: int = 0,
    ammo_pen: int = 0,
) -> Dict[str, Any]:
    """Computes LAW-62 / RIP-104 RHA Material Calibration, Base Architecture Plating DR & Weapon Substrates."""
    dr_tangent = round(20.0 * i_dr * (thickness_in ** 0.75))
    arch_base_plating_dr = round(5.0 * i_dr)
    sp_homogeneous = round(20.0 * i_s * ((area_sqft / 10.0) ** (1.0 / 3.0)) * (thickness_in ** (1.0 / 3.0)))
    sp_unliving = round(sp_homogeneous * 0.50)
    broken_threshold_sp = math.floor(0.50 * sp_homogeneous)
    cover_dr_penetration = dr_tangent + math.floor(sp_homogeneous / 4.0)
    base_mat_pen = max(0, round(3.0 * math.log2(i_dr))) if i_dr > 0 else 0
    density_pen_bonus = 2 if density_ratio_rha >= 1.90 else 0
    total_mat_pen = base_mat_pen + density_pen_bonus
    total_pen = innate_type_pen + max(total_mat_pen, edge_upgrade_pen) + ammo_pen
    return {
        "i_dr": i_dr,
        "i_s": i_s,
        "thickness_in": thickness_in,
        "area_sqft": area_sqft,
        "density_ratio_rha": density_ratio_rha,
        "dr_tangent": dr_tangent,
        "arch_base_plating_dr": arch_base_plating_dr,
        "sp_homogeneous": sp_homogeneous,
        "sp_unliving": sp_unliving,
        "broken_threshold_sp": broken_threshold_sp,
        "cover_dr_penetration": cover_dr_penetration,
        "base_mat_pen": base_mat_pen,
        "density_pen_bonus": density_pen_bonus,
        "total_mat_pen": total_mat_pen,
        "total_pen": total_pen,
    }


def validate_material_profile(data: Dict[str, Any], label: str = "Material") -> List[str]:
    """Validates LAW-62 / RIP-104 RHA Material Calibration, SP scaling, and penetration caps."""
    errors: List[str] = []
    i_dr = data.get("i_dr", 1.0)
    i_s = data.get("i_s", 1.0)
    th = data.get("thickness_in", 1.0)
    area = data.get("area_sqft", 10.0)
    dens = data.get("density_ratio_rha", 1.0)
    edge_up = data.get("edge_upgrade_pen", 0)
    innate_pen = data.get("innate_type_pen", 0)
    ammo = data.get("ammo_pen", 0)
    calc = calculate_rha_material(i_dr, i_s, th, area, dens, edge_up, innate_pen, ammo)
    if "dr_tangent" in data and data["dr_tangent"] != calc["dr_tangent"]:
        errors.append(f"{label}: LAW-62 Material DR/SP Violation — dr_tangent ({data['dr_tangent']}) != {calc['dr_tangent']}.")
    if "sp_homogeneous" in data and data["sp_homogeneous"] != calc["sp_homogeneous"]:
        errors.append(f"{label}: LAW-62 Material DR/SP Violation — sp_homogeneous ({data['sp_homogeneous']}) != {calc['sp_homogeneous']}.")
    if "total_mat_pen" in data and data["total_mat_pen"] != calc["total_mat_pen"]:
        errors.append(f"{label}: LAW-62 Material Penetration Violation — total_mat_pen ({data['total_mat_pen']}) != {calc['total_mat_pen']}.")
    if "total_pen" in data and data["total_pen"] != calc["total_pen"]:
        errors.append(f"{label}: LAW-62 Material Penetration Violation — total_pen ({data['total_pen']}) != {calc['total_pen']}.")
    return errors


# ============================================================================
# 2. ZERO-DEPENDENCY DRAFT 2020-12 JSON SCHEMA SUBSET VALIDATOR
# ============================================================================

def _matches_json_type(val: Any, expected: str) -> bool:
    if expected == "null":
        return val is None
    if expected == "boolean":
        return isinstance(val, bool)
    if expected == "integer":
        return isinstance(val, int) and not isinstance(val, bool)
    if expected == "number":
        return isinstance(val, (int, float)) and not isinstance(val, bool)
    if expected == "string":
        return isinstance(val, str)
    if expected == "array":
        return isinstance(val, list)
    if expected == "object":
        return isinstance(val, dict)
    return False


def validate_against_schema(instance: Any, schema: Dict[str, Any], root_schema: Dict[str, Any], path: str = "$") -> List[str]:
    errors: List[str] = []

    if "$ref" in schema:
        ref = schema["$ref"]
        if ref.startswith("#/"):
            target: Any = root_schema
            for part in ref[2:].split("/"):
                target = target[part]
            return validate_against_schema(instance, target, root_schema, path)

    if "type" in schema:
        expected_types = schema["type"] if isinstance(schema["type"], list) else [schema["type"]]
        if not any(_matches_json_type(instance, t) for t in expected_types):
            errors.append(f"{path}: expected type {expected_types}, got {type(instance).__name__} ({instance!r})")
            return errors

    if "const" in schema and instance != schema["const"]:
        errors.append(f"{path}: must equal const {schema['const']!r} (got {instance!r})")

    if "enum" in schema and instance not in schema["enum"]:
        errors.append(f"{path}: {instance!r} is not one of allowed enum values {schema['enum']}")

    if isinstance(instance, (int, float)) and not isinstance(instance, bool):
        if "minimum" in schema and instance < schema["minimum"]:
            errors.append(f"{path}: {instance} is less than minimum {schema['minimum']}")
        if "maximum" in schema and instance > schema["maximum"]:
            errors.append(f"{path}: {instance} exceeds maximum {schema['maximum']}")
        if "multipleOf" in schema:
            m = schema["multipleOf"]
            quotient = instance / m
            if abs(quotient - round(quotient)) > 1e-9:
                errors.append(f"{path}: {instance} is not a multiple of {m}")

    if isinstance(instance, dict):
        for req in schema.get("required", []):
            if req not in instance:
                errors.append(f"{path}: missing required property {req!r}")
        props = schema.get("properties", {})
        for k, v in instance.items():
            if k in props:
                errors.extend(validate_against_schema(v, props[k], root_schema, f"{path}.{k}"))

    if isinstance(instance, list) and "items" in schema:
        item_schema = schema["items"]
        for idx, item in enumerate(instance):
            errors.extend(validate_against_schema(item, item_schema, root_schema, f"{path}[{idx}]"))

    return errors


# ============================================================================
# 3. DOMAIN-SPECIFIC TANGENT v6 MATHEMATICAL PROOF VALIDATORS
# ============================================================================

def validate_operator_math(data: Dict[str, Any], label: str) -> List[str]:
    errors: List[str] = []
    cp = data.get("cp_budget", {})
    if cp.get("personal_hindrance_cp_gained", 0) > 10:
        errors.append(f"{label}: Rule 10 Violation — personal_hindrance_cp_gained exceeds +10 CP cap.")

    ap_earned = cp.get("award_points_earned", 0)
    has_q300_fields = any(
        k in cp
        for k in ("species_package_cp", "archetype_guidance_cp", "choice_bank_cp_exempt", "free_background_traits_count", "net_cp_total")
    )
    if has_q300_fields:
        arch_cp = cp.get("archetype_guidance_cp", cp.get("archetype_chassis_cp", 0))
        if not (0 <= arch_cp <= 80):
            errors.append(f"{label}: LAW-58 Violation — archetype_guidance_cp ({arch_cp}) must sit within 0-80 CP.")
        if "free_background_traits_count" in cp and cp.get("free_background_traits_count") != 6:
            errors.append(f"{label}: LAW-04 Violation — free_background_traits_count must equal 6.")
        expected_total = (
            cp.get("species_package_cp", 0)
            + arch_cp
            + cp.get("customization_cp_spent", 0)
            + cp.get("choice_bank_cp_exempt", 0)
            - cp.get("personal_hindrance_cp_gained", 0)
            - cp.get("species_disadvantage_cp_refund", 0)
            - cp.get("tl_ml_choice_bank_cp", 0)
        )
        budget_target = cp.get("net_cp_total", cp.get("total_cp_budget", 150)) + ap_earned
    else:
        expected_total = (
            cp.get("archetype_chassis_cp", 80)
            + cp.get("customization_cp_spent", 0)
            - cp.get("personal_hindrance_cp_gained", 0)
            - cp.get("species_disadvantage_cp_refund", 0)
            - cp.get("tl_ml_choice_bank_cp", 0)
        )
        budget_target = cp.get("total_cp_budget", 150) + ap_earned
    if expected_total != budget_target:
        errors.append(
            f"{label}: Rule 5 Violation — CP+AP ledger ({expected_total}) does not equal budget ({budget_target})."
        )

    attrs = data.get("attributes", {})
    pools = data.get("pools", {})
    mit = data.get("mitigation_profile", {})
    sta = attrs.get("STA", 0)

    if "armor_dr_highest_domain" in pools or "armor_dr_highest_domain" in mit or "dr_stacking_prohibited" in mit:
        errors.append(
            f"{label}: Legacy Schema Drift — replace 'armor_dr_highest_domain' with 'effective_stacked_armor_dr' (Diminishing Returns Armor Stacking)."
        )

    bt = pools.get("base_toughness_from_sta", mit.get("base_toughness_from_sta"))
    if bt != sta:
        errors.append(
            f"{label}: Rule 8 Violation — base_toughness_from_sta ({bt}) must equal STA ({sta})."
        )
    if pools.get("stability_points_max") != sta + 5:
        errors.append(
            f"{label}: Rule 8/Mortality Violation — stability_points_max ({pools.get('stability_points_max')}) must equal STA + 5 ({sta + 5})."
        )

    bio = pools.get("chassis_biology")
    cp_pools = pools.get("cp_spent_on_pools", 0)
    if bio == "Biological":
        added_pts = (pools.get("vitality_max", 30) - 30) + (pools.get("health_max", 30) - 30)
        if added_pts != cp_pools * 5:
            errors.append(
                f"{label}: Rule 8 Violation — Biological pool increase ({added_pts} pts) must equal 5 * cp_spent_on_pools ({cp_pools * 5}); zero Stamina scaling."
            )
        if pools.get("structure_max", 0) != 0:
            errors.append(f"{label}: Rule 8 Violation — Biological character must have structure_max == 0.")
    elif bio in ("Synthetic/Construct", "Non-Corporeal"):
        base_sp = 320 if pools.get("is_full_body_conversion_320_sp") else 60
        added_sp = pools.get("structure_max", base_sp) - base_sp
        if added_sp != cp_pools * 5:
            errors.append(
                f"{label}: Rule 8/LAW-33 Violation — Construct SP increase ({added_sp} SP) must equal 5 * cp_spent_on_pools ({cp_pools * 5})."
            )
        if pools.get("vitality_max", 0) != 0 or pools.get("health_max", 0) != 0:
            errors.append(f"{label}: Rule 8 Violation — Synthetic/Construct must have vitality_max == 0 and health_max == 0.")

    if mit.get("force_field_dr", 0) > 0 and mit.get("force_field_mp") != mit["force_field_dr"] * 5:
        errors.append(f"{label}: LAW-51 Violation — personal force_field_mp must equal 5 * force_field_dr.")

    armor_container = mit if "armor_domains" in mit else pools
    if "armor_domains" in armor_container and (
        "effective_stacked_armor_dr" in armor_container or "effective_cross_domain_dr" in armor_container
    ):
        doms = armor_container["armor_domains"]
        if isinstance(doms, dict):
            drs = [
                doms.get("biological_dr", 0),
                doms.get("cybernetic_dr", 0),
                doms.get("metaphysical_dr", 0),
                doms.get("wearable_dr", 0),
            ]
        else:
            drs = [d.get("dr", 0) for d in doms if isinstance(d, dict)]
        calc_dr = calculate_cross_domain_armor_dr(drs)["effective_stacked_dr"]
        actual_dr = armor_container.get("effective_stacked_armor_dr", armor_container.get("effective_cross_domain_dr"))
        if actual_dr != calc_dr:
            errors.append(
                f"{label}: Rule 12 Violation — effective_stacked_armor_dr ({actual_dr}) != Diminishing Returns calculation ({calc_dr})."
            )

    saves = data.get("saves", {})
    save_map = [
        ("might", "STR"),
        ("reflex", "AGI"),
        ("fortitude", "STA"),
        ("reason", "INT"),
        ("willpower", "WIS"),
        ("etiquette", "CHA"),
    ]
    for save_key, attr_key in save_map:
        pair = saves.get(save_key, {})
        base_active = 2 + 2 * attrs.get(attr_key, 0)
        if pair.get("active_bonus", 0) < base_active:
            errors.append(
                f"{label}: Rule 7 Violation — saves.{save_key}.active_bonus ({pair.get('active_bonus')}) < 2 + 2*{attr_key} ({base_active})."
            )
        if pair.get("passive_cr") != 10 + pair.get("active_bonus", 0):
            errors.append(
                f"{label}: Rule 7 Violation — saves.{save_key}.passive_cr ({pair.get('passive_cr')}) must equal 10 + active_bonus ({10 + pair.get('active_bonus', 0)})."
            )

    is_starting_creation = cp.get("total_cp_budget", 150) == 150 and ap_earned == 0
    for entry in data.get("skills", {}).get("entries", []):
        sname = entry.get("skill_name", "")
        rank = entry.get("rank", 0)
        gov = entry.get("governing_attribute", "STR")
        if is_starting_creation and rank > 11:
            errors.append(
                f"{label}: Skill Cap Violation — '{sname}' Base Rank ({rank}) exceeds Character Creation cap of Rank 11."
            )
        specs = entry.get("specializations", [])
        max_spec = 0
        for sp in specs:
            sp_rank = sp.get("rank", 0)
            if rank < 6:
                errors.append(
                    f"{label}: Specialization Violation — '{sname}' Specialization '{sp.get('name')}' requires Base Skill Rank >= 6 (found {rank})."
                )
            max_spec = max(max_spec, sp_rank)
        expected_mod = rank + max_spec + attrs.get(gov, 0)
        if entry.get("total_modifier") != expected_mod:
            errors.append(
                f"{label}: Skill Math Violation — '{sname}' total_modifier ({entry.get('total_modifier')}) != Base ({rank}) + MaxSpec ({max_spec}) + {gov} ({attrs.get(gov, 0)}) = {expected_mod}."
            )

    return errors


def validate_mecha_math(data: Dict[str, Any], label: str) -> List[str]:
    errors: List[str] = []
    ss = data.get("size_and_scale", {})
    cat = ss.get("size_category")
    mult = ss.get("scale_multiplier", 1)
    if cat in CANONICAL_MECHA_SCALES and CANONICAL_MECHA_SCALES[cat] != mult:
        errors.append(
            f"{label}: Rule 12 Violation — Size '{cat}' must use scale_multiplier {CANONICAL_MECHA_SCALES[cat]} (got {mult})."
        )
    if cat in ("Miniscule", "Fine", "Diminutive", "Tiny"):
        if ss.get("garaging_mounts_required", 0) != 0:
            errors.append(
                f"{label}: Micro-Drone Garaging Violation — {cat} locker drone must use 0 hangar Mounts."
            )
    else:
        if ss.get("garaging_mounts_required") != mult:
            errors.append(
                f"{label}: Rule 12 Garaging Violation — garaging_mounts_required ({ss.get('garaging_mounts_required')}) must equal scale_multiplier ({mult})."
            )
        if abs(ss.get("garaging_modules_required", 0) - (mult / 10.0)) > 1e-6:
            errors.append(
                f"{label}: Rule 12 Garaging Violation — garaging_modules_required ({ss.get('garaging_modules_required')}) must equal {mult / 10.0}."
            )

    sd = data.get("structure_and_defense", {})
    expected_sp = round(sd.get("table_base_sp_precalculated", 0) * sd.get("tl_sp_multiplier", 1.0))
    if sd.get("final_sp") != expected_sp:
        errors.append(
            f"{label}: Rule 12 Vehicle SP Violation — final_sp ({sd.get('final_sp')}) must equal round(table_base_sp_precalculated * tl_sp_multiplier) = {expected_sp} (never multiply by scale_multiplier)."
        )
    if sd.get("shield_dr", 0) > 0 and sd.get("shield_mp") != sd["shield_dr"] * 5:
        errors.append(
            f"{label}: LAW-61 Mecha Shield MP Violation — shield_mp ({sd.get('shield_mp')}) != 5 * scaled shield_dr ({sd['shield_dr'] * 5})."
        )

    mounts = data.get("udu_mounts", {})
    vft_tax = math.ceil(0.5 * mult * mounts.get("vft_extra_forms", 0)) if mounts.get("vft_extra_forms", 0) > 0 else 0
    if "usable_mounts_after_vft_tax" in mounts and abs(mounts.get("usable_mounts_after_vft_tax", 0) - (mounts.get("total_mounts_capacity", 0) - vft_tax)) > 1e-6:
        errors.append(f"{label}: LAW-57 VFT Mount Tax Violation — usable_mounts_after_vft_tax mismatch.")
    if mounts.get("mounts_allocated", 0) > mounts.get("total_mounts_capacity", 0):
        errors.append(f"{label}: UDU Violation — mounts_allocated exceeds total_mounts_capacity.")
    if "class_a_envelope_mounts" in mounts or "class_b_discrete_mounts" in mounts:
        alloc = mounts.get("class_a_envelope_mounts", 0) + mounts.get("class_b_discrete_mounts", 0)
        usable = mounts.get("usable_mounts_after_vft_tax", mounts.get("total_mounts_capacity", 0))
        if abs(alloc - mounts.get("mounts_allocated", alloc)) > 1e-6 or mounts.get("mounts_allocated", 0) > usable + 1e-6:
            errors.append(f"{label}: LAW-57 Mount Allocation Violation — Class A + Class B exceeds usable Mounts.")

    if "propulsion" in data:
        prop = data.get("propulsion", {})
        if abs(prop.get("scaled_tactical_speed_ft", 0) - prop.get("base_speed_ft", 0) * mult) > 1e-6:
            errors.append(
                f"{label}: Scale Speed Violation — scaled_tactical_speed_ft ({prop.get('scaled_tactical_speed_ft')}) != base_speed_ft * scale_multiplier ({prop.get('base_speed_ft', 0) * mult})."
            )

    if "economics" in data:
        econ = data.get("economics", {})
        euft = calculate_euft_value(econ.get("final_crafting_cr", 0))
        if econ.get("credit_value") != euft["credit_value"]:
            errors.append(
                f"{label}: EUFT Violation — CR {econ.get('final_crafting_cr')} credit_value ({econ.get('credit_value')}) != {euft['credit_value']}."
            )
        if abs(econ.get("pristine_material_cost_50pct", 0) - euft["pristine_material_cost_50pct"]) > 0.5:
            errors.append(f"{label}: EUFT Violation — pristine_material_cost_50pct must equal 50% ({euft['pristine_material_cost_50pct']}).")
        if econ.get("scrap_mass_value_required_5x") != euft["unrefined_scrap_mass_required_5x"]:
            errors.append(f"{label}: EUFT Violation — scrap_mass_value_required_5x must equal 5x ({euft['unrefined_scrap_mass_required_5x']}).")

    auto = data.get("automata_core", {})
    if auto.get("is_automata"):
        pr = auto.get("processor_rating", 0)
        if pr not in (0, 1, 2):
            errors.append(f"{label}: RIP-095 Violation — Tier 2 non-sapient Automata PR ({pr}) must be 0, 1, or 2.")
        else:
            if auto.get("total_skill_ranks") != (pr + 1) * 5:
                errors.append(f"{label}: Automata Violation — total_skill_ranks must equal (PR + 1) * 5 = {(pr + 1) * 5}.")
            if auto.get("max_skill_rank_cap") != max(5, pr * 3):
                errors.append(f"{label}: Automata Violation — max_skill_rank_cap must equal max(5, PR * 3) = {max(5, pr * 3)}.")
            op_int = auto.get("operator_int", 0)
            cmd_units = auto.get("command_bandwidth_units", 1)
            if not auto.get("has_drone_command_console", False) and cmd_units > 1 + max(0, op_int):
                errors.append(
                    f"{label}: LAW-60 Automata Bandwidth Violation — {cmd_units} active units exceeds 1 + max(0, INT) ({1 + max(0, op_int)}) without Drone Command Console."
                )

    return errors


def validate_architecture_math(data: Dict[str, Any], label: str) -> List[str]:
    errors: List[str] = []
    stats = data.get("statistics", {})
    cap = stats.get("total_modules_capacity", 0)
    is_mobile = stats.get("is_mobile_structure", False)
    tax = stats.get("mobile_chassis_tax_modules", 0)
    tax_mode = stats.get("mobile_tax_mode", "")
    if is_mobile and "Civil Undercarriage Retrofit" not in tax_mode:
        if cap < 1.0:
            expected_tax = max(0.05, round(0.20 * cap, 4))
        else:
            expected_tax = float(math.ceil(0.20 * cap))
        if abs(tax - expected_tax) > 1e-4:
            errors.append(
                f"{label}: Q-286 Mobile Tax Violation — mobile_chassis_tax_modules ({tax}) != {expected_tax}."
            )
    elif not is_mobile and tax != 0:
        errors.append(f"{label}: Static Architecture Violation — mobile_chassis_tax_modules must equal 0.")

    if stats.get("shield_dr", 0) > 0:
        stories = max(1, int(data.get("stories", 1)))
        expected_mp = round(5 * stats["shield_dr"] * stories)
        if stats.get("shield_mp") != expected_mp:
            errors.append(
                f"{label}: LAW-61 Structural Shield MP Violation — shield_mp ({stats.get('shield_mp')}) != 5 * scaled shield_dr * stories ({expected_mp})."
            )

    vft_loss = 0.0
    if "vft_architecture_profile" in data:
        vft = data["vft_architecture_profile"]
        vft_loss = vft.get("extra_forms_count", 0) * vft.get("capacity_loss_modules_10pct_each", 0.0)

    used_modules = tax + vft_loss
    for mod in data.get("module_configuration", []):
        c_used = mod.get("capacity_used", 0)
        used_modules += c_used if mod.get("udu_type") == "Module" else (c_used / 10.0)
    if used_modules - cap > 1e-6:
        errors.append(
            f"{label}: UDU Module Capacity Violation — allocated modules ({used_modules}) exceed total_modules_capacity ({cap})."
        )

    econ = data.get("economics", {})
    if econ.get("pricing_mode", "Highest Complexity Initial Build") != "VFT Differential Costing (100% Most Expensive Form + 80% Additional Forms)":
        shell_cr = econ.get("shell_crafting_cr", econ.get("final_crafting_cr", 0))
        base_val = calculate_euft_value(shell_cr)["credit_value"]
        extra_mods_val = econ.get("disconnected_modules_credit_value", 0)
        if is_mobile and tax > 0 and econ.get("mobile_chassis_tax_20pct_credits", 0) > 0:
            errors.append(
                f"{label}: LAW-60 Mobile Tax Violation — mobile_chassis_tax_modules and mobile_chassis_tax_20pct_credits are mutually exclusive; never charge both."
            )
        mobile_tax_cr = econ.get(
            "mobile_chassis_tax_20pct_credits",
            round(base_val * 0.20) if (is_mobile and tax == 0) else 0,
        )
        expected_val = round(base_val + extra_mods_val + mobile_tax_cr)

        if econ.get("credit_value") != expected_val:
            errors.append(
                f"{label}: EUFT Architecture Violation — credit_value ({econ.get('credit_value')}) != expected {expected_val} Cr."
            )
        if "annual_upkeep_2pct" in econ:
            expected_upkeep = round(expected_val * 0.02, 2)
            if abs(econ.get("annual_upkeep_2pct", 0) - expected_upkeep) > 1.0:
                errors.append(
                    f"{label}: Architecture Upkeep Violation — annual_upkeep_2pct ({econ.get('annual_upkeep_2pct')}) != 2% ({expected_upkeep})."
                )

    return errors


def validate_equipment_entity_math(data: Dict[str, Any], label: str) -> List[str]:
    errors: List[str] = []

    if "udu_allocation" in data:
        udu = data["udu_allocation"]
        n0 = udu.get("tier_0_nodes", 0)
        s1 = udu.get("tier_1_sockets", 0)
        m2 = udu.get("tier_2_mounts", 0)
        if n0 > 0 and s1 > 0 and abs((n0 / 10.0) - s1) > 1e-6:
            errors.append(f"{label}: UDU 10:1 Violation — tier_0_nodes ({n0}) / 10 != tier_1_sockets ({s1}).")
        if s1 > 0 and m2 > 0 and abs((s1 / 10.0) - m2) > 1e-6:
            errors.append(f"{label}: UDU 10:1 Violation — tier_1_sockets ({s1}) / 10 != tier_2_mounts ({m2}).")

    if "euft_economics" in data:
        econ = data["euft_economics"]
        base_tier = econ.get("base_cr_tier", 0)
        delta = econ.get("micro_modifier_delta", 0)
        final_cr = econ.get("final_item_cr", 0)
        if base_tier + delta != final_cr:
            errors.append(
                f"{label}: EUFT Violation — base_cr_tier ({base_tier}) + micro_modifier_delta ({delta}) != final_item_cr ({final_cr})."
            )
        has_flaw = delta == -1
        euft = calculate_euft_value(final_cr, has_flaw=has_flaw)
        if econ.get("credit_value") != euft["credit_value"]:
            errors.append(
                f"{label}: EUFT Violation — CR {final_cr} credit_value ({econ.get('credit_value')}) != {euft['credit_value']}."
            )
        if abs(econ.get("pristine_material_cost_50pct", 0) - euft["pristine_material_cost_50pct"]) > 0.5:
            errors.append(f"{label}: EUFT Violation — pristine_material_cost_50pct != {euft['pristine_material_cost_50pct']}.")
        if abs(econ.get("scrap_salvage_value_10pct", 0) - euft["scrap_resale_10pct"]) > 0.5:
            errors.append(f"{label}: EUFT Violation — scrap_salvage_value_10pct != {euft['scrap_resale_10pct']}.")
        if econ.get("scrap_mass_value_required_5x") != euft["unrefined_scrap_mass_required_5x"]:
            errors.append(f"{label}: EUFT Violation — scrap_mass_value_required_5x != {euft['unrefined_scrap_mass_required_5x']}.")

    if "armor_layering_profile" in data:
        alp = data["armor_layering_profile"]
        if "dr_stacking_prohibited" in alp or "effective_single_highest_dr" in alp:
            errors.append(
                f"{label}: Legacy Rule 12 Drift — replace non-stacking 'dr_stacking_prohibited'/'effective_single_highest_dr' with 'stacking_model: diminishing_returns' and 'effective_stacked_dr'."
            )
        else:
            layers = alp.get("layers_worn", [])
            # Same-domain wearables take highest; cross-domain Biological, Cybernetic/Subdermal, Metaphysical, Wearable stack via Diminishing Returns
            by_domain_prim: Dict[str, int] = {}
            by_domain_sec: Dict[str, int] = {}
            for lyr in layers:
                stype = lyr.get("armor_domain", lyr.get("source_type", "Wearable Garment"))
                dom_key = "Wearable" if stype in ("Wearable Garment", "Powered Exosuit") else stype
                by_domain_prim[dom_key] = max(by_domain_prim.get(dom_key, 0), lyr.get("layer_dr", lyr.get("primary_dr", 0)))
                by_domain_sec[dom_key] = max(by_domain_sec.get(dom_key, 0), lyr.get("secondary_dr", 0))

            prim_calc = calculate_cross_domain_armor_dr(list(by_domain_prim.values()))
            sec_calc = calculate_cross_domain_armor_dr(list(by_domain_sec.values()))
            eff = alp.get("effective_stacked_dr", {})
            actual_prim = eff.get("primary_domain_dr") if isinstance(eff, dict) else eff
            if actual_prim != prim_calc["effective_stacked_dr"]:
                errors.append(
                    f"{label}: Diminishing Returns Armor Violation — primary_domain_dr ({actual_prim}) != {prim_calc['effective_stacked_dr']}."
                )
            if isinstance(eff, dict) and eff.get("secondary_domain_dr") != sec_calc["effective_stacked_dr"]:
                errors.append(
                    f"{label}: Diminishing Returns Armor Violation — secondary_domain_dr ({eff.get('secondary_domain_dr')}) != {sec_calc['effective_stacked_dr']}."
                )
            if "total_damage_mitigation" in alp:
                expected_mit = prim_calc["effective_stacked_dr"] + alp.get("stamina_base_toughness", 0)
                if alp.get("total_damage_mitigation") != expected_mit:
                    errors.append(
                        f"{label}: Armor Mitigation Violation — total_damage_mitigation ({alp.get('total_damage_mitigation')}) != Stacked Primary DR ({prim_calc['effective_stacked_dr']}) + STA ({alp.get('stamina_base_toughness', 0)}) = {expected_mit}."
                    )
            if alp.get("force_field_dr", 0) > 0 and alp.get("force_field_mp") != alp["force_field_dr"] * 5:
                errors.append(
                    f"{label}: LAW-60 Shield MP Violation — force_field_mp ({alp.get('force_field_mp')}) != 5 * force_field_dr ({alp['force_field_dr'] * 5})."
                )

    if "augmentation_profile" in data:
        aug = data["augmentation_profile"]
        if aug.get("is_high_tier_active_tl5") and aug.get("cp_cost", 0) < 2:
            errors.append(
                f"{label}: LAW-60 TL 5 Floor Violation — high-tier active/stealth/gravity/dimensional TL 5 implant cp_cost ({aug.get('cp_cost')}) must be >= 2 CP."
            )

    if "companion_cohort_profile" in data:
        comp = data["companion_cohort_profile"]
        stages = comp.get("companion_feature_stages", comp.get("companion_feature_ranks", 1))
        bond_cp = comp.get("bond_subfeature_capacity_cp", 0)
        ap_tithe = comp.get("ap_tithe_cp", 0)
        expected_cap = (40 * stages) + bond_cp
        base_cp = comp.get("base_creature_cp")
        surplus_cp = comp.get("union_surplus_cp", 0)
        if base_cp is not None:
            if base_cp > expected_cap:
                errors.append(f"{label}: LAW-59 Companion Violation — base_creature_cp ({base_cp}) exceeds Capacity ({expected_cap} CP).")
            if base_cp + surplus_cp > expected_cap + ap_tithe:
                errors.append(f"{label}: LAW-59 Companion Violation — base + union_surplus ({base_cp + surplus_cp}) exceeds Capacity + AP ({expected_cap + ap_tithe} CP).")
        else:
            actual_cp = comp.get("total_cohort_cp", comp.get("total_cp_budget", expected_cap))
            if actual_cp != expected_cap + ap_tithe:
                errors.append(
                    f"{label}: LAW-59 Companion Violation — cohort CP ({actual_cp}) != {expected_cap + ap_tithe} CP."
                )
        sz = comp.get("size_category")
        if sz is not None and sz not in CANONICAL_SIZE_TIERS:
            errors.append(f"{label}: LAW-59 Size Violation — non-canonical size_category ({sz}); must match 14-tier Q-222 scale.")
        elif sz is not None:
            max_idx = 6 if stages <= 2 else min(len(SIZE_ORDER) - 1, 4 + stages)
            if SIZE_ORDER.index(sz) > max_idx:
                errors.append(f"{label}: LAW-59 Stage Size Gate Violation — Stage {stages} Companion max Size is {SIZE_ORDER[max_idx]} (got {sz}).")
        if comp.get("is_non_sapient", True):
            if comp.get("feral_mental_cp_refund", 0) != 0:
                errors.append(f"{label}: LAW-59 Cognitive Violation — non-sapient feral_mental_cp_refund must equal 0.")
            if comp.get("wild_stigma_cp_refund", 0) != 0:
                errors.append(f"{label}: LAW-59 Stigma Violation — non-sapient wild_stigma_cp_refund must equal 0.")
        if comp.get("tier_sync_dr_stacked", False):
            errors.append(f"{label}: LAW-59 Tier Sync Violation — Inherited Base DR replaces (never stacks with) lower innate Natural Armor DR.")
        cpools = comp.get("pools", {})
        if cpools:
            if comp.get("chassis_biology") == "Biological":
                added = (cpools.get("vitality_max", 30) - 30) + (cpools.get("health_max", 30) - 30)
                if added != cpools.get("cp_spent_on_pools", 0) * 5:
                    errors.append(f"{label}: Companion Rule 8 Violation — Biological pool scaling mismatch.")
            else:
                added = cpools.get("structure_max", 60) - 60
                if added != cpools.get("cp_spent_on_pools", 0) * 5:
                    errors.append(f"{label}: Companion Rule 8 Violation — Synthetic SP scaling mismatch.")

    if "cosmic_entity_profile" in data:
        ce = data["cosmic_entity_profile"]
        c_attrs = ce.get("attributes", {})
        c_audit = ce.get("cp_package_audit", {})
        mental_sum = (c_attrs.get("INT") or 0) + (c_attrs.get("WIS") or 0) + (c_attrs.get("CHA") or 0)
        if c_audit.get("mental_attributes_cp") != mental_sum * 5:
            errors.append(
                f"{label}: Cosmic Entity Rule 9 Violation — mental_attributes_cp ({c_audit.get('mental_attributes_cp')}) != 5 * (INT+WIS+CHA) ({mental_sum * 5})."
            )
        expected_net = (
            c_audit.get("mental_attributes_cp", 0)
            + c_audit.get("innate_skills_cp", 0)
            + c_audit.get("innate_features_cp", 0)
            + c_audit.get("species_hindrance_refund_cp", 0)
        )
        if c_audit.get("net_species_cp") != expected_net:
            errors.append(
                f"{label}: Cosmic Entity CP Audit Violation — net_species_cp ({c_audit.get('net_species_cp')}) != {expected_net}."
            )
        npools = ce.get("non_corporeal_pools", {})
        if npools.get("total_sp") != 60 + 5 * npools.get("cp_spent_on_sp", 0):
            errors.append(f"{label}: Cosmic Entity SP Violation — total_sp must equal 60 + 5 * cp_spent_on_sp.")
        if npools.get("stability_points_wis_plus_5") != (c_attrs.get("WIS") or 0) + 5:
            errors.append(f"{label}: Cosmic Entity Stability Violation — stability_points_wis_plus_5 must equal WIS + 5.")

    if "material_profile" in data:
        errors.extend(validate_material_profile(data["material_profile"], label))

    return errors


def validate_creature_statblock(data: Dict[str, Any], label: str = "Creature") -> List[str]:
    """Validates LAW-59 / RIP-101 Unified Species-Rooted Creatures and Bestiary profiles."""
    errors: List[str] = []
    sz = data.get("size_category")
    if sz is not None:
        if sz not in CANONICAL_SIZE_TIERS:
            errors.append(f"{label}: LAW-59 Size Violation — non-canonical size_category ({sz}); must match 14-tier Q-222 scale.")
        elif "size_cp_cost" in data and data["size_cp_cost"] != CANONICAL_SIZE_TIERS[sz]:
            errors.append(f"{label}: LAW-59 Size CP Violation — size_cp_cost ({data['size_cp_cost']}) != expected ({CANONICAL_SIZE_TIERS[sz]} CP).")
    if data.get("is_non_sapient", False):
        if data.get("feral_mental_cp_refund", 0) != 0:
            errors.append(f"{label}: LAW-59 Cognitive Violation — non-sapient feral_mental_cp_refund must equal 0.")
        if data.get("wild_stigma_cp_refund", 0) != 0:
            errors.append(f"{label}: LAW-59 Stigma Violation — non-sapient wild_stigma_cp_refund must equal 0.")
    if data.get("chassis_type") == "Light Construct / Drone":
        if data.get("chassis_cp") != 6:
            errors.append(f"{label}: LAW-59 Drone Violation — Light Construct / Drone chassis_cp must equal 6.")
        if data.get("structural_dr_innate", 0) != 0:
            errors.append(f"{label}: LAW-59 Drone Violation — Light Construct / Drone structural_dr_innate must equal 0.")
    return errors


# ============================================================================
# 4. FILE AUDITORS (.md, .json, .tsv/.csv)
# ============================================================================

def _scrub_negative_examples(text: str) -> str:
    cleaned = text
    for scrubber in NEGATIVE_INSTRUCTION_SCRUBBERS:
        cleaned = scrubber.sub("", cleaned)
    return cleaned


def audit_markdown_file(filepath: str, base_dir: Optional[str] = None, enforce_ssot: bool = False) -> List[str]:
    with open(filepath, "r", encoding="utf-8-sig") as f:
        txt = f.read()

    # Strip YAML frontmatter if present (e.g., SKILL.md)
    content_after_fm = re.sub(r"\A---\r?\n.*?\r?\n---\r?\n", "", txt, count=1, flags=re.S)

    body = re.split(
        r"^#{2,3}\s+(?:Part III\s*[—:-]\s*)?DISCREPANCY & RESTORATION LEDGER",
        content_after_fm,
        maxsplit=1,
        flags=re.M | re.I,
    )[0]
    body_clean = _scrub_negative_examples(body)
    full_clean = _scrub_negative_examples(content_after_fm)

    findings: List[str] = []
    for label, pat in PROHIBITED_PATTERNS[:-3]:
        matches = pat.findall(body_clean)
        if matches:
            findings.append(f"{filepath}: {label} -> {matches}")

    # Check entire file (including Ledgers) for Bonus Features, REDACTED/TBD/..., and ASCII box trees
    for label, pat in PROHIBITED_PATTERNS[-3:]:
        matches = pat.findall(full_clean)
        if matches:
            findings.append(f"{filepath} (FULL FILE): {label} -> {matches}")

    if enforce_ssot:
        lines = content_after_fm.splitlines()
        first_line = lines[0] if lines else ""
        if not first_line.startswith("# "):
            findings.append(f"{filepath}: Line 1 must start with canonical '# ' heading (found: {first_line[:40]!r})")
        if base_dir:
            rel_dir = os.path.relpath(os.path.dirname(filepath), base_dir)
            if rel_dir in (".", "operator", "architect"):
                for req in REQUIRED_HUB_HEADERS:
                    if req not in content_after_fm:
                        findings.append(f"{filepath} (Master Hub): Missing required section {req!r}")
            else:
                if re.search(
                    r"^##\s+\**(?:Overview & Mechanical Authority Block|DOCUMENT HEADER & MECHANICAL AUTHORITY BLOCK|MECHANICAL AUTHORITY & CANONICAL RULES BLOCK)",
                    content_after_fm,
                    re.M | re.I,
                ):
                    findings.append(f"{filepath} (Subfolder Leaf): Must not contain top-level Authority Block wrapper")
                if re.search(
                    r"^#{2,3}\s+\**(?:Part III\s*[—:]\s*)?DISCREPANCY & RESTORATION LEDGER",
                    content_after_fm,
                    re.M | re.I,
                ):
                    findings.append(f"{filepath} (Subfolder Leaf): Must not contain top-level Discrepancy Ledger")

    return findings


def _infer_schema_key(obj: Dict[str, Any]) -> Optional[str]:
    if "$schema" in obj and "properties" in obj:
        return "__SCHEMA_DEFINITION__"
    if "cp_budget" in obj and "identity" in obj and "pools" in obj:
        return "OperatorCharacter"
    if "size_and_scale" in obj and "structure_and_defense" in obj and "udu_mounts" in obj:
        return "MechaAndAutomata"
    if "footprint_size" in obj and "module_configuration" in obj:
        return "ArchitectureAndBase"
    if "world_name" in obj and "astrophysics" in obj and "civilization" in obj:
        return "PlanetarySystem"
    if "asset_category" in obj:
        return "EquipmentAndWeaponry"
    if "material_profile" in obj:
        return "MaterialProfile"
    return None


def _validate_single_entity(
    entity: Dict[str, Any],
    schemas: Dict[str, Any],
    label: str,
    forced_schema: Optional[str] = None,
) -> List[str]:
    schema_key = forced_schema or _infer_schema_key(entity)
    if schema_key == "__SCHEMA_DEFINITION__":
        return []
    if schema_key == "MaterialProfile":
        return validate_material_profile(entity["material_profile"], label)
    if not schema_key or schema_key not in schemas:
        return [
            f"{label}: Could not infer canonical BASTION schema key (expected one of {list(schemas.keys())})."
        ]

    schema_def = schemas[schema_key]
    errs = validate_against_schema(entity, schema_def, schema_def, label)
    if errs:
        return errs

    if schema_key == "OperatorCharacter":
        errs.extend(validate_operator_math(entity, label))
    elif schema_key == "MechaAndAutomata":
        errs.extend(validate_mecha_math(entity, label))
    elif schema_key == "ArchitectureAndBase":
        errs.extend(validate_architecture_math(entity, label))
    elif schema_key == "EquipmentAndWeaponry":
        errs.extend(validate_equipment_entity_math(entity, label))

    return errs


def audit_json_file(filepath: str, schemas_path: str = DEFAULT_SCHEMAS_PATH, forced_schema: Optional[str] = None) -> List[str]:
    try:
        with open(filepath, "r", encoding="utf-8-sig") as f:
            data = json.load(f)
    except json.JSONDecodeError as exc:
        return [f"{filepath}: Invalid JSON syntax — {exc}"]

    # If auditing schemas.json itself, verify all schema definitions use valid Draft 2020-12 types
    if os.path.abspath(filepath) == os.path.abspath(schemas_path) or (
        isinstance(data, dict) and data and all(isinstance(v, dict) and "$schema" in v for v in data.values())
    ):
        valid_types = {"null", "boolean", "object", "array", "number", "string", "integer"}
        schema_errs: List[str] = []

        def _walk_schema(node: Any, p: str) -> None:
            if isinstance(node, dict):
                if "type" in node and isinstance(node["type"], (str, list)):
                    # Ensure we're looking at a JSON Schema 'type' keyword, not a property named 'type' inside 'properties'
                    if not p.endswith(".properties"):
                        t_list = node["type"] if isinstance(node["type"], list) else [node["type"]]
                        for t in t_list:
                            if isinstance(t, str) and t not in valid_types:
                                schema_errs.append(f"{filepath} ({p}.type): Invalid JSON Schema type {t!r}")
                for k, v in node.items():
                    _walk_schema(v, f"{p}.{k}")
            elif isinstance(node, list):
                for idx, item in enumerate(node):
                    _walk_schema(item, f"{p}[{idx}]")

        _walk_schema(data, "$")
        return schema_errs

    with open(schemas_path, "r", encoding="utf-8-sig") as sf:
        schemas = json.load(sf)

    findings: List[str] = []
    if isinstance(data, list):
        for idx, item in enumerate(data):
            if isinstance(item, dict):
                findings.extend(_validate_single_entity(item, schemas, f"{filepath}[{idx}]", forced_schema))
    elif isinstance(data, dict):
        direct_key = forced_schema or _infer_schema_key(data)
        if direct_key:
            findings.extend(_validate_single_entity(data, schemas, filepath, direct_key))
        else:
            for k, v in data.items():
                if isinstance(v, dict):
                    override = k if k in schemas else None
                    findings.extend(_validate_single_entity(v, schemas, f"{filepath}::{k}", override))
                elif isinstance(v, list):
                    override = k if k in schemas else None
                    for idx, item in enumerate(v):
                        if isinstance(item, dict):
                            findings.extend(_validate_single_entity(item, schemas, f"{filepath}::{k}[{idx}]", override))
    return findings


STAGING_PROSE_SCANNERS: List[Tuple[str, re.Pattern]] = [
    ("Legacy Dice (d20)", re.compile(r"\b(?:1d20|2d20|d20)\b", re.I)),
    ("Legacy Difficulty Class (DC)", re.compile(r"\b(?:Difficulty Class|DCs?)\b")),
    ("Legacy Build Points (BP)", re.compile(r"\bBuild Points?\b|\b\d+[- ]BP\b")),
    ("Legacy Dexterity Attribute", re.compile(r"(?<!main-hand )\bDexterity\b")),
    ("Legacy Constitution Attribute", re.compile(r"(?<!draconic )(?<!larval )\bConstitution\b")),
    ("Legacy Action Points", re.compile(r"\bAction Points?\b", re.I)),
    ("Positive 8k/16k Render Tag", re.compile(r"\b(?:8k|16k)\b", re.I)),
    ("Retired Visual System (CRISP)", re.compile(r"\bCRISP\b")),
    ("ASCII-36 Currency ($)", re.compile(r"\$\d")),
]

STAGING_SCRUBBERS: List[re.Pattern] = [
    re.compile(r"```.*?```", re.S),
    re.compile(r"Never\s+(?:use|emit|apply|allow|charge|add|stack|state)[^\n.;|]*", re.I),
    re.compile(r"\(\s*(?:never|not|replaces(?:\s+legacy)?|zero|no)\s+[^)]+\)", re.I),
    re.compile(r"(?:zero|no)\s+(?:combat\s+)?action\s+points[^\n.;|]*", re.I),
    re.compile(r"never\s+denotes\s+(?:combat\s+)?action\s+points[^\n.;|]*", re.I),
    re.compile(r"retir(?:es|ing|ed)\s+(?:the\s+)?(?:legacy|obsolete)[^\n.;|]*", re.I),
    re.compile(r"retir(?:es|ing|ed)[^\n.;|]*\b\d+[- ]?(?:CP|BP)\b[^\n.;|]*", re.I),
    re.compile(r"NEGATIVE\s+PROMPT[^\n]*", re.I),
    re.compile(r"doll-like,\s*8k,\s*16k[^\n]*", re.I),
]


def _scrub_staging_prose(text: str) -> str:
    cleaned = str(text or "")
    for pat in STAGING_SCRUBBERS:
        cleaned = pat.sub(" ", cleaned)
    return cleaned


def audit_codex_staging_dir(target_dir: str, schemas_path: str = DEFAULT_SCHEMAS_PATH, strict: bool = False) -> Tuple[List[str], Dict[str, int]]:
    findings: List[str] = []
    counts = {"md": 0, "json": 0, "tabular": 0}

    summary_path = os.path.join(target_dir, "compile_summary.json")
    if os.path.isfile(summary_path):
        counts["json"] += 1
        try:
            with open(summary_path, "r", encoding="utf-8-sig") as f:
                summary = json.load(f)
            if summary.get("totalDocs", 0) > 1:
                if summary.get("totalDocs") != 310:
                    findings.append(f"{summary_path}: Expected 310 active docs, got {summary.get('totalDocs')}")
                if not summary.get("allTargetsMatched"):
                    findings.append(f"{summary_path}: Canonical Phase 2 target counts did not all match")
        except Exception as exc:
            findings.append(f"{summary_path}: Failed to parse compile_summary.json ({exc})")

    report_path = os.path.join(target_dir, "stage3_audit_report.json")
    if os.path.isfile(report_path):
        counts["json"] += 1
        try:
            with open(report_path, "r", encoding="utf-8-sig") as f:
                rep = json.load(f)
            if rep.get("brokenActiveLinksCount", 0) > 0:
                findings.append(f"{report_path}: {rep['brokenActiveLinksCount']} broken active Compendium link(s)")
            if rep.get("duplicateIdsCount", 0) > 0:
                findings.append(f"{report_path}: {rep['duplicateIdsCount']} duplicate entity/chunk ID(s)")
        except Exception as exc:
            findings.append(f"{report_path}: Failed to parse stage3_audit_report.json ({exc})")

    crosslink_path = os.path.join(target_dir, "crosslink_index.json")
    if os.path.isfile(crosslink_path):
        counts["json"] += 1

    # Validate Plane A chunks
    plane_a_path = os.path.join(target_dir, "plane_a_chunks.json")
    if os.path.isfile(plane_a_path):
        counts["json"] += 1
        try:
            with open(plane_a_path, "r", encoding="utf-8-sig") as f:
                chunks = json.load(f)
            seen_ids = set()
            for idx, chunk in enumerate(chunks):
                lbl = f"{plane_a_path}[{idx}]"
                cid = chunk.get("id")
                if not cid:
                    findings.append(f"{lbl}: Missing chunk.id")
                elif cid in seen_ids:
                    findings.append(f"{lbl}: Duplicate chunk.id {cid!r}")
                else:
                    seen_ids.add(cid)
                for req_k in ("title", "category", "citation", "text", "tags", "status", "visibility", "source_gdoc_id", "queue_id"):
                    if req_k not in chunk or chunk[req_k] in (None, ""):
                        findings.append(f"{lbl} ({cid}): Missing required field {req_k!r}")
                if chunk.get("visibility") not in ("public", "architect"):
                    findings.append(f"{lbl} ({cid}): Invalid visibility {chunk.get('visibility')!r}")
                citation = str(chunk.get("citation", ""))
                if strict and "99.Schema.BastionLinterAndValidator" not in citation and chunk.get("category") != "schemas":
                    prose = _scrub_staging_prose(chunk.get("text_hydrated") or chunk.get("text") or "")
                    for pat_label, pat in STAGING_PROSE_SCANNERS:
                        if pat.search(prose):
                            findings.append(f"{lbl} ({cid}): {pat_label}")
        except Exception as exc:
            findings.append(f"{plane_a_path}: Invalid JSON ({exc})")

    # Validate Plane B datasets
    datasets_dir = os.path.join(target_dir, "plane_b_datasets")
    if os.path.isdir(datasets_dir):
        for fn in sorted(os.listdir(datasets_dir)):
            if not fn.endswith(".json"):
                continue
            counts["json"] += 1
            ds_key = fn[:-5]
            fp = os.path.join(datasets_dir, fn)
            try:
                with open(fp, "r", encoding="utf-8-sig") as f:
                    records = json.load(f)
            except Exception as exc:
                findings.append(f"{fp}: Invalid JSON ({exc})")
                continue

            seen_ds_ids = set()
            for idx, rec in enumerate(records):
                lbl = f"{fp}[{idx}]"
                rid = rec.get("id")
                if not rid:
                    findings.append(f"{lbl}: Missing entity id")
                elif rid in seen_ds_ids:
                    findings.append(f"{lbl}: Duplicate entity id {rid!r}")
                else:
                    seen_ds_ids.add(rid)

                comp_meta = rec.get("_compendium") or {}
                if comp_meta.get("ssot_version") != "6.310":
                    findings.append(f"{lbl} ({rid}): Expected _compendium.ssot_version == '6.310', got {comp_meta.get('ssot_version')!r}")

                if isinstance(rec.get("cp"), (int, float)):
                    costs = rec.get("costs") or {}
                    if costs.get("cp") != rec["cp"] or costs.get("bp") != rec["cp"]:
                        findings.append(f"{lbl} ({rid}): Dual-key costs.cp / costs.bp mismatch against cp={rec['cp']}")

                if ds_key == "archetypes":
                    if rec.get("cp") != 80 or rec.get("is_optional_guidance") is not True:
                        findings.append(f"{lbl} ({rid}): Archetype must carry cp=80 and is_optional_guidance=true")
                elif ds_key in ("factions", "origins", "occupations"):
                    if rec.get("free_skill_ranks") != 20 or rec.get("free_background_traits") != 2 or rec.get("recommended_feature_discount_cp") != 1:
                        findings.append(f"{lbl} ({rid}): LAW-04 pillar grants mismatch (20 SR / 2 traits / -1 CP)")
                elif ds_key == "invocations":
                    if rec.get("karma_cost") != 0 or rec.get("overchannel_burn_per_essence") != 2:
                        findings.append(f"{lbl} ({rid}): LAW-20/54 Invocation must carry karma_cost=0 and overchannel_burn_per_essence=2")
                elif ds_key == "world":
                    twp = str(rec.get("twp", ""))
                    if rec.get("uwp") != twp or len(twp.split(":")) != 9:
                        findings.append(f"{lbl} ({rid}): Invalid 9-digit TWP / UWP mirror ({twp!r})")
                    law_lvl = rec.get("law_level")
                    if isinstance(law_lvl, (int, float)) and not (0 <= law_lvl <= 15):
                        findings.append(f"{lbl} ({rid}): TWP Law Level {law_lvl} out of range 0..15")

                cr_val = rec.get("craft_cr") if isinstance(rec.get("craft_cr"), int) else rec.get("cr")
                cred_val = rec.get("credit_value")
                if isinstance(cr_val, int) and isinstance(cred_val, (int, float)):
                    euft = calculate_euft_value(cr_val)
                    if abs(cred_val - euft["credit_value"]) > 0.5:
                        findings.append(f"{lbl} ({rid}): EUFT mismatch for CR {cr_val}: {cred_val} != {euft['credit_value']}")

                if strict:
                    prose = _scrub_staging_prose(
                        " ".join(
                            str(rec.get(k) or "")
                            for k in ("name", "description_hydrated", "description", "effect", "summary", "overview", "core_tenet")
                        )
                    )
                    for pat_label, pat in STAGING_PROSE_SCANNERS:
                        if pat.search(prose):
                            findings.append(f"{lbl} ({rid}): {pat_label}")

    return findings, counts


def _parse_number(val: str) -> Optional[float]:
    raw = str(val or "").strip()
    scale = 1.0
    if re.search(r"(?:MꞒ|MCr)\b", raw, flags=re.I):
        scale = 1_000_000.0
    elif re.search(r"(?:BꞒ|BCr)\b", raw, flags=re.I):
        scale = 1_000_000_000.0
    cleaned = re.sub(r"[,_\s$Ꞓ]|(?:MꞒ|BꞒ|MCr|BCr|Cr(?:edits?)?)\b", "", raw, flags=re.I).strip()
    if not cleaned:
        return None
    m = re.match(r"^(?:CR\s*)?(-?\d+(?:\.\d+)?)$", cleaned, re.I)
    return float(m.group(1)) * scale if m else None


def audit_tabular_file(filepath: str) -> List[str]:
    delimiter = "\t" if filepath.lower().endswith(".tsv") else ","
    findings: List[str] = []
    with open(filepath, "r", encoding="utf-8-sig", newline="") as f:
        reader = csv.reader(f, delimiter=delimiter)
        rows = list(reader)

    if not rows:
        return findings

    headers = [h.strip() for h in rows[0]]
    header_joined = " | ".join(headers)
    for label, pat in PROHIBITED_PATTERNS[:-3]:
        matches = pat.findall(_scrub_negative_examples(header_joined))
        if matches:
            findings.append(f"{filepath} (Header Row): {label} -> {matches}")

    norm_headers = [re.sub(r"[^a-z0-9]+", "_", h.lower()).strip("_") for h in headers]
    cr_col = next((i for i, h in enumerate(norm_headers) if h in ("cr", "craft_cr", "crafting_cr", "item_cr", "final_cr", "cost_cr")), None)
    val_col = next((i for i, h in enumerate(norm_headers) if h in ("credit_value", "credits", "value_cr", "exact_credit_value", "market_value", "price_cr")), None)

    for row_idx, row in enumerate(rows[1:], start=2):
        row_text = " | ".join(row)
        for label, pat in PROHIBITED_PATTERNS[:-3]:
            matches = pat.findall(_scrub_negative_examples(row_text))
            if matches:
                findings.append(f"{filepath} (Row {row_idx}): {label} -> {matches}")

        if cr_col is not None and val_col is not None and cr_col < len(row) and val_col < len(row):
            cr_num = _parse_number(row[cr_col])
            val_num = _parse_number(row[val_col])
            if cr_num is not None and val_num is not None and cr_num >= 0 and float(cr_num).is_integer():
                expected = calculate_euft_value(int(cr_num))["credit_value"]
                flaw_expected = calculate_euft_value(int(cr_num), has_flaw=True)["credit_value"]
                if abs(val_num - expected) > 0.5 and abs(val_num - flaw_expected) > 0.5:
                    findings.append(
                        f"{filepath} (Row {row_idx}): EUFT Table Mismatch — CR {int(cr_num)} lists {val_num:g} Cr, expected {expected} Cr."
                    )

    return findings


# ============================================================================
# 5. CLI ENTRY POINT
# ============================================================================

def run_law60_self_tests() -> int:
    """Executes deterministic Tier 0-3 LAW-59 through LAW-62 self-test assertions (11 positive, 11 negative)."""
    # LAW-59 (3 positive, 3 negative): Companion Capacity & Size Gate, Feral 0 CP, Tier Sync DR non-stacking
    pos_l59_cap = {
        "asset_category": "Companion",
        "companion_cohort_profile": {
            "companion_feature_stages": 2,
            "bond_subfeature_capacity_cp": 10,
            "base_creature_cp": 24,
            "union_surplus_cp": 66,
            "size_category": "Large",
            "is_non_sapient": True,
            "feral_mental_cp_refund": 0,
            "wild_stigma_cp_refund": 0,
            "tier_sync_dr_stacked": False,
        },
    }
    assert len(validate_equipment_entity_math(pos_l59_cap, "L59_Cap_Pos")) == 0, "LAW-59 cap positive failed"
    neg_l59_size = {
        "asset_category": "Companion",
        "companion_cohort_profile": {
            "companion_feature_stages": 2,
            "base_creature_cp": 24,
            "union_surplus_cp": 16,
            "size_category": "Huge",
        },
    }
    errs_l59_size = validate_equipment_entity_math(neg_l59_size, "L59_Size_Neg")
    assert any("LAW-59 Stage Size Gate Violation" in e for e in errs_l59_size), "LAW-59 size gate negative failed"

    pos_l59_feral = {
        "size_category": "Diminutive",
        "size_cp_cost": 6,
        "is_non_sapient": True,
        "feral_mental_cp_refund": 0,
        "wild_stigma_cp_refund": 0,
    }
    assert len(validate_creature_statblock(pos_l59_feral, "L59_Feral_Pos")) == 0, "LAW-59 feral positive failed"
    neg_l59_feral = {
        "size_category": "Diminutive",
        "size_cp_cost": 6,
        "is_non_sapient": True,
        "feral_mental_cp_refund": 5,
        "wild_stigma_cp_refund": 2,
    }
    errs_l59_feral = validate_creature_statblock(neg_l59_feral, "L59_Feral_Neg")
    assert any("LAW-59 Cognitive Violation" in e for e in errs_l59_feral), "LAW-59 feral negative failed"

    pos_l59_sync = {
        "asset_category": "Companion",
        "companion_cohort_profile": {
            "companion_feature_stages": 3,
            "base_creature_cp": 40,
            "size_category": "Huge",
            "tier_sync_dr_stacked": False,
        },
    }
    assert len(validate_equipment_entity_math(pos_l59_sync, "L59_Sync_Pos")) == 0, "LAW-59 tier sync positive failed"
    neg_l59_sync = {
        "asset_category": "Companion",
        "companion_cohort_profile": {
            "companion_feature_stages": 3,
            "base_creature_cp": 40,
            "size_category": "Huge",
            "tier_sync_dr_stacked": True,
        },
    }
    errs_l59_sync = validate_equipment_entity_math(neg_l59_sync, "L59_Sync_Neg")
    assert any("LAW-59 Tier Sync Violation" in e for e in errs_l59_sync), "LAW-59 tier sync negative failed"

    # LAW-60 (4 positive, 4 negative): TL 5 Floor, Shield MP 5x, Automata Bandwidth, Mutually Exclusive Mobile Tax
    pos_t0 = {"asset_category": "Implant", "augmentation_profile": {"is_high_tier_active_tl5": True, "cp_cost": 2}}
    assert len(validate_equipment_entity_math(pos_t0, "Tier0_Pos")) == 0, "Tier 0 positive assertion failed"
    neg_t0 = {"asset_category": "Implant", "augmentation_profile": {"is_high_tier_active_tl5": True, "cp_cost": 1}}
    errs_t0 = validate_equipment_entity_math(neg_t0, "Tier0_Neg")
    assert any("LAW-60 TL 5 Floor Violation" in e for e in errs_t0), "Tier 0 negative assertion failed"

    layers = [
        {"armor_domain": "Biological", "layer_dr": 8},
        {"armor_domain": "Cybernetic", "layer_dr": 10},
        {"armor_domain": "Wearable", "layer_dr": 10},
    ]
    pos_t1 = {"asset_category": "Armor", "armor_layering_profile": {"layers_worn": layers, "effective_stacked_dr": 14, "force_field_dr": 10, "force_field_mp": 50}}
    assert len(validate_equipment_entity_math(pos_t1, "Tier1_Pos")) == 0, f"Tier 1 positive failed: {validate_equipment_entity_math(pos_t1, 'Tier1_Pos')}"
    neg_t1 = {"asset_category": "Armor", "armor_layering_profile": {"layers_worn": layers, "effective_stacked_dr": 14, "force_field_dr": 10, "force_field_mp": 20}}
    errs_t1 = validate_equipment_entity_math(neg_t1, "Tier1_Neg")
    assert any("LAW-60 Shield MP Violation" in e for e in errs_t1), "Tier 1 negative assertion failed"

    pos_t2 = {
        "size_and_scale": {"size_category": "Huge", "scale_multiplier": 5, "garaging_mounts_required": 5, "garaging_modules_required": 0.5},
        "structure_and_defense": {"table_base_sp_precalculated": 500, "tl_sp_multiplier": 1.0, "final_sp": 500},
        "udu_mounts": {"total_mounts_capacity": 5, "usable_mounts_after_vft_tax": 5, "class_a_envelope_mounts": 0, "class_b_discrete_mounts": 5, "mounts_allocated": 5},
        "automata_core": {"is_automata": True, "processor_rating": 2, "total_skill_ranks": 15, "max_skill_rank_cap": 6, "operator_int": 2, "command_bandwidth_units": 3, "has_drone_command_console": False},
    }
    assert len(validate_mecha_math(pos_t2, "Tier2_Pos")) == 0, f"Tier 2 positive failed: {validate_mecha_math(pos_t2, 'Tier2_Pos')}"
    neg_t2 = {
        "size_and_scale": {"size_category": "Huge", "scale_multiplier": 5, "garaging_mounts_required": 5, "garaging_modules_required": 0.5},
        "structure_and_defense": {"table_base_sp_precalculated": 500, "tl_sp_multiplier": 1.0, "final_sp": 500},
        "udu_mounts": {"total_mounts_capacity": 5, "usable_mounts_after_vft_tax": 5, "class_a_envelope_mounts": 0, "class_b_discrete_mounts": 5, "mounts_allocated": 5},
        "automata_core": {"is_automata": True, "processor_rating": 2, "total_skill_ranks": 15, "max_skill_rank_cap": 6, "operator_int": 2, "command_bandwidth_units": 4, "has_drone_command_console": False},
    }
    errs_t2 = validate_mecha_math(neg_t2, "Tier2_Neg")
    assert any("LAW-60 Automata Bandwidth Violation" in e for e in errs_t2), "Tier 2 negative assertion failed"

    pos_t3 = {
        "statistics": {"total_modules_capacity": 10.0, "is_mobile_structure": True, "mobile_chassis_tax_modules": 2.0},
        "module_configuration": [{"udu_type": "Module", "capacity_used": 8.0}],
        "economics": {"shell_crafting_cr": 40, "disconnected_modules_credit_value": 10690560, "mobile_chassis_tax_20pct_credits": 0, "credit_value": 11345920},
    }
    assert len(validate_architecture_math(pos_t3, "Tier3_Pos")) == 0, f"Tier 3 positive failed: {validate_architecture_math(pos_t3, 'Tier3_Pos')}"
    neg_t3 = {
        "statistics": {"total_modules_capacity": 10.0, "is_mobile_structure": True, "mobile_chassis_tax_modules": 2.0},
        "module_configuration": [{"udu_type": "Module", "capacity_used": 8.0}],
        "economics": {"shell_crafting_cr": 40, "disconnected_modules_credit_value": 10690560, "mobile_chassis_tax_20pct_credits": 131072, "credit_value": 11476992},
    }
    errs_t3 = validate_architecture_math(neg_t3, "Tier3_Neg")
    assert any("LAW-60 Mobile Tax Violation" in e for e in errs_t3), "Tier 3 negative assertion failed"

    # LAW-61 (2 positive, 2 negative): Mecha Scaled Shield MP & Multi-Story Architecture Shield MP
    pos_mecha_shield = {
        "size_and_scale": {"size_category": "Huge", "scale_multiplier": 5, "garaging_mounts_required": 5, "garaging_modules_required": 0.5},
        "structure_and_defense": {"table_base_sp_precalculated": 500, "tl_sp_multiplier": 1.0, "final_sp": 500, "shield_dr": 50, "shield_mp": 250},
    }
    assert len(validate_mecha_math(pos_mecha_shield, "MechaShield_Pos")) == 0, f"Mecha Shield positive failed: {validate_mecha_math(pos_mecha_shield, 'MechaShield_Pos')}"
    neg_mecha_shield = {
        "size_and_scale": {"size_category": "Huge", "scale_multiplier": 5, "garaging_mounts_required": 5, "garaging_modules_required": 0.5},
        "structure_and_defense": {"table_base_sp_precalculated": 500, "tl_sp_multiplier": 1.0, "final_sp": 500, "shield_dr": 50, "shield_mp": 50},
    }
    errs_ms = validate_mecha_math(neg_mecha_shield, "MechaShield_Neg")
    assert any("LAW-61 Mecha Shield MP Violation" in e for e in errs_ms), "Mecha Shield negative assertion failed"

    pos_arch_shield = {
        "stories": 3,
        "statistics": {"shield_dr": 50, "shield_mp": 750},
        "economics": {"shell_crafting_cr": 0, "credit_value": 10},
    }
    assert len(validate_architecture_math(pos_arch_shield, "ArchShield_Pos")) == 0, f"Architecture Shield positive failed: {validate_architecture_math(pos_arch_shield, 'ArchShield_Pos')}"
    neg_arch_shield = {
        "stories": 3,
        "statistics": {"shield_dr": 50, "shield_mp": 250},
        "economics": {"shell_crafting_cr": 0, "credit_value": 10},
    }
    errs_as = validate_architecture_math(neg_arch_shield, "ArchShield_Neg")
    assert any("LAW-61 Structural Shield MP Violation" in e for e in errs_as), "Architecture Shield negative assertion failed"

    # LAW-62 (2 positive, 2 negative): RHA DR/SP Calibration & Hyper-Dense Penetration Stacking Cap
    pos_mat_rha = {"material_profile": {"i_dr": 1.0, "i_s": 1.0, "thickness_in": 1.0, "area_sqft": 10.0, "dr_tangent": 20, "sp_homogeneous": 20}}
    assert len(validate_equipment_entity_math(pos_mat_rha, "MaterialRHA_Pos")) == 0, "Material RHA positive assertion failed"
    neg_mat_rha = {"material_profile": {"i_dr": 1.0, "i_s": 1.0, "thickness_in": 1.0, "area_sqft": 10.0, "dr_tangent": 25, "sp_homogeneous": 20}}
    errs_mr = validate_equipment_entity_math(neg_mat_rha, "MaterialRHA_Neg")
    assert any("LAW-62 Material DR/SP Violation" in e for e in errs_mr), "Material RHA negative assertion failed"

    pos_mat_pen = {"material_profile": {"i_dr": 6.35, "density_ratio_rha": 2.00, "edge_upgrade_pen": 4, "innate_type_pen": 1, "ammo_pen": 2, "total_mat_pen": 10, "total_pen": 13}}
    assert len(validate_equipment_entity_math(pos_mat_pen, "MaterialPen_Pos")) == 0, "Material Pen positive assertion failed"
    neg_mat_pen = {"material_profile": {"i_dr": 6.35, "density_ratio_rha": 2.00, "edge_upgrade_pen": 4, "innate_type_pen": 1, "ammo_pen": 2, "total_mat_pen": 10, "total_pen": 17}}
    errs_mp = validate_equipment_entity_math(neg_mat_pen, "MaterialPen_Neg")
    assert any("LAW-62 Material Penetration Violation" in e for e in errs_mp), "Material Pen negative assertion failed"

    assert get_law56_complexity_tier(55) == "Ascendant (Apex / Super-Capital) (CR 55-59)"
    print("BASTION Self-Test Suite PASSED: 22/22 deterministic LAW-59..LAW-62 assertions verified (11 positive, 11 negative) + CR 55 Ascendant.")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(
        description="BASTION Deterministic Archival Linter, Schema Validator & EUFT/Armor Math Engine"
    )
    parser.add_argument("target", nargs="?", default=".", help="File or directory to audit (.md, .json, .tsv, .csv)")
    parser.add_argument("--schemas", default=DEFAULT_SCHEMAS_PATH, help="Path to schemas.json")
    parser.add_argument("--schema", default=None, help="Explicit schema name for JSON validation")
    parser.add_argument("--strict", action="store_true", help="Enable strict SSOT v6.310 prose & invariant checks on staged Codex payloads")
    parser.add_argument("--ssot", action="store_true", help="Enforce Two-Tier /game_rules Hub & Leaf structural checks on .md files")
    parser.add_argument("--self-test", action="store_true", help="Run deterministic LAW-59..LAW-62 Tier 0-3 self-test assertions (22/22)")
    parser.add_argument("--calc-euft", type=int, default=None, metavar="CR", help="Calculate canonical EUFT valuation for a Crafting CR")
    parser.add_argument("--flaw", action="store_true", help="Apply -1 CR Flaw (x0.75) to --calc-euft")
    parser.add_argument("--ws", type=int, default=None, help="Character Wealth Score (WS) for Liquidity Gap calculation")
    parser.add_argument("--calc-armor", type=str, default=None, metavar="DR_CSV", help="Comma-separated cross-domain Armor DR layers (e.g. 18,8,4)")
    parser.add_argument("--pen", type=int, default=0, help="Weapon Penetration for --calc-armor")
    parser.add_argument("--sta", type=int, default=0, help="Target Stamina Base Toughness modifier for --calc-armor")
    parser.add_argument("--raw", type=int, default=None, help="Raw incoming damage for --calc-armor")
    parser.add_argument("--force", action="store_true", help="Apply Force Pulse half-DR rule to --calc-armor")
    parser.add_argument("--calc-material", type=float, default=None, metavar="I_DR", help="Calculate LAW-62 RHA material calibration from Normalized Penetration Index (I_DR)")
    parser.add_argument("--i-s", type=float, default=1.0, help="Normalized Structure Index (I_S) for --calc-material")
    parser.add_argument("--thickness", type=float, default=1.0, help="Thickness in inches for --calc-material")
    parser.add_argument("--area", type=float, default=10.0, help="Panel area in sq ft for --calc-material")
    parser.add_argument("--density", type=float, default=1.0, help="Density ratio vs RHA Steel (7.85 g/cm3 = 1.0) for --calc-material")
    parser.add_argument("--edge-pen", type=int, default=0, help="Edge upgrade penetration (Mono/Vibro) for --calc-material")
    parser.add_argument("--innate-pen", type=int, default=0, help="Innate damage-type penetration (+1 Piercing) for --calc-material")
    parser.add_argument("--ammo-pen", type=int, default=0, help="Ammunition penetration for --calc-material")

    args = parser.parse_args()

    if args.self_test:
        return run_law60_self_tests()

    if args.calc_material is not None:
        print(
            json.dumps(
                calculate_rha_material(
                    i_dr=args.calc_material,
                    i_s=args.i_s,
                    thickness_in=args.thickness,
                    area_sqft=args.area,
                    density_ratio_rha=args.density,
                    edge_upgrade_pen=args.edge_pen,
                    innate_type_pen=args.innate_pen,
                    ammo_pen=args.ammo_pen,
                ),
                indent=2,
            )
        )
        return 0

    if args.calc_euft is not None:
        print(json.dumps(calculate_euft_value(args.calc_euft, has_flaw=args.flaw, wealth_score=args.ws), indent=2))
        return 0

    if args.calc_armor is not None:
        layers = [int(x.strip()) for x in args.calc_armor.split(",") if x.strip()]
        print(
            json.dumps(
                calculate_cross_domain_armor_dr(
                    layers,
                    penetration=args.pen,
                    stamina_mod=args.sta,
                    raw_damage=args.raw,
                    is_force_damage=args.force,
                ),
                indent=2,
            )
        )
        return 0

    target = args.target
    all_findings: List[str] = []
    counts = {"md": 0, "json": 0, "tabular": 0}

    def _process_file(fp: str, base_dir: Optional[str] = None) -> None:
        low = fp.lower()
        if low.endswith(".md"):
            counts["md"] += 1
            all_findings.extend(audit_markdown_file(fp, base_dir=base_dir, enforce_ssot=args.ssot))
        elif low.endswith(".json"):
            counts["json"] += 1
            all_findings.extend(audit_json_file(fp, schemas_path=args.schemas, forced_schema=args.schema))
        elif low.endswith((".tsv", ".csv")):
            counts["tabular"] += 1
            all_findings.extend(audit_tabular_file(fp))

    if os.path.isfile(target):
        _process_file(target)
    elif os.path.isdir(target) and (
        os.path.isfile(os.path.join(target, "plane_a_chunks.json"))
        or os.path.isdir(os.path.join(target, "plane_b_datasets"))
    ):
        staging_findings, staging_counts = audit_codex_staging_dir(target, schemas_path=args.schemas, strict=args.strict)
        all_findings.extend(staging_findings)
        counts["md"] += staging_counts["md"]
        counts["json"] += staging_counts["json"]
        counts["tabular"] += staging_counts["tabular"]
    elif os.path.isdir(target):
        for root, _, files in sorted(os.walk(target)):
            for fn in sorted(files):
                _process_file(os.path.join(root, fn), base_dir=target)
    else:
        print(f"ERROR: Target path not found: {target}", file=sys.stderr)
        return 2

    print(
        f"BASTION Audit Complete: {counts['md']} Markdown, {counts['json']} JSON, {counts['tabular']} Tabular files scanned — {len(all_findings)} violations found."
    )
    for item in all_findings:
        print(" [VIOLATION]", item)
    return 1 if all_findings else 0


if __name__ == "__main__":
    sys.exit(main())
