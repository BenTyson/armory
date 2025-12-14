/**
 * Armory Core Weapon Types
 *
 * The main WeaponEntry interface that combines taxonomy, facets, and metrics.
 */

import type { TaxonomyPath, Domain, Category, Family } from './taxonomy';
import type { WeaponFacets, Era, Region, Culture, Period } from './facets';
import type { WeaponMetrics } from './metrics';

// =============================================================================
// MEDIA
// =============================================================================

export const MEDIA_TYPES = {
  PHOTO: 'photo',
  DIAGRAM: 'diagram',
  ILLUSTRATION: 'illustration',
  VIDEO: 'video',
} as const;

export type MediaType = typeof MEDIA_TYPES[keyof typeof MEDIA_TYPES];

export interface WeaponMedia {
  id: string;
  weaponId: string;
  type: MediaType;
  url: string;
  thumbnailUrl: string | null;
  blurDataUrl: string | null; // For Next.js image placeholder
  altText: string;
  caption: string | null;
  source: string | null;      // Attribution/source
  sortOrder: number;
  width: number | null;
  height: number | null;
}

// =============================================================================
// RELATIONSHIPS
// =============================================================================

export const RELATIONSHIP_TYPES = {
  VARIANT: 'variant',           // Different version of same weapon
  EVOLUTION: 'evolution',       // This weapon evolved from another
  INFLUENCED_BY: 'influenced_by', // Design influenced by
  COUNTER: 'counter',           // Designed to counter this weapon
  CONTEMPORARY: 'contemporary', // Used alongside in same era/region
  REPLACED_BY: 'replaced_by',   // Made obsolete by
} as const;

export type RelationshipType = typeof RELATIONSHIP_TYPES[keyof typeof RELATIONSHIP_TYPES];

export interface WeaponRelationship {
  id: string;
  sourceWeaponId: string;
  targetWeaponId: string;
  type: RelationshipType;
  description: string | null;
}

// =============================================================================
// NOTABLE EXAMPLES
// =============================================================================

export interface NotableExample {
  name: string;
  description: string;
  location: string | null;      // Museum, collection, etc.
  imageUrl: string | null;
  historicalOwner: string | null;
  dateCreated: string | null;
}

// =============================================================================
// HYBRID WEAPON CLASSIFICATION
// =============================================================================

export const HYBRID_TYPES = {
  COMBINATION: 'combination',       // Two weapons joined (bayonet rifle)
  TRANSFORMATION: 'transformation', // Converts between modes (sword cane)
  INTEGRATED: 'integrated',         // Designed as unified hybrid (halberd)
  ACCESSORY: 'accessory',          // Attachment-based (pistol sword)
} as const;

export type HybridType = typeof HYBRID_TYPES[keyof typeof HYBRID_TYPES];

export interface HybridClassification {
  isHybrid: true;
  hybridType: HybridType;
  primaryTaxonomy: TaxonomyPath;
  secondaryTaxonomies: TaxonomyPath[];
}

export interface NonHybridClassification {
  isHybrid: false;
}

export type WeaponClassification = HybridClassification | NonHybridClassification;

// =============================================================================
// IMPROVISED WEAPON DATA
// =============================================================================

export interface ImprovisedWeaponData {
  isImprovised: boolean;
  baseObject: string | null;      // Original non-weapon item
  originalPurpose: string | null; // What it was designed for
  militarizationEra: Era | null;  // When formalized as weapon
}

// =============================================================================
// THROWING CAPABILITY
// =============================================================================

export interface ThrowingCapability {
  designedForThrowing: boolean;
  canBeThrown: boolean;
  effectivenessWhenThrown: number; // 1-10
  recoverable: boolean;
}

// =============================================================================
// WEAPON SCALE
// =============================================================================

export const WEAPON_SCALES = {
  PERSONAL_CONCEALABLE: 'personal_concealable',
  PERSONAL_PORTABLE: 'personal_portable',
  CREW_SERVED: 'crew_served',
  VEHICLE_MOUNTED: 'vehicle_mounted',
  EMPLACEMENT: 'emplacement',
  FORTIFICATION: 'fortification',
} as const;

export type WeaponScale = typeof WEAPON_SCALES[keyof typeof WEAPON_SCALES];

