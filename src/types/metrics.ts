/**
 * Armory Weapon Metrics
 *
 * Scoring and comparison attributes for weapons.
 * Universal metrics apply to ALL weapons.
 * Domain-specific metrics provide detailed attributes per weapon type.
 */

// =============================================================================
// UNIVERSAL METRICS (All Weapons)
// =============================================================================

/**
 * Historical significance scoring (1-10 scale)
 */
export interface HistoricalSignificance {
  /** Did this weapon change the outcome of battles or warfare tactics? */
  battlefieldImpact: number;
  /** Symbolic, ceremonial, or cultural importance */
  culturalImportance: number;
  /** Technological advancement over predecessors */
  technologicalInnovation: number;
  /** Duration of relevance in warfare/use */
  longevity: number;
  /** Did this weapon influence later designs? */
  influence: number;
}

export const ABUNDANCE_LEVELS = {
  UNIQUE: 'unique',
  EXTREMELY_RARE: 'extremely_rare',
  RARE: 'rare',
  UNCOMMON: 'uncommon',
  COMMON: 'common',
  VERY_COMMON: 'very_common',
  UBIQUITOUS: 'ubiquitous',
} as const;

export type AbundanceLevel = typeof ABUNDANCE_LEVELS[keyof typeof ABUNDANCE_LEVELS];

export const ABUNDANCE_LABELS: Record<AbundanceLevel, string> = {
  [ABUNDANCE_LEVELS.UNIQUE]: 'Unique',
  [ABUNDANCE_LEVELS.EXTREMELY_RARE]: 'Extremely Rare',
  [ABUNDANCE_LEVELS.RARE]: 'Rare',
  [ABUNDANCE_LEVELS.UNCOMMON]: 'Uncommon',
  [ABUNDANCE_LEVELS.COMMON]: 'Common',
  [ABUNDANCE_LEVELS.VERY_COMMON]: 'Very Common',
  [ABUNDANCE_LEVELS.UBIQUITOUS]: 'Ubiquitous',
};

/**
 * Rarity and collectibility metrics
 */
export interface RarityMetrics {
  /** How common was this weapon when actively used? */
  historicalAbundance: AbundanceLevel;
  /** How many examples survive today? */
  survivalRate: AbundanceLevel;
  /** Modern collector interest (1-10) */
  collectibility: number;
}

/**
 * Craftsmanship metrics
 */
export interface CraftsmanshipMetrics {
  /** Difficulty to manufacture (1-10) */
  constructionComplexity: number;
  /** Range of material quality typically seen */
  materialQualityRange: { min: number; max: number };
  /** Potential for decorative excellence (1-10) */
  artisanshipPotential: number;
}

/**
 * Universal metrics that apply to ALL weapons
 */
export interface UniversalMetrics {
  historical: HistoricalSignificance;
  rarity: RarityMetrics;
  craftsmanship: CraftsmanshipMetrics;
}

// =============================================================================
// MELEE-SPECIFIC METRICS
// =============================================================================

export const DAMAGE_TYPES = {
  CUT: 'cut',
  THRUST: 'thrust',
  CRUSH: 'crush',
  CHOP: 'chop',
  HOOK: 'hook',
  ENTANGLE: 'entangle',
} as const;

export type DamageType = typeof DAMAGE_TYPES[keyof typeof DAMAGE_TYPES];

export const DAMAGE_TYPE_LABELS: Record<DamageType, string> = {
  [DAMAGE_TYPES.CUT]: 'Cut',
  [DAMAGE_TYPES.THRUST]: 'Thrust',
  [DAMAGE_TYPES.CRUSH]: 'Crush',
  [DAMAGE_TYPES.CHOP]: 'Chop',
  [DAMAGE_TYPES.HOOK]: 'Hook',
  [DAMAGE_TYPES.ENTANGLE]: 'Entangle',
};

export interface MeleeMetrics {
  /** Effective reach in millimeters */
  reach: { min: number; max: number; typical: number };
  /** Primary damage types this weapon inflicts */
  damageTypes: DamageType[];
  /** Defensive capability (1-10) */
  guardQualities: number;
  /** Ability to control opponent's weapon in the bind (1-10) */
  bindingCapability: number;
  /** Range of techniques possible (1-10) */
  versatility: number;
  /** Difficulty to master (1-10) */
  learningCurve: number;
  /** How tiring to use in extended combat (1-10, 10 = very tiring) */
  fatigueRate: number;
  /** Armor penetration capability (1-10) */
  armorPenetration: number;
}

