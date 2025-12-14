/**
 * Armory Faceted Classification
 *
 * Cross-cutting attributes that allow filtering across the taxonomy.
 * Each weapon has ONE canonical taxonomy position but MULTIPLE facet values.
 */

// =============================================================================
// TEMPORAL FACET
// =============================================================================

export const ERAS = {
  PREHISTORIC: 'prehistoric',       // Before 3000 BCE
  ANCIENT: 'ancient',               // 3000 BCE - 500 CE
  EARLY_MEDIEVAL: 'early_medieval', // 500 - 1000 CE
  HIGH_MEDIEVAL: 'high_medieval',   // 1000 - 1300 CE
  LATE_MEDIEVAL: 'late_medieval',   // 1300 - 1500 CE
  RENAISSANCE: 'renaissance',       // 1500 - 1650 CE
  EARLY_MODERN: 'early_modern',     // 1650 - 1800 CE
  INDUSTRIAL: 'industrial',         // 1800 - 1914 CE
  MODERN: 'modern',                 // 1914 - 1990 CE
  CONTEMPORARY: 'contemporary',     // 1990 - present
} as const;

export type Era = typeof ERAS[keyof typeof ERAS];

export const ERA_LABELS: Record<Era, string> = {
  [ERAS.PREHISTORIC]: 'Prehistoric',
  [ERAS.ANCIENT]: 'Ancient',
  [ERAS.EARLY_MEDIEVAL]: 'Early Medieval',
  [ERAS.HIGH_MEDIEVAL]: 'High Medieval',
  [ERAS.LATE_MEDIEVAL]: 'Late Medieval',
  [ERAS.RENAISSANCE]: 'Renaissance',
  [ERAS.EARLY_MODERN]: 'Early Modern',
  [ERAS.INDUSTRIAL]: 'Industrial',
  [ERAS.MODERN]: 'Modern',
  [ERAS.CONTEMPORARY]: 'Contemporary',
};

export const ERA_YEAR_RANGES: Record<Era, { start: number; end: number }> = {
  [ERAS.PREHISTORIC]: { start: -100000, end: -3000 },
  [ERAS.ANCIENT]: { start: -3000, end: 500 },
  [ERAS.EARLY_MEDIEVAL]: { start: 500, end: 1000 },
  [ERAS.HIGH_MEDIEVAL]: { start: 1000, end: 1300 },
  [ERAS.LATE_MEDIEVAL]: { start: 1300, end: 1500 },
  [ERAS.RENAISSANCE]: { start: 1500, end: 1650 },
  [ERAS.EARLY_MODERN]: { start: 1650, end: 1800 },
  [ERAS.INDUSTRIAL]: { start: 1800, end: 1914 },
  [ERAS.MODERN]: { start: 1914, end: 1990 },
  [ERAS.CONTEMPORARY]: { start: 1990, end: 2100 },
};

export const PERIODS = {
  STONE_AGE: 'stone_age',
  BRONZE_AGE: 'bronze_age',
  IRON_AGE: 'iron_age',
  CLASSICAL: 'classical',
  MIGRATION: 'migration',
  FEUDAL: 'feudal',
  CRUSADES: 'crusades',
  GUNPOWDER: 'gunpowder',
  COLONIAL: 'colonial',
  NAPOLEONIC: 'napoleonic',
  CIVIL_WAR: 'civil_war',
  WORLD_WAR_I: 'world_war_i',
  WORLD_WAR_II: 'world_war_ii',
  COLD_WAR: 'cold_war',
  INFORMATION_AGE: 'information_age',
} as const;

export type Period = typeof PERIODS[keyof typeof PERIODS];