export const WEAPON_SCALE_LABELS: Record<WeaponScale, string> = {
  [WEAPON_SCALES.PERSONAL_CONCEALABLE]: 'Personal (Concealable)',
  [WEAPON_SCALES.PERSONAL_PORTABLE]: 'Personal (Portable)',
  [WEAPON_SCALES.CREW_SERVED]: 'Crew-Served',
  [WEAPON_SCALES.VEHICLE_MOUNTED]: 'Vehicle Mounted',
  [WEAPON_SCALES.EMPLACEMENT]: 'Emplacement',
  [WEAPON_SCALES.FORTIFICATION]: 'Fortification',
};

// =============================================================================
// VERIFICATION STATUS
// =============================================================================

export const VERIFICATION_STATUSES = {
  UNVERIFIED: 'unverified',
  PENDING_REVIEW: 'pending_review',
  VERIFIED: 'verified',
  EXPERT_VERIFIED: 'expert_verified',
} as const;

export type VerificationStatus = typeof VERIFICATION_STATUSES[keyof typeof VERIFICATION_STATUSES];

// =============================================================================
// SOURCE CITATION
// =============================================================================

export interface Source {
  title: string;
  author: string | null;
  url: string | null;
  publicationDate: string | null;
  accessedDate: string;
  type: 'book' | 'article' | 'website' | 'museum' | 'academic' | 'other';
}

// =============================================================================
// MAIN WEAPON ENTRY
// =============================================================================

export interface WeaponEntry {
  // Identity
  id: string;
  slug: string;                    // URL-friendly identifier
  name: string;                    // Primary English name
  alternateNames: {
    name: string;
    language: string;
    isOriginal: boolean;
  }[];

  // Taxonomy (hierarchical position)
  taxonomy: TaxonomyPath;
  taxonomyPath: string;            // Dot-notation: "melee.bladed.swords.longsword"

  // Facets (cross-cutting filters)
  facets: WeaponFacets;

  // Metrics (comparison scores)
  metrics: WeaponMetrics;

  // Classification extras
  classification: WeaponClassification;
  improvised: ImprovisedWeaponData | null;
  throwing: ThrowingCapability | null;
  scale: WeaponScale;

  // Relationships
  relationships: WeaponRelationship[];

  // Content
  description: string;             // Short description (1-2 paragraphs)
  history: string;                 // Historical background
  combatUse: string;               // How it was used in combat
  construction: string | null;     // How it was made
  notableExamples: NotableExample[];

  // Media
  primaryImage: WeaponMedia | null;
  media: WeaponMedia[];

  // Metadata
  createdAt: Date;
  updatedAt: Date;
  sources: Source[];
  verificationStatus: VerificationStatus;
  contributorNotes: string | null;
}

// =============================================================================
// WEAPON SUMMARY (for listings)
// =============================================================================

export interface WeaponSummary {
  id: string;
  slug: string;
  name: string;
  domain: Domain;
  category: Category;
  family: Family;
  primaryImageUrl: string | null;
  primaryImageBlur: string | null;
  originEra: Era;
  originRegion: Region;
  originCulture: Culture;
  overallScore: number;           // Calculated from metrics
}

// =============================================================================
// COMPARISON RESULT
// =============================================================================

export interface ComparisonResult {
  weapon1: WeaponEntry;
  weapon2: WeaponEntry;
  comparableStats: {
    statName: string;
    weapon1Value: number | string;
    weapon2Value: number | string;
    winner: 'weapon1' | 'weapon2' | 'tie' | 'incomparable';
  }[];
  overallWinner: 'weapon1' | 'weapon2' | 'tie';
  notes: string[];
}

// =============================================================================
// FILTER OPTIONS (for UI)
// =============================================================================

export interface WeaponFilters {
  domains?: Domain[];
  categories?: Category[];
  families?: Family[];
  eras?: Era[];
  regions?: Region[];
  cultures?: Culture[];
  periods?: Period[];
  yearRange?: { min: number; max: number };
  search?: string;
  sortBy?: 'name' | 'year' | 'score' | 'relevance';
  sortOrder?: 'asc' | 'desc';
}

// =============================================================================
// TYPE GUARDS
// =============================================================================

export function isHybridWeapon(
  classification: WeaponClassification
): classification is HybridClassification {
  return classification.isHybrid === true;
}

export function hasThrowingCapability(
  weapon: WeaponEntry
): weapon is WeaponEntry & { throwing: ThrowingCapability } {
  return weapon.throwing !== null;
}

export function isImprovisedWeapon(
  weapon: WeaponEntry
): weapon is WeaponEntry & { improvised: ImprovisedWeaponData } {
  return weapon.improvised !== null && weapon.improvised.isImprovised;
}
