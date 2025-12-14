/**
 * Armory Weapon Taxonomy
 *
 * 5-Level Hierarchy: Domain → Category → Family → Type → Variant
 *
 * This is the canonical classification system for all weapons.
 * Each weapon has ONE position in this hierarchy but multiple facet values.
 */

// =============================================================================
// LEVEL 1: DOMAIN (4 domains)
// =============================================================================

export const DOMAINS = {
  MELEE: 'melee',
  RANGED: 'ranged',
  SIEGE: 'siege',
  AUXILIARY: 'auxiliary',
} as const;

export type Domain = typeof DOMAINS[keyof typeof DOMAINS];

export const DOMAIN_LABELS: Record<Domain, string> = {
  [DOMAINS.MELEE]: 'Melee',
  [DOMAINS.RANGED]: 'Ranged',
  [DOMAINS.SIEGE]: 'Siege',
  [DOMAINS.AUXILIARY]: 'Auxiliary',
};

export const DOMAIN_DESCRIPTIONS: Record<Domain, string> = {
  [DOMAINS.MELEE]: 'Close combat weapons requiring physical contact or proximity',
  [DOMAINS.RANGED]: 'Weapons that project force at distance',
  [DOMAINS.SIEGE]: 'Large-scale weapons for attacking or defending fortifications',
  [DOMAINS.AUXILIARY]: 'Defensive equipment, entrapment devices, and incendiary weapons',
};

// =============================================================================
// LEVEL 2: CATEGORY (by domain)
// =============================================================================

export const MELEE_CATEGORIES = {
  BLADED: 'bladed',
  IMPACT: 'impact',
  POLEARMS: 'polearms',
  FLEXIBLE: 'flexible',
  UNARMED: 'unarmed',
} as const;

export const RANGED_CATEGORIES = {
  PROJECTILE: 'projectile',
  THROWN: 'thrown',
  FIREARMS: 'firearms',
  PNEUMATIC: 'pneumatic',
} as const;

export const SIEGE_CATEGORIES = {
  ARTILLERY: 'artillery',
  ASSAULT: 'assault',
  SIEGE_DEFENSIVE: 'siege_defensive',
} as const;

export const AUXILIARY_CATEGORIES = {
  ARMOR_DEFENSIVE: 'armor_defensive',
  ENTRAPMENT: 'entrapment',
  INCENDIARY: 'incendiary',
} as const;

export type MeleeCategory = typeof MELEE_CATEGORIES[keyof typeof MELEE_CATEGORIES];
export type RangedCategory = typeof RANGED_CATEGORIES[keyof typeof RANGED_CATEGORIES];
export type SiegeCategory = typeof SIEGE_CATEGORIES[keyof typeof SIEGE_CATEGORIES];
export type AuxiliaryCategory = typeof AUXILIARY_CATEGORIES[keyof typeof AUXILIARY_CATEGORIES];

export type Category = MeleeCategory | RangedCategory | SiegeCategory | AuxiliaryCategory;

export const CATEGORY_LABELS: Record<Category, string> = {
  // Melee
  [MELEE_CATEGORIES.BLADED]: 'Bladed',
  [MELEE_CATEGORIES.IMPACT]: 'Impact',
  [MELEE_CATEGORIES.POLEARMS]: 'Polearms',
  [MELEE_CATEGORIES.FLEXIBLE]: 'Flexible',
  [MELEE_CATEGORIES.UNARMED]: 'Unarmed',
  // Ranged
  [RANGED_CATEGORIES.PROJECTILE]: 'Projectile',
  [RANGED_CATEGORIES.THROWN]: 'Thrown',
  [RANGED_CATEGORIES.FIREARMS]: 'Firearms',
  [RANGED_CATEGORIES.PNEUMATIC]: 'Pneumatic',
  // Siege
  [SIEGE_CATEGORIES.ARTILLERY]: 'Artillery',
  [SIEGE_CATEGORIES.ASSAULT]: 'Assault',
  [SIEGE_CATEGORIES.SIEGE_DEFENSIVE]: 'Siege Defensive',
  // Auxiliary
  [AUXILIARY_CATEGORIES.ARMOR_DEFENSIVE]: 'Defensive Equipment',
  [AUXILIARY_CATEGORIES.ENTRAPMENT]: 'Entrapment',
  [AUXILIARY_CATEGORIES.INCENDIARY]: 'Incendiary',
};