export const PERIOD_LABELS: Record<Period, string> = {
  [PERIODS.STONE_AGE]: 'Stone Age',
  [PERIODS.BRONZE_AGE]: 'Bronze Age',
  [PERIODS.IRON_AGE]: 'Iron Age',
  [PERIODS.CLASSICAL]: 'Classical Antiquity',
  [PERIODS.MIGRATION]: 'Migration Period',
  [PERIODS.FEUDAL]: 'Feudal Era',
  [PERIODS.CRUSADES]: 'Crusades',
  [PERIODS.GUNPOWDER]: 'Gunpowder Age',
  [PERIODS.COLONIAL]: 'Colonial Era',
  [PERIODS.NAPOLEONIC]: 'Napoleonic Wars',
  [PERIODS.CIVIL_WAR]: 'Civil War Era',
  [PERIODS.WORLD_WAR_I]: 'World War I',
  [PERIODS.WORLD_WAR_II]: 'World War II',
  [PERIODS.COLD_WAR]: 'Cold War',
  [PERIODS.INFORMATION_AGE]: 'Information Age',
};

export interface TemporalFacet {
  eraStart: Era;
  eraEnd: Era | null;        // null = still in use
  originYear: number | null; // Approximate year of first use
  endYear: number | null;    // null = still in use
  periods: Period[];
}

// =============================================================================
// GEOGRAPHIC FACET
// =============================================================================

export const REGIONS = {
  EUROPE_WESTERN: 'europe_western',
  EUROPE_EASTERN: 'europe_eastern',
  EUROPE_NORTHERN: 'europe_northern',
  EUROPE_SOUTHERN: 'europe_southern',
  BRITISH_ISLES: 'british_isles',
  ASIA_EAST: 'asia_east',
  ASIA_SOUTHEAST: 'asia_southeast',
  ASIA_SOUTH: 'asia_south',
  ASIA_CENTRAL: 'asia_central',
  MIDDLE_EAST: 'middle_east',
  NORTH_AFRICA: 'north_africa',
  SUB_SAHARAN_AFRICA: 'sub_saharan_africa',
  NORTH_AMERICA: 'north_america',
  CENTRAL_AMERICA: 'central_america',
  SOUTH_AMERICA: 'south_america',
  OCEANIA: 'oceania',
  GLOBAL: 'global',
} as const;

export type Region = typeof REGIONS[keyof typeof REGIONS];

export const REGION_LABELS: Record<Region, string> = {
  [REGIONS.EUROPE_WESTERN]: 'Western Europe',
  [REGIONS.EUROPE_EASTERN]: 'Eastern Europe',
  [REGIONS.EUROPE_NORTHERN]: 'Northern Europe',
  [REGIONS.EUROPE_SOUTHERN]: 'Southern Europe',
  [REGIONS.BRITISH_ISLES]: 'British Isles',
  [REGIONS.ASIA_EAST]: 'East Asia',
  [REGIONS.ASIA_SOUTHEAST]: 'Southeast Asia',
  [REGIONS.ASIA_SOUTH]: 'South Asia',
  [REGIONS.ASIA_CENTRAL]: 'Central Asia',
  [REGIONS.MIDDLE_EAST]: 'Middle East',
  [REGIONS.NORTH_AFRICA]: 'North Africa',
  [REGIONS.SUB_SAHARAN_AFRICA]: 'Sub-Saharan Africa',
  [REGIONS.NORTH_AMERICA]: 'North America',
  [REGIONS.CENTRAL_AMERICA]: 'Central America',
  [REGIONS.SOUTH_AMERICA]: 'South America',
  [REGIONS.OCEANIA]: 'Oceania',
  [REGIONS.GLOBAL]: 'Global',
};

