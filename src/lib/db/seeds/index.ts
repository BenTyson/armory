/**
 * Database Seed Runner
 *
 * Seeds the database with reference data and initial weapons.
 * Run with: pnpm db:seed
 */

import { db } from '../index';
import {
  eras,
  regions,
  cultures,
  periods,
  materials,
  weapons,
  weaponNames,
  weaponMetrics,
  weaponMaterials,
  weaponFunctionalData,
} from '../schema';
import { eq } from 'drizzle-orm';

import { erasSeed, regionsSeed, culturesSeed, periodsSeed, materialsSeed } from './reference-data';
import weaponsSeed from './weapons-data';

async function seedReferenceData() {
  console.log('Seeding reference data...');

  // Seed eras
  console.log('  - Seeding eras...');
  for (const era of erasSeed) {
    await db.insert(eras).values(era).onConflictDoNothing();
  }

  // Seed regions
  console.log('  - Seeding regions...');
  for (const region of regionsSeed) {
    await db.insert(regions).values(region).onConflictDoNothing();
  }

  // Seed cultures (need to link to regions)
  console.log('  - Seeding cultures...');
  for (const culture of culturesSeed) {
    const region = await db.query.regions.findFirst({
      where: eq(regions.slug, culture.regionSlug),
    });
    await db.insert(cultures).values({
      slug: culture.slug,
      name: culture.name,
      description: culture.description,
      regionId: region?.id,
    }).onConflictDoNothing();
  }

  // Seed periods
  console.log('  - Seeding periods...');
  for (const period of periodsSeed) {
    await db.insert(periods).values(period).onConflictDoNothing();
  }

  // Seed materials
  console.log('  - Seeding materials...');
  for (const material of materialsSeed) {
    await db.insert(materials).values(material).onConflictDoNothing();
  }

  console.log('Reference data seeded!');
}

async function seedWeapons() {
  console.log('Seeding weapons...');

  for (const weapon of weaponsSeed) {
    console.log(`  - Seeding ${weapon.name}...`);

    // Look up foreign keys
    const era = await db.query.eras.findFirst({
      where: eq(eras.slug, weapon.eraSlug),
    });
    const region = await db.query.regions.findFirst({
      where: eq(regions.slug, weapon.regionSlug),
    });
    const culture = await db.query.cultures.findFirst({
      where: eq(cultures.slug, weapon.cultureSlug),
    });

    // Build taxonomy path
    const taxonomyPath = [
      weapon.domain,
      weapon.category,
      weapon.family,
      weapon.type,
      weapon.variant,
    ].filter(Boolean).join('.');

    // Insert weapon
    const [insertedWeapon] = await db.insert(weapons).values({
      slug: weapon.slug,
      name: weapon.name,
      domain: weapon.domain,
      category: weapon.category,
      family: weapon.family,
      type: weapon.type,
      variant: weapon.variant,
      taxonomyPath,
      description: weapon.description,
      history: weapon.history,
      combatUse: weapon.combatUse,
      construction: weapon.construction,
      eraId: era?.id,
      originRegionId: region?.id,
      originCultureId: culture?.id,
      originYearStart: weapon.originYearStart,
      originYearEnd: weapon.originYearEnd,
      specifications: weapon.specifications,
      scale: weapon.specifications.portability || 'personal_portable',
    }).onConflictDoNothing().returning();

    if (!insertedWeapon) {
      console.log(`    (already exists, skipping)`);
      continue;
    }

    // Insert alternate names
    if (weapon.alternateNames) {
      for (const altName of weapon.alternateNames) {
        await db.insert(weaponNames).values({
          weaponId: insertedWeapon.id,
          name: altName.name,
          language: altName.language,
          isOriginal: altName.isOriginal,
        });
      }
    }

    // Insert metrics
    await db.insert(weaponMetrics).values({
      weaponId: insertedWeapon.id,
      battlefieldImpact: weapon.metrics.battlefieldImpact,
      culturalImportance: weapon.metrics.culturalImportance,
      technologicalInnovation: weapon.metrics.technologicalInnovation,
      longevity: weapon.metrics.longevity,
      influence: weapon.metrics.influence,
      historicalAbundance: weapon.metrics.historicalAbundance,
      survivalRate: weapon.metrics.survivalRate,
      collectibility: weapon.metrics.collectibility,
      constructionComplexity: weapon.metrics.constructionComplexity,
      // Calculate overall score
      overallScore: Math.round(
        (weapon.metrics.battlefieldImpact * 2 +
          weapon.metrics.culturalImportance +
          weapon.metrics.technologicalInnovation * 1.5 +
          weapon.metrics.longevity +
          weapon.metrics.influence * 1.5 +
          weapon.metrics.collectibility * 0.5) / 7.5
      ),
    });

    // Insert materials
    for (const materialSlug of weapon.materialSlugs) {
      const material = await db.query.materials.findFirst({
        where: eq(materials.slug, materialSlug),
      });
      if (material) {
        await db.insert(weaponMaterials).values({
          weaponId: insertedWeapon.id,
          materialId: material.id,
          isPrimary: weapon.materialSlugs.indexOf(materialSlug) === 0,
        }).onConflictDoNothing();
      }
    }

    // Insert functional data
    await db.insert(weaponFunctionalData).values({
      weaponId: insertedWeapon.id,
      primaryUses: weapon.functional.primaryUses,
      combatRoles: weapon.functional.combatRoles,
      userTypes: weapon.functional.userTypes,
      isLethal: weapon.functional.isLethal,
    });
  }

  console.log(`Seeded ${weaponsSeed.length} weapons!`);
}

async function main() {
  console.log('Starting database seed...\n');

  try {
    await seedReferenceData();
    console.log('');
    await seedWeapons();
    console.log('\nSeed completed successfully!');
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }

  process.exit(0);
}

main();