// Map domains to their valid categories
export const DOMAIN_CATEGORIES: Record<Domain, readonly Category[]> = {
  [DOMAINS.MELEE]: Object.values(MELEE_CATEGORIES),
  [DOMAINS.RANGED]: Object.values(RANGED_CATEGORIES),
  [DOMAINS.SIEGE]: Object.values(SIEGE_CATEGORIES),
  [DOMAINS.AUXILIARY]: Object.values(AUXILIARY_CATEGORIES),
};

// =============================================================================
// LEVEL 3: FAMILY (by category)
// =============================================================================

export const BLADED_FAMILIES = {
  SWORDS: 'swords',
  DAGGERS: 'daggers',
  KNIVES: 'knives',
  AXES: 'axes',
  MACHETES: 'machetes',
  SPECIALIZED: 'specialized_bladed',
} as const;

export const IMPACT_FAMILIES = {
  CLUBS: 'clubs',
  MACES: 'maces',
  HAMMERS: 'hammers',
  PICKS: 'picks',
} as const;

export const POLEARM_FAMILIES = {
  SPEARS: 'spears',
  HAFTED: 'hafted',
  LANCES: 'lances',
  STAVES: 'staves',
} as const;

export const FLEXIBLE_FAMILIES = {
  WHIPS: 'whips',
  CHAINS: 'chains',
  FLAILS: 'flails',
} as const;

export const UNARMED_FAMILIES = {
  HAND_WEAPONS: 'hand_weapons',
  FOOT_WEAPONS: 'foot_weapons',
} as const;

export const PROJECTILE_FAMILIES = {
  BOWS: 'bows',
  CROSSBOWS: 'crossbows',
  MECHANICAL: 'mechanical',
} as const;

export const THROWN_FAMILIES = {
  BLADED_THROWN: 'bladed_thrown',
  IMPACT_THROWN: 'impact_thrown',
  SHAFT_THROWN: 'shaft_thrown',
} as const;

export const FIREARM_FAMILIES = {
  HANDGUNS: 'handguns',
  LONG_GUNS: 'long_guns',
  SHOTGUNS: 'shotguns',
  AUTOMATIC: 'automatic',
  SPECIALTY: 'specialty_firearms',
} as const;

export const PNEUMATIC_FAMILIES = {
  AIR_GUNS: 'air_guns',
  BLOWGUNS: 'blowguns',
} as const;

export const ARTILLERY_FAMILIES = {
  TORSION: 'torsion',
  TENSION: 'tension',
  GUNPOWDER_ARTILLERY: 'gunpowder_artillery',
  MODERN_ARTILLERY: 'modern_artillery',
} as const;

export const SIEGE_ASSAULT_FAMILIES = {
  BATTERING: 'battering',
  SCALING: 'scaling',
  MOBILE: 'mobile_siege',
} as const;

export const SIEGE_DEFENSIVE_FAMILIES = {
  BOILING: 'boiling',
  FIRE_BASED: 'fire_based',
  MECHANICAL_DEFENSE: 'mechanical_defense',
} as const;

export const DEFENSIVE_FAMILIES = {
  SHIELDS: 'shields',
  BODY_ARMOR: 'body_armor',
  HELMETS: 'helmets',
} as const;

export const ENTRAPMENT_FAMILIES = {
  NETS: 'nets',
  RESTRAINTS: 'restraints',
  AREA_DENIAL: 'area_denial',
} as const;