export const CULTURES = {
  // European
  ROMAN: 'roman',
  GREEK: 'greek',
  VIKING: 'viking',
  CELTIC: 'celtic',
  GERMANIC: 'germanic',
  FRANKISH: 'frankish',
  SPANISH: 'spanish',
  ITALIAN: 'italian',
  SWISS: 'swiss',
  SCOTTISH: 'scottish',
  ENGLISH: 'english',
  FRENCH: 'french',
  POLISH: 'polish',
  RUSSIAN: 'russian',
  // Asian
  JAPANESE: 'japanese',
  CHINESE: 'chinese',
  KOREAN: 'korean',
  MONGOLIAN: 'mongolian',
  INDIAN: 'indian',
  PERSIAN: 'persian',
  OTTOMAN: 'ottoman',
  ARAB: 'arab',
  VIETNAMESE: 'vietnamese',
  THAI: 'thai',
  FILIPINO: 'filipino',
  INDONESIAN: 'indonesian',
  // African
  EGYPTIAN: 'egyptian',
  ZULU: 'zulu',
  MAASAI: 'maasai',
  BERBER: 'berber',
  // American
  NATIVE_AMERICAN: 'native_american',
  AZTEC: 'aztec',
  MAYAN: 'mayan',
  INCAN: 'incan',
  // Oceanian
  MAORI: 'maori',
  POLYNESIAN: 'polynesian',
  ABORIGINAL: 'aboriginal',
  // Generic
  MILITARY_STANDARD: 'military_standard',
  UNKNOWN: 'unknown',
} as const;

export type Culture = typeof CULTURES[keyof typeof CULTURES];

export const CULTURE_LABELS: Record<Culture, string> = {
  [CULTURES.ROMAN]: 'Roman',
  [CULTURES.GREEK]: 'Greek',
  [CULTURES.VIKING]: 'Viking',
  [CULTURES.CELTIC]: 'Celtic',
  [CULTURES.GERMANIC]: 'Germanic',
  [CULTURES.FRANKISH]: 'Frankish',
  [CULTURES.SPANISH]: 'Spanish',
  [CULTURES.ITALIAN]: 'Italian',
  [CULTURES.SWISS]: 'Swiss',
  [CULTURES.SCOTTISH]: 'Scottish',
  [CULTURES.ENGLISH]: 'English',
  [CULTURES.FRENCH]: 'French',
  [CULTURES.POLISH]: 'Polish',
  [CULTURES.RUSSIAN]: 'Russian',
  [CULTURES.JAPANESE]: 'Japanese',
  [CULTURES.CHINESE]: 'Chinese',
  [CULTURES.KOREAN]: 'Korean',
  [CULTURES.MONGOLIAN]: 'Mongolian',
  [CULTURES.INDIAN]: 'Indian',
  [CULTURES.PERSIAN]: 'Persian',
  [CULTURES.OTTOMAN]: 'Ottoman',
  [CULTURES.ARAB]: 'Arab',
  [CULTURES.VIETNAMESE]: 'Vietnamese',
  [CULTURES.THAI]: 'Thai',
  [CULTURES.FILIPINO]: 'Filipino',
  [CULTURES.INDONESIAN]: 'Indonesian',
  [CULTURES.EGYPTIAN]: 'Egyptian',
  [CULTURES.ZULU]: 'Zulu',
  [CULTURES.MAASAI]: 'Maasai',
  [CULTURES.BERBER]: 'Berber',
  [CULTURES.NATIVE_AMERICAN]: 'Native American',
  [CULTURES.AZTEC]: 'Aztec',
  [CULTURES.MAYAN]: 'Mayan',
  [CULTURES.INCAN]: 'Incan',
  [CULTURES.MAORI]: 'Maori',
  [CULTURES.POLYNESIAN]: 'Polynesian',
  [CULTURES.ABORIGINAL]: 'Aboriginal',
  [CULTURES.MILITARY_STANDARD]: 'Military Standard',
  [CULTURES.UNKNOWN]: 'Unknown',
};

export interface GeographicFacet {
  originRegion: Region;
  originCulture: Culture;
  spreadRegions: Region[];
  adoptingCultures: Culture[];
}

// =============================================================================
// FUNCTIONAL FACET
// =============================================================================

export const PRIMARY_USES = {
  WAR: 'war',
  HUNTING: 'hunting',
  SELF_DEFENSE: 'self_defense',
  DUELING: 'dueling',
  CEREMONY: 'ceremony',
  SPORT: 'sport',
  EXECUTION: 'execution',
  UTILITY: 'utility',
} as const;

export type PrimaryUse = typeof PRIMARY_USES[keyof typeof PRIMARY_USES];