// =============================================================================
// RANGED-SPECIFIC METRICS (Non-Firearm)
// =============================================================================

export interface RangedMetrics {
  /** Effective combat range in meters */
  effectiveRange: { min: number; max: number };
  /** Maximum possible range in meters */
  maximumRange: number;
  /** Precision potential (1-10) */
  accuracy: number;
  /** Projectiles per minute under normal conditions */
  rateOfFire: number;
  /** For bows: draw weight in pounds */
  drawWeight?: { min: number; max: number };
  /** Time to reload/ready next shot in seconds */
  reloadTime: number;
  /** Approximate projectile velocity in m/s */
  projectileVelocity: number;
  /** Ability to penetrate armor (1-10) */
  armorPenetration: number;
}

// =============================================================================
// FIREARM-SPECIFIC METRICS
// =============================================================================

export const FIREARM_ACTIONS = {
  MATCHLOCK: 'matchlock',
  WHEELLOCK: 'wheellock',
  FLINTLOCK: 'flintlock',
  PERCUSSION: 'percussion',
  BOLT_ACTION: 'bolt_action',
  LEVER_ACTION: 'lever_action',
  PUMP_ACTION: 'pump_action',
  SEMI_AUTOMATIC: 'semi_automatic',
  AUTOMATIC: 'automatic',
  REVOLVER: 'revolver',
  BREAK_ACTION: 'break_action',
} as const;

export type FirearmAction = typeof FIREARM_ACTIONS[keyof typeof FIREARM_ACTIONS];

export const FIREARM_ACTION_LABELS: Record<FirearmAction, string> = {
  [FIREARM_ACTIONS.MATCHLOCK]: 'Matchlock',
  [FIREARM_ACTIONS.WHEELLOCK]: 'Wheellock',
  [FIREARM_ACTIONS.FLINTLOCK]: 'Flintlock',
  [FIREARM_ACTIONS.PERCUSSION]: 'Percussion Cap',
  [FIREARM_ACTIONS.BOLT_ACTION]: 'Bolt Action',
  [FIREARM_ACTIONS.LEVER_ACTION]: 'Lever Action',
  [FIREARM_ACTIONS.PUMP_ACTION]: 'Pump Action',
  [FIREARM_ACTIONS.SEMI_AUTOMATIC]: 'Semi-Automatic',
  [FIREARM_ACTIONS.AUTOMATIC]: 'Automatic',
  [FIREARM_ACTIONS.REVOLVER]: 'Revolver',
  [FIREARM_ACTIONS.BREAK_ACTION]: 'Break Action',
};

export interface FirearmMetrics {
  /** Caliber in standard notation (e.g., "9mm", ".45 ACP", "5.56x45mm") */
  caliber: string;
  /** Effective combat range in meters */
  effectiveRange: { min: number; max: number };
  /** Muzzle velocity in m/s */
  muzzleVelocity: number;
  /** Rounds per minute (for automatic: cyclic rate) */
  rateOfFire: number;
  /** Magazine/cylinder capacity */
  magazineCapacity: number | null;
  /** Action type */
  action: FirearmAction;
  /** Mechanical reliability (1-10) */
  reliability: number;
  /** Stopping power (1-10) */
  stoppingPower: number;
  /** Recoil severity (1-10, 10 = heavy recoil) */
  recoil: number;
}

// =============================================================================
// SIEGE-SPECIFIC METRICS
// =============================================================================

export const MOBILITY_CLASSES = {
  STATIC: 'static',
  RELOCATABLE: 'relocatable',
  MOBILE: 'mobile',
  MOUNTED: 'mounted',
} as const;

export type MobilityClass = typeof MOBILITY_CLASSES[keyof typeof MOBILITY_CLASSES];

export const MOBILITY_CLASS_LABELS: Record<MobilityClass, string> = {
  [MOBILITY_CLASSES.STATIC]: 'Static',
  [MOBILITY_CLASSES.RELOCATABLE]: 'Relocatable',
  [MOBILITY_CLASSES.MOBILE]: 'Mobile',
  [MOBILITY_CLASSES.MOUNTED]: 'Vehicle/Ship Mounted',
};

export interface SiegeMetrics {
  /** Number of operators required */
  crewSize: { min: number; max: number };
  /** Time to set up/assemble in minutes */
  setupTime: number;
  /** Projectile weight in kilograms */
  projectileWeight: { min: number; max: number };
  /** Effective range in meters */
  effectiveRange: { min: number; max: number };
  /** Shots per hour */
  rateOfFire: number;
  /** How easily can it be moved */
  mobilityClass: MobilityClass;
  /** Damage to fortifications (1-10) */
  fortificationDamage: number;
}