export const INCENDIARY_FAMILIES = {
  THROWN_FIRE: 'thrown_fire',
  PROJECTED_FIRE: 'projected_fire',
  PLACED_FIRE: 'placed_fire',
} as const;

export type Family =
  | typeof BLADED_FAMILIES[keyof typeof BLADED_FAMILIES]
  | typeof IMPACT_FAMILIES[keyof typeof IMPACT_FAMILIES]
  | typeof POLEARM_FAMILIES[keyof typeof POLEARM_FAMILIES]
  | typeof FLEXIBLE_FAMILIES[keyof typeof FLEXIBLE_FAMILIES]
  | typeof UNARMED_FAMILIES[keyof typeof UNARMED_FAMILIES]
  | typeof PROJECTILE_FAMILIES[keyof typeof PROJECTILE_FAMILIES]
  | typeof THROWN_FAMILIES[keyof typeof THROWN_FAMILIES]
  | typeof FIREARM_FAMILIES[keyof typeof FIREARM_FAMILIES]
  | typeof PNEUMATIC_FAMILIES[keyof typeof PNEUMATIC_FAMILIES]
  | typeof ARTILLERY_FAMILIES[keyof typeof ARTILLERY_FAMILIES]
  | typeof SIEGE_ASSAULT_FAMILIES[keyof typeof SIEGE_ASSAULT_FAMILIES]
  | typeof SIEGE_DEFENSIVE_FAMILIES[keyof typeof SIEGE_DEFENSIVE_FAMILIES]
  | typeof DEFENSIVE_FAMILIES[keyof typeof DEFENSIVE_FAMILIES]
  | typeof ENTRAPMENT_FAMILIES[keyof typeof ENTRAPMENT_FAMILIES]
  | typeof INCENDIARY_FAMILIES[keyof typeof INCENDIARY_FAMILIES];