export const PRIMARY_USE_LABELS: Record<PrimaryUse, string> = {
  [PRIMARY_USES.WAR]: 'Warfare',
  [PRIMARY_USES.HUNTING]: 'Hunting',
  [PRIMARY_USES.SELF_DEFENSE]: 'Self Defense',
  [PRIMARY_USES.DUELING]: 'Dueling',
  [PRIMARY_USES.CEREMONY]: 'Ceremonial',
  [PRIMARY_USES.SPORT]: 'Sport/Competition',
  [PRIMARY_USES.EXECUTION]: 'Execution',
  [PRIMARY_USES.UTILITY]: 'Utility',
};

export const COMBAT_ROLES = {
  INFANTRY: 'infantry',
  CAVALRY: 'cavalry',
  NAVAL: 'naval',
  SIEGE: 'siege',
  ANTI_CAVALRY: 'anti_cavalry',
  ANTI_ARMOR: 'anti_armor',
  SKIRMISH: 'skirmish',
  FORMATION: 'formation',
  GUERRILLA: 'guerrilla',
} as const;

export type CombatRole = typeof COMBAT_ROLES[keyof typeof COMBAT_ROLES];

export const COMBAT_ROLE_LABELS: Record<CombatRole, string> = {
  [COMBAT_ROLES.INFANTRY]: 'Infantry',
  [COMBAT_ROLES.CAVALRY]: 'Cavalry',
  [COMBAT_ROLES.NAVAL]: 'Naval',
  [COMBAT_ROLES.SIEGE]: 'Siege',
  [COMBAT_ROLES.ANTI_CAVALRY]: 'Anti-Cavalry',
  [COMBAT_ROLES.ANTI_ARMOR]: 'Anti-Armor',
  [COMBAT_ROLES.SKIRMISH]: 'Skirmish',
  [COMBAT_ROLES.FORMATION]: 'Formation',
  [COMBAT_ROLES.GUERRILLA]: 'Guerrilla',
};

export const USER_TYPES = {
  MILITARY: 'military',
  MILITIA: 'militia',
  NOBILITY: 'nobility',
  PEASANT: 'peasant',
  CIVILIAN: 'civilian',
  SPECIALIST: 'specialist',
  ASSASSIN: 'assassin',
} as const;

export type UserType = typeof USER_TYPES[keyof typeof USER_TYPES];

export const USER_TYPE_LABELS: Record<UserType, string> = {
  [USER_TYPES.MILITARY]: 'Professional Military',
  [USER_TYPES.MILITIA]: 'Militia',
  [USER_TYPES.NOBILITY]: 'Nobility',
  [USER_TYPES.PEASANT]: 'Peasant',
  [USER_TYPES.CIVILIAN]: 'Civilian',
  [USER_TYPES.SPECIALIST]: 'Specialist',
  [USER_TYPES.ASSASSIN]: 'Assassin',
};

export interface FunctionalFacet {
  primaryUses: PrimaryUse[];
  combatRoles: CombatRole[];
  userTypes: UserType[];
  isLethal: boolean;
}

// =============================================================================
// PHYSICAL FACET
// =============================================================================

export const MATERIALS = {
  // Metals
  BRONZE: 'bronze',
  IRON: 'iron',
  STEEL: 'steel',
  DAMASCUS_STEEL: 'damascus_steel',
  TAMAHAGANE: 'tamahagane',
  STAINLESS_STEEL: 'stainless_steel',
  TITANIUM: 'titanium',
  ALUMINUM: 'aluminum',
  // Organic
  WOOD: 'wood',
  BAMBOO: 'bamboo',
  BONE: 'bone',
  HORN: 'horn',
  IVORY: 'ivory',
  LEATHER: 'leather',
  SINEW: 'sinew',
  // Stone
  FLINT: 'flint',
  OBSIDIAN: 'obsidian',
  STONE: 'stone',
  // Composite/Modern
  COMPOSITE: 'composite',
  FIBERGLASS: 'fiberglass',
  CARBON_FIBER: 'carbon_fiber',
  POLYMER: 'polymer',
} as const;

