/**
 * Armory Database Schema (Drizzle ORM)
 *
 * PostgreSQL schema for the weapons archive.
 */

import {
  pgTable,
  uuid,
  varchar,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  primaryKey,
  index,
  uniqueIndex,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// =============================================================================
// REFERENCE TABLES
// =============================================================================

export const eras = pgTable('eras', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: varchar('slug', { length: 50 }).notNull().unique(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  yearStart: integer('year_start').notNull(),
  yearEnd: integer('year_end').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const regions = pgTable('regions', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: varchar('slug', { length: 50 }).notNull().unique(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  // Geographic bounds for map display (optional)
  latitude: integer('latitude'),  // Center latitude * 1000000
  longitude: integer('longitude'), // Center longitude * 1000000
});

export const cultures = pgTable('cultures', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: varchar('slug', { length: 50 }).notNull().unique(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  regionId: uuid('region_id').references(() => regions.id),
});

export const periods = pgTable('periods', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: varchar('slug', { length: 50 }).notNull().unique(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  yearStart: integer('year_start'),
  yearEnd: integer('year_end'),
});

export const materials = pgTable('materials', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: varchar('slug', { length: 50 }).notNull().unique(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  category: varchar('category', { length: 50 }), // 'metal', 'organic', 'stone', 'composite'
});

// =============================================================================
// CORE WEAPON TABLE
// =============================================================================

export const weapons = pgTable('weapons', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),

  // Taxonomy
  domain: varchar('domain', { length: 50 }).notNull(),
  category: varchar('category', { length: 50 }).notNull(),
  family: varchar('family', { length: 50 }).notNull(),
  type: varchar('type', { length: 100 }).notNull(),
  variant: varchar('variant', { length: 100 }),
  taxonomyPath: varchar('taxonomy_path', { length: 500 }).notNull(),

  // Temporal
  originYearStart: integer('origin_year_start'),
  originYearEnd: integer('origin_year_end'),
  eraId: uuid('era_id').references(() => eras.id),

  // Geographic
  originRegionId: uuid('origin_region_id').references(() => regions.id),
  originCultureId: uuid('origin_culture_id').references(() => cultures.id),

  // Physical specifications (flexible JSONB)
  specifications: jsonb('specifications').$type<{
    weightMin?: number;
    weightMax?: number;
    weightTypical?: number;
    lengthMin?: number;
    lengthMax?: number;
    lengthTypical?: number;
    handedness?: string;
    portability?: string;
  }>(),

  // Classification extras
  isHybrid: boolean('is_hybrid').notNull().default(false),
  hybridData: jsonb('hybrid_data').$type<{
    hybridType?: string;
    secondaryTaxonomies?: string[];
  }>(),
  isImprovised: boolean('is_improvised').notNull().default(false),
  improvisedData: jsonb('improvised_data').$type<{
    baseObject?: string;
    originalPurpose?: string;
    militarizationEra?: string;
  }>(),
  throwingData: jsonb('throwing_data').$type<{
    designedForThrowing?: boolean;
    canBeThrown?: boolean;
    effectivenessWhenThrown?: number;
    recoverable?: boolean;
  }>(),
  scale: varchar('scale', { length: 50 }).notNull().default('personal_portable'),

  // Content
  description: text('description').notNull(),
  history: text('history'),
  combatUse: text('combat_use'),
  construction: text('construction'),

  // Metadata
  verificationStatus: varchar('verification_status', { length: 50 }).notNull().default('unverified'),
  contributorNotes: text('contributor_notes'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => [
  index('weapons_domain_idx').on(table.domain),
  index('weapons_category_idx').on(table.category),
  index('weapons_family_idx').on(table.family),
  index('weapons_era_idx').on(table.eraId),
  index('weapons_region_idx').on(table.originRegionId),
  index('weapons_culture_idx').on(table.originCultureId),
  index('weapons_taxonomy_path_idx').on(table.taxonomyPath),
]);

// =============================================================================
// WEAPON ALTERNATE NAMES
// =============================================================================

export const weaponNames = pgTable('weapon_names', {
  id: uuid('id').primaryKey().defaultRandom(),
  weaponId: uuid('weapon_id').notNull().references(() => weapons.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 255 }).notNull(),
  language: varchar('language', { length: 50 }),
  isOriginal: boolean('is_original').notNull().default(false),
}, (table) => [
  index('weapon_names_weapon_idx').on(table.weaponId),
]);

// =============================================================================
// WEAPON METRICS
// =============================================================================

export const weaponMetrics = pgTable('weapon_metrics', {
  id: uuid('id').primaryKey().defaultRandom(),
  weaponId: uuid('weapon_id').notNull().references(() => weapons.id, { onDelete: 'cascade' }).unique(),

  // Historical significance (1-10)
  battlefieldImpact: integer('battlefield_impact'),
  culturalImportance: integer('cultural_importance'),
  technologicalInnovation: integer('technological_innovation'),
  longevity: integer('longevity'),
  influence: integer('influence'),

  // Rarity
  historicalAbundance: varchar('historical_abundance', { length: 50 }),
  survivalRate: varchar('survival_rate', { length: 50 }),
  collectibility: integer('collectibility'),

  // Craftsmanship
  constructionComplexity: integer('construction_complexity'),
  materialQualityMin: integer('material_quality_min'),
  materialQualityMax: integer('material_quality_max'),
  artisanshipPotential: integer('artisanship_potential'),

  // Domain-specific metrics (JSONB for flexibility)
  domainMetrics: jsonb('domain_metrics').$type<{
    type: 'melee' | 'ranged' | 'firearm' | 'siege' | 'defensive' | 'none';
    data: Record<string, unknown>;
  }>(),

  // Calculated overall score
  overallScore: integer('overall_score'),
}, (table) => [
  index('weapon_metrics_score_idx').on(table.overallScore),
]);

// =============================================================================
// WEAPON MEDIA
// =============================================================================

export const weaponMedia = pgTable('weapon_media', {
  id: uuid('id').primaryKey().defaultRandom(),
  weaponId: uuid('weapon_id').notNull().references(() => weapons.id, { onDelete: 'cascade' }),
  type: varchar('type', { length: 50 }).notNull(), // 'photo', 'diagram', 'illustration', 'video'
  url: varchar('url', { length: 1000 }).notNull(),
  thumbnailUrl: varchar('thumbnail_url', { length: 1000 }),
  blurDataUrl: text('blur_data_url'),
  altText: varchar('alt_text', { length: 500 }).notNull(),
  caption: text('caption'),
  source: varchar('source', { length: 500 }),
  sortOrder: integer('sort_order').notNull().default(0),
  width: integer('width'),
  height: integer('height'),
  isPrimary: boolean('is_primary').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, (table) => [
  index('weapon_media_weapon_idx').on(table.weaponId),
  index('weapon_media_primary_idx').on(table.weaponId, table.isPrimary),
]);

// =============================================================================
// WEAPON RELATIONSHIPS
// =============================================================================

export const weaponRelationships = pgTable('weapon_relationships', {
  id: uuid('id').primaryKey().defaultRandom(),
  sourceWeaponId: uuid('source_weapon_id').notNull().references(() => weapons.id, { onDelete: 'cascade' }),
  targetWeaponId: uuid('target_weapon_id').notNull().references(() => weapons.id, { onDelete: 'cascade' }),
  type: varchar('type', { length: 50 }).notNull(), // 'variant', 'evolution', 'counter', etc.
  description: text('description'),
}, (table) => [
  index('weapon_rel_source_idx').on(table.sourceWeaponId),
  index('weapon_rel_target_idx').on(table.targetWeaponId),
  index('weapon_rel_type_idx').on(table.type),
]);

// =============================================================================
// NOTABLE EXAMPLES
// =============================================================================

export const notableExamples = pgTable('notable_examples', {
  id: uuid('id').primaryKey().defaultRandom(),
  weaponId: uuid('weapon_id').notNull().references(() => weapons.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  location: varchar('location', { length: 255 }),
  imageUrl: varchar('image_url', { length: 1000 }),
  historicalOwner: varchar('historical_owner', { length: 255 }),
  dateCreated: varchar('date_created', { length: 100 }),
}, (table) => [
  index('notable_examples_weapon_idx').on(table.weaponId),
]);

// =============================================================================
// SOURCES
// =============================================================================

export const sources = pgTable('sources', {
  id: uuid('id').primaryKey().defaultRandom(),
  weaponId: uuid('weapon_id').notNull().references(() => weapons.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 500 }).notNull(),
  author: varchar('author', { length: 255 }),
  url: varchar('url', { length: 1000 }),
  publicationDate: varchar('publication_date', { length: 50 }),
  accessedDate: varchar('accessed_date', { length: 50 }).notNull(),
  type: varchar('type', { length: 50 }).notNull(), // 'book', 'article', 'website', etc.
}, (table) => [
  index('sources_weapon_idx').on(table.weaponId),
]);

// =============================================================================
// MANY-TO-MANY JUNCTION TABLES
// =============================================================================

// Weapons <-> Cultures (many-to-many for adopting cultures)
export const weaponCultures = pgTable('weapon_cultures', {
  weaponId: uuid('weapon_id').notNull().references(() => weapons.id, { onDelete: 'cascade' }),
  cultureId: uuid('culture_id').notNull().references(() => cultures.id, { onDelete: 'cascade' }),
  isPrimary: boolean('is_primary').notNull().default(false),
}, (table) => [
  primaryKey({ columns: [table.weaponId, table.cultureId] }),
  index('weapon_cultures_weapon_idx').on(table.weaponId),
  index('weapon_cultures_culture_idx').on(table.cultureId),
]);

// Weapons <-> Regions (many-to-many for spread regions)
export const weaponRegions = pgTable('weapon_regions', {
  weaponId: uuid('weapon_id').notNull().references(() => weapons.id, { onDelete: 'cascade' }),
  regionId: uuid('region_id').notNull().references(() => regions.id, { onDelete: 'cascade' }),
  isPrimary: boolean('is_primary').notNull().default(false),
}, (table) => [
  primaryKey({ columns: [table.weaponId, table.regionId] }),
  index('weapon_regions_weapon_idx').on(table.weaponId),
  index('weapon_regions_region_idx').on(table.regionId),
]);

// Weapons <-> Periods
export const weaponPeriods = pgTable('weapon_periods', {
  weaponId: uuid('weapon_id').notNull().references(() => weapons.id, { onDelete: 'cascade' }),
  periodId: uuid('period_id').notNull().references(() => periods.id, { onDelete: 'cascade' }),
}, (table) => [
  primaryKey({ columns: [table.weaponId, table.periodId] }),
  index('weapon_periods_weapon_idx').on(table.weaponId),
  index('weapon_periods_period_idx').on(table.periodId),
]);

// Weapons <-> Materials
export const weaponMaterials = pgTable('weapon_materials', {
  weaponId: uuid('weapon_id').notNull().references(() => weapons.id, { onDelete: 'cascade' }),
  materialId: uuid('material_id').notNull().references(() => materials.id, { onDelete: 'cascade' }),
  isPrimary: boolean('is_primary').notNull().default(false),
}, (table) => [
  primaryKey({ columns: [table.weaponId, table.materialId] }),
  index('weapon_materials_weapon_idx').on(table.weaponId),
  index('weapon_materials_material_idx').on(table.materialId),
]);

// =============================================================================
// FUNCTIONAL FACETS (many-to-many style, stored as JSONB for simplicity)
// =============================================================================

export const weaponFunctionalData = pgTable('weapon_functional_data', {
  id: uuid('id').primaryKey().defaultRandom(),
  weaponId: uuid('weapon_id').notNull().references(() => weapons.id, { onDelete: 'cascade' }).unique(),
  primaryUses: jsonb('primary_uses').$type<string[]>().notNull().default([]),
  combatRoles: jsonb('combat_roles').$type<string[]>().notNull().default([]),
  userTypes: jsonb('user_types').$type<string[]>().notNull().default([]),
  isLethal: boolean('is_lethal').notNull().default(true),
});

// =============================================================================
// RELATIONS
// =============================================================================

export const weaponsRelations = relations(weapons, ({ one, many }) => ({
  era: one(eras, {
    fields: [weapons.eraId],
    references: [eras.id],
  }),
  originRegion: one(regions, {
    fields: [weapons.originRegionId],
    references: [regions.id],
  }),
  originCulture: one(cultures, {
    fields: [weapons.originCultureId],
    references: [cultures.id],
  }),
  metrics: one(weaponMetrics, {
    fields: [weapons.id],
    references: [weaponMetrics.weaponId],
  }),
  functionalData: one(weaponFunctionalData, {
    fields: [weapons.id],
    references: [weaponFunctionalData.weaponId],
  }),
  alternateNames: many(weaponNames),
  media: many(weaponMedia),
  notableExamples: many(notableExamples),
  sources: many(sources),
  cultures: many(weaponCultures),
  regions: many(weaponRegions),
  periods: many(weaponPeriods),
  materials: many(weaponMaterials),
  relationshipsAsSource: many(weaponRelationships, { relationName: 'sourceWeapon' }),
  relationshipsAsTarget: many(weaponRelationships, { relationName: 'targetWeapon' }),
}));

export const erasRelations = relations(eras, ({ many }) => ({
  weapons: many(weapons),
}));

export const regionsRelations = relations(regions, ({ many }) => ({
  weapons: many(weapons),
  cultures: many(cultures),
  weaponRegions: many(weaponRegions),
}));

export const culturesRelations = relations(cultures, ({ one, many }) => ({
  region: one(regions, {
    fields: [cultures.regionId],
    references: [regions.id],
  }),
  weapons: many(weapons),
  weaponCultures: many(weaponCultures),
}));

export const weaponNamesRelations = relations(weaponNames, ({ one }) => ({
  weapon: one(weapons, {
    fields: [weaponNames.weaponId],
    references: [weapons.id],
  }),
}));

export const weaponMetricsRelations = relations(weaponMetrics, ({ one }) => ({
  weapon: one(weapons, {
    fields: [weaponMetrics.weaponId],
    references: [weapons.id],
  }),
}));

export const weaponMediaRelations = relations(weaponMedia, ({ one }) => ({
  weapon: one(weapons, {
    fields: [weaponMedia.weaponId],
    references: [weapons.id],
  }),
}));

export const weaponRelationshipsRelations = relations(weaponRelationships, ({ one }) => ({
  sourceWeapon: one(weapons, {
    fields: [weaponRelationships.sourceWeaponId],
    references: [weapons.id],
    relationName: 'sourceWeapon',
  }),
  targetWeapon: one(weapons, {
    fields: [weaponRelationships.targetWeaponId],
    references: [weapons.id],
    relationName: 'targetWeapon',
  }),
}));

export const notableExamplesRelations = relations(notableExamples, ({ one }) => ({
  weapon: one(weapons, {
    fields: [notableExamples.weaponId],
    references: [weapons.id],
  }),
}));

export const sourcesRelations = relations(sources, ({ one }) => ({
  weapon: one(weapons, {
    fields: [sources.weaponId],
    references: [weapons.id],
  }),
}));

export const weaponCulturesRelations = relations(weaponCultures, ({ one }) => ({
  weapon: one(weapons, {
    fields: [weaponCultures.weaponId],
    references: [weapons.id],
  }),
  culture: one(cultures, {
    fields: [weaponCultures.cultureId],
    references: [cultures.id],
  }),
}));

export const weaponRegionsRelations = relations(weaponRegions, ({ one }) => ({
  weapon: one(weapons, {
    fields: [weaponRegions.weaponId],
    references: [weapons.id],
  }),
  region: one(regions, {
    fields: [weaponRegions.regionId],
    references: [regions.id],
  }),
}));

export const weaponPeriodsRelations = relations(weaponPeriods, ({ one }) => ({
  weapon: one(weapons, {
    fields: [weaponPeriods.weaponId],
    references: [weapons.id],
  }),
  period: one(periods, {
    fields: [weaponPeriods.periodId],
    references: [periods.id],
  }),
}));

export const weaponMaterialsRelations = relations(weaponMaterials, ({ one }) => ({
  weapon: one(weapons, {
    fields: [weaponMaterials.weaponId],
    references: [weapons.id],
  }),
  material: one(materials, {
    fields: [weaponMaterials.materialId],
    references: [materials.id],
  }),
}));

export const weaponFunctionalDataRelations = relations(weaponFunctionalData, ({ one }) => ({
  weapon: one(weapons, {
    fields: [weaponFunctionalData.weaponId],
    references: [weapons.id],
  }),
}));