export const FAMILY_LABELS: Record<Family, string> = {
  // Bladed
  [BLADED_FAMILIES.SWORDS]: 'Swords',
  [BLADED_FAMILIES.DAGGERS]: 'Daggers',
  [BLADED_FAMILIES.KNIVES]: 'Knives',
  [BLADED_FAMILIES.AXES]: 'Axes',
  [BLADED_FAMILIES.MACHETES]: 'Machetes',
  [BLADED_FAMILIES.SPECIALIZED]: 'Specialized Bladed',
  // Impact
  [IMPACT_FAMILIES.CLUBS]: 'Clubs',
  [IMPACT_FAMILIES.MACES]: 'Maces',
  [IMPACT_FAMILIES.HAMMERS]: 'Hammers',
  [IMPACT_FAMILIES.PICKS]: 'Picks',
  // Polearms
  [POLEARM_FAMILIES.SPEARS]: 'Spears',
  [POLEARM_FAMILIES.HAFTED]: 'Hafted Polearms',
  [POLEARM_FAMILIES.LANCES]: 'Lances',
  [POLEARM_FAMILIES.STAVES]: 'Staves',
  // Flexible
  [FLEXIBLE_FAMILIES.WHIPS]: 'Whips',
  [FLEXIBLE_FAMILIES.CHAINS]: 'Chains',
  [FLEXIBLE_FAMILIES.FLAILS]: 'Flails',
  // Unarmed
  [UNARMED_FAMILIES.HAND_WEAPONS]: 'Hand Weapons',
  [UNARMED_FAMILIES.FOOT_WEAPONS]: 'Foot Weapons',
  // Projectile
  [PROJECTILE_FAMILIES.BOWS]: 'Bows',
  [PROJECTILE_FAMILIES.CROSSBOWS]: 'Crossbows',
  [PROJECTILE_FAMILIES.MECHANICAL]: 'Mechanical Throwers',
  // Thrown
  [THROWN_FAMILIES.BLADED_THROWN]: 'Bladed Thrown',
  [THROWN_FAMILIES.IMPACT_THROWN]: 'Impact Thrown',
  [THROWN_FAMILIES.SHAFT_THROWN]: 'Shaft Thrown',
  // Firearms
  [FIREARM_FAMILIES.HANDGUNS]: 'Handguns',
  [FIREARM_FAMILIES.LONG_GUNS]: 'Long Guns',
  [FIREARM_FAMILIES.SHOTGUNS]: 'Shotguns',
  [FIREARM_FAMILIES.AUTOMATIC]: 'Automatic Weapons',
  [FIREARM_FAMILIES.SPECIALTY]: 'Specialty Firearms',
  // Pneumatic
  [PNEUMATIC_FAMILIES.AIR_GUNS]: 'Air Guns',
  [PNEUMATIC_FAMILIES.BLOWGUNS]: 'Blowguns',
  // Artillery
  [ARTILLERY_FAMILIES.TORSION]: 'Torsion Artillery',
  [ARTILLERY_FAMILIES.TENSION]: 'Tension Artillery',
  [ARTILLERY_FAMILIES.GUNPOWDER_ARTILLERY]: 'Gunpowder Artillery',
  [ARTILLERY_FAMILIES.MODERN_ARTILLERY]: 'Modern Artillery',
  // Siege Assault
  [SIEGE_ASSAULT_FAMILIES.BATTERING]: 'Battering Weapons',
  [SIEGE_ASSAULT_FAMILIES.SCALING]: 'Scaling Equipment',
  [SIEGE_ASSAULT_FAMILIES.MOBILE]: 'Mobile Siege',
  // Siege Defensive
  [SIEGE_DEFENSIVE_FAMILIES.BOILING]: 'Boiling Defenses',
  [SIEGE_DEFENSIVE_FAMILIES.FIRE_BASED]: 'Fire-Based Defenses',
  [SIEGE_DEFENSIVE_FAMILIES.MECHANICAL_DEFENSE]: 'Mechanical Defenses',
  // Defensive
  [DEFENSIVE_FAMILIES.SHIELDS]: 'Shields',
  [DEFENSIVE_FAMILIES.BODY_ARMOR]: 'Body Armor',
  [DEFENSIVE_FAMILIES.HELMETS]: 'Helmets',
  // Entrapment
  [ENTRAPMENT_FAMILIES.NETS]: 'Nets',
  [ENTRAPMENT_FAMILIES.RESTRAINTS]: 'Restraints',
  [ENTRAPMENT_FAMILIES.AREA_DENIAL]: 'Area Denial',
  // Incendiary
  [INCENDIARY_FAMILIES.THROWN_FIRE]: 'Thrown Incendiary',
  [INCENDIARY_FAMILIES.PROJECTED_FIRE]: 'Projected Fire',
  [INCENDIARY_FAMILIES.PLACED_FIRE]: 'Placed Incendiary',
};

// =============================================================================
// TAXONOMY PATH
// =============================================================================

export interface TaxonomyPath {
  domain: Domain;
  category: Category;
  family: Family;
  type: string;      // e.g., "longsword", "katana"
  variant?: string;  // e.g., "german_longsword", "italian_longsword"
}

/**
 * Generate a dot-notation path string from taxonomy
 * e.g., "melee.bladed.swords.longsword.german"
 */
export function taxonomyToPath(taxonomy: TaxonomyPath): string {
  const parts = [taxonomy.domain, taxonomy.category, taxonomy.family, taxonomy.type];
  if (taxonomy.variant) {
    parts.push(taxonomy.variant);
  }
  return parts.join('.');
}

/**
 * Parse a dot-notation path string to taxonomy
 */
export function pathToTaxonomy(path: string): TaxonomyPath {
  const parts = path.split('.');
  if (parts.length < 4) {
    throw new Error(`Invalid taxonomy path: ${path}`);
  }
  return {
    domain: parts[0] as Domain,
    category: parts[1] as Category,
    family: parts[2] as Family,
    type: parts[3],
    variant: parts[4],
  };
}