export type Material = typeof MATERIALS[keyof typeof MATERIALS];

export const MATERIAL_LABELS: Record<Material, string> = {
  [MATERIALS.BRONZE]: 'Bronze',
  [MATERIALS.IRON]: 'Iron',
  [MATERIALS.STEEL]: 'Steel',
  [MATERIALS.DAMASCUS_STEEL]: 'Damascus Steel',
  [MATERIALS.TAMAHAGANE]: 'Tamahagane',
  [MATERIALS.STAINLESS_STEEL]: 'Stainless Steel',
  [MATERIALS.TITANIUM]: 'Titanium',
  [MATERIALS.ALUMINUM]: 'Aluminum',
  [MATERIALS.WOOD]: 'Wood',
  [MATERIALS.BAMBOO]: 'Bamboo',
  [MATERIALS.BONE]: 'Bone',
  [MATERIALS.HORN]: 'Horn',
  [MATERIALS.IVORY]: 'Ivory',
  [MATERIALS.LEATHER]: 'Leather',
  [MATERIALS.SINEW]: 'Sinew',
  [MATERIALS.FLINT]: 'Flint',
  [MATERIALS.OBSIDIAN]: 'Obsidian',
  [MATERIALS.STONE]: 'Stone',
  [MATERIALS.COMPOSITE]: 'Composite',
  [MATERIALS.FIBERGLASS]: 'Fiberglass',
  [MATERIALS.CARBON_FIBER]: 'Carbon Fiber',
  [MATERIALS.POLYMER]: 'Polymer',
};

export const HANDEDNESS = {
  ONE_HANDED: 'one_handed',
  TWO_HANDED: 'two_handed',
  HAND_AND_HALF: 'hand_and_half',
  DUAL_WIELD: 'dual_wield',
  NOT_APPLICABLE: 'not_applicable',
} as const;

export type Handedness = typeof HANDEDNESS[keyof typeof HANDEDNESS];

export const HANDEDNESS_LABELS: Record<Handedness, string> = {
  [HANDEDNESS.ONE_HANDED]: 'One-Handed',
  [HANDEDNESS.TWO_HANDED]: 'Two-Handed',
  [HANDEDNESS.HAND_AND_HALF]: 'Hand-and-a-Half',
  [HANDEDNESS.DUAL_WIELD]: 'Dual Wield',
  [HANDEDNESS.NOT_APPLICABLE]: 'N/A',
};

export const PORTABILITY = {
  CONCEALED: 'concealed',
  SIDEARM: 'sidearm',
  CARRIED: 'carried',
  MOUNTED: 'mounted',
  CREW_SERVED: 'crew_served',
  EMPLACED: 'emplaced',
} as const;

export type Portability = typeof PORTABILITY[keyof typeof PORTABILITY];

export const PORTABILITY_LABELS: Record<Portability, string> = {
  [PORTABILITY.CONCEALED]: 'Concealed',
  [PORTABILITY.SIDEARM]: 'Sidearm',
  [PORTABILITY.CARRIED]: 'Carried',
  [PORTABILITY.MOUNTED]: 'Mounted',
  [PORTABILITY.CREW_SERVED]: 'Crew-Served',
  [PORTABILITY.EMPLACED]: 'Emplaced',
};

export interface WeightRange {
  min: number;  // grams
  max: number;  // grams
  typical: number;
}

export interface LengthRange {
  min: number;  // millimeters
  max: number;  // millimeters
  typical: number;
}

export interface PhysicalFacet {
  materials: Material[];
  weight: WeightRange | null;
  length: LengthRange | null;
  handedness: Handedness;
  portability: Portability;
}

// =============================================================================
// COMBINED FACETS
// =============================================================================

export interface WeaponFacets {
  temporal: TemporalFacet;
  geographic: GeographicFacet;
  functional: FunctionalFacet;
  physical: PhysicalFacet;
}