// =============================================================================
// DEFENSIVE-SPECIFIC METRICS (Auxiliary)
// =============================================================================

export const PROTECTION_TYPES = {
  IMPACT: 'impact',
  CUT: 'cut',
  THRUST: 'thrust',
  PROJECTILE: 'projectile',
  ENVIRONMENTAL: 'environmental',
} as const;

export type ProtectionType = typeof PROTECTION_TYPES[keyof typeof PROTECTION_TYPES];

export const PROTECTION_TYPE_LABELS: Record<ProtectionType, string> = {
  [PROTECTION_TYPES.IMPACT]: 'Impact',
  [PROTECTION_TYPES.CUT]: 'Cutting',
  [PROTECTION_TYPES.THRUST]: 'Thrusting',
  [PROTECTION_TYPES.PROJECTILE]: 'Projectile',
  [PROTECTION_TYPES.ENVIRONMENTAL]: 'Environmental',
};

export interface DefensiveMetrics {
  /** Types of attacks protected against */
  protectionTypes: ProtectionType[];
  /** Overall protection level (1-10) */
  protectionLevel: number;
  /** Coverage area (1-10, 10 = full body) */
  coverage: number;
  /** Movement restriction (1-10, 10 = severe restriction) */
  mobilityPenalty: number;
  /** Encumbrance/weight burden (1-10) */
  encumbrance: number;
  /** Can be used offensively (shield bash, etc.) */
  offensiveCapability: number;
}

// =============================================================================
// COMBINED DOMAIN METRICS
// =============================================================================

export type DomainSpecificMetrics =
  | { type: 'melee'; data: MeleeMetrics }
  | { type: 'ranged'; data: RangedMetrics }
  | { type: 'firearm'; data: FirearmMetrics }
  | { type: 'siege'; data: SiegeMetrics }
  | { type: 'defensive'; data: DefensiveMetrics }
  | { type: 'none'; data: null };

export interface WeaponMetrics {
  universal: UniversalMetrics;
  domainSpecific: DomainSpecificMetrics;
}

// =============================================================================
// COMPARISON HELPERS
// =============================================================================

/**
 * Overall "power score" calculated from metrics
 * Useful for quick comparisons and sorting
 */
export function calculateOverallScore(metrics: WeaponMetrics): number {
  const { historical, rarity, craftsmanship } = metrics.universal;

  // Weight historical significance heavily
  const historicalScore =
    (historical.battlefieldImpact * 2 +
      historical.culturalImportance +
      historical.technologicalInnovation * 1.5 +
      historical.longevity +
      historical.influence * 1.5) / 7;

  // Collectibility bonus
  const rarityBonus = rarity.collectibility * 0.5;

  // Craftsmanship bonus
  const craftBonus = craftsmanship.artisanshipPotential * 0.3;

  return Math.round((historicalScore + rarityBonus + craftBonus) * 10) / 10;
}

/**
 * Get comparable stats between two weapons of the same domain
 */
export function getComparableStats(
  metrics1: DomainSpecificMetrics,
  metrics2: DomainSpecificMetrics
): string[] {
  if (metrics1.type !== metrics2.type) {
    return []; // Can't compare different domains meaningfully
  }

  switch (metrics1.type) {
    case 'melee':
      return [
        'reach',
        'guardQualities',
        'bindingCapability',
        'versatility',
        'learningCurve',
        'fatigueRate',
        'armorPenetration',
      ];
    case 'ranged':
      return [
        'effectiveRange',
        'maximumRange',
        'accuracy',
        'rateOfFire',
        'reloadTime',
        'projectileVelocity',
        'armorPenetration',
      ];
    case 'firearm':
      return [
        'effectiveRange',
        'muzzleVelocity',
        'rateOfFire',
        'magazineCapacity',
        'reliability',
        'stoppingPower',
        'recoil',
      ];
    case 'siege':
      return [
        'crewSize',
        'setupTime',
        'projectileWeight',
        'effectiveRange',
        'rateOfFire',
        'fortificationDamage',
      ];
    case 'defensive':
      return [
        'protectionLevel',
        'coverage',
        'mobilityPenalty',
        'encumbrance',
        'offensiveCapability',
      ];
    default:
      return [];
  }
}
