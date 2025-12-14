/**
 * Database Queries
 *
 * Common queries for weapons data.
 * Uses mock data when database is not connected.
 */

import type { WeaponSummary } from '@/types/weapon';
import type { Domain, Category } from '@/types/taxonomy';
import type { Era, Region, Culture } from '@/types/facets';

// Wikimedia Commons image URLs (CC licensed) - verified working URLs from Wikipedia API
// These use the stable upload.wikimedia.org CDN
const WEAPON_IMAGES: Record<string, string> = {
  katana: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Katana_-_Motoshige.JPG/800px-Katana_-_Motoshige.JPG',
  longsword: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Hand-and-a-Half_Sword_MET_DP146428.jpg/800px-Hand-and-a-Half_Sword_MET_DP146428.jpg',
  gladius: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Uncrossed_gladius.jpg/800px-Uncrossed_gladius.jpg',
  rapier: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Rapiere-Morges-kitsch.jpg/800px-Rapiere-Morges-kitsch.jpg',
  'viking-sword': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Viking_swords_closeup.jpg/800px-Viking_swords_closeup.jpg',
  kukri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Polished_kukri_noBG.jpg/800px-Polished_kukri_noBG.jpg',
  halberd: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Archive-ugent-be-79D46426-CC9D-11E3-B56B-4FBAD43445F2_DS-263_%28cropped%29.jpg/800px-Archive-ugent-be-79D46426-CC9D-11E3-B56B-4FBAD43445F2_DS-263_%28cropped%29.jpg',
  yari: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/%E6%A7%8D%E3%81%A8%E7%AC%B9%E7%A9%82%E6%A7%8D%E3%81%A8%E5%8D%81%E6%96%87%E5%AD%97%E6%A7%8D%2C_Yari%2C_sasaho_yari_and_jumoji_yari_1.jpg/800px-%E6%A7%8D%E3%81%A8%E7%AC%B9%E7%A9%82%E6%A7%8D%E3%81%A8%E5%8D%81%E6%96%87%E5%AD%97%E6%A7%8D%2C_Yari%2C_sasaho_yari_and_jumoji_yari_1.jpg',
  'war-hammer': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Lucerne_Hammer_MET_14.25.222_002dec2014.jpg/800px-Lucerne_Hammer_MET_14.25.222_002dec2014.jpg',
  'english-longbow': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Battle_of_crecy_froissart.jpg/800px-Battle_of_crecy_froissart.jpg',
  'mongolian-composite-bow': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/KhubilaiOnTheHunt_Cropped.jpg/800px-KhubilaiOnTheHunt_Cropped.jpg',
  yumi: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Yumi00.jpg/800px-Yumi00.jpg',
  crossbow: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Une_arbal%C3%A8te_classique.jpg/800px-Une_arbal%C3%A8te_classique.jpg',
  'flintlock-musket': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Musee-historique-lausanne-img_0086.jpg/800px-Musee-historique-lausanne-img_0086.jpg',
  'colt-single-action-army': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/1956prime2.jpg/800px-1956prime2.jpg',
  'roman-scutum': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Ag-obj-5959-001-pub-large_%28cropped%29.jpg/800px-Ag-obj-5959-001-pub-large_%28cropped%29.jpg',
  'viking-round-shield': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Vikings_841_at_Dublin.jpg/800px-Vikings_841_at_Dublin.jpg',
  trebuchet: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Trebuchet_Castelnaud.jpg/800px-Trebuchet_Castelnaud.jpg',
};

// Mock data for development (used when DATABASE_URL is not set)
const MOCK_WEAPONS: WeaponSummary[] = [
  {
    id: '1',
    slug: 'katana',
    name: 'Katana',
    domain: 'melee' as Domain,
    category: 'bladed' as Category,
    family: 'swords',
    primaryImageUrl: WEAPON_IMAGES.katana,
    primaryImageBlur: null,
    originEra: 'late_medieval' as Era,
    originRegion: 'asia_east' as Region,
    originCulture: 'japanese' as Culture,
    overallScore: 9,
  },
  {
    id: '2',
    slug: 'longsword',
    name: 'Longsword',
    domain: 'melee' as Domain,
    category: 'bladed' as Category,
    family: 'swords',
    primaryImageUrl: WEAPON_IMAGES.longsword,
    primaryImageBlur: null,
    originEra: 'late_medieval' as Era,
    originRegion: 'europe_western' as Region,
    originCulture: 'germanic' as Culture,
    overallScore: 8,
  },
  {
    id: '3',
    slug: 'gladius',
    name: 'Gladius',
    domain: 'melee' as Domain,
    category: 'bladed' as Category,
    family: 'swords',
    primaryImageUrl: WEAPON_IMAGES.gladius,
    primaryImageBlur: null,
    originEra: 'ancient' as Era,
    originRegion: 'europe_southern' as Region,
    originCulture: 'roman' as Culture,
    overallScore: 9,
  },
  {
    id: '4',
    slug: 'rapier',
    name: 'Rapier',
    domain: 'melee' as Domain,
    category: 'bladed' as Category,
    family: 'swords',
    primaryImageUrl: WEAPON_IMAGES.rapier,
    primaryImageBlur: null,
    originEra: 'renaissance' as Era,
    originRegion: 'europe_western' as Region,
    originCulture: 'spanish' as Culture,
    overallScore: 7,
  },
  {
    id: '5',
    slug: 'viking-sword',
    name: 'Viking Sword',
    domain: 'melee' as Domain,
    category: 'bladed' as Category,
    family: 'swords',
    primaryImageUrl: WEAPON_IMAGES['viking-sword'],
    primaryImageBlur: null,
    originEra: 'early_medieval' as Era,
    originRegion: 'europe_northern' as Region,
    originCulture: 'viking' as Culture,
    overallScore: 8,
  },
  {
    id: '6',
    slug: 'kukri',
    name: 'Kukri',
    domain: 'melee' as Domain,
    category: 'bladed' as Category,
    family: 'knives',
    primaryImageUrl: WEAPON_IMAGES.kukri,
    primaryImageBlur: null,
    originEra: 'early_modern' as Era,
    originRegion: 'asia_south' as Region,
    originCulture: 'indian' as Culture,
    overallScore: 7,
  },
  {
    id: '7',
    slug: 'halberd',
    name: 'Halberd',
    domain: 'melee' as Domain,
    category: 'polearms' as Category,
    family: 'hafted',
    primaryImageUrl: WEAPON_IMAGES.halberd,
    primaryImageBlur: null,
    originEra: 'late_medieval' as Era,
    originRegion: 'europe_western' as Region,
    originCulture: 'swiss' as Culture,
    overallScore: 8,
  },
  {
    id: '8',
    slug: 'yari',
    name: 'Yari',
    domain: 'melee' as Domain,
    category: 'polearms' as Category,
    family: 'spears',
    primaryImageUrl: WEAPON_IMAGES.yari,
    primaryImageBlur: null,
    originEra: 'late_medieval' as Era,
    originRegion: 'asia_east' as Region,
    originCulture: 'japanese' as Culture,
    overallScore: 7,
  },
  {
    id: '9',
    slug: 'war-hammer',
    name: 'War Hammer',
    domain: 'melee' as Domain,
    category: 'impact' as Category,
    family: 'hammers',
    primaryImageUrl: WEAPON_IMAGES['war-hammer'],
    primaryImageBlur: null,
    originEra: 'late_medieval' as Era,
    originRegion: 'europe_western' as Region,
    originCulture: 'germanic' as Culture,
    overallScore: 7,
  },
  {
    id: '10',
    slug: 'english-longbow',
    name: 'English Longbow',
    domain: 'ranged' as Domain,
    category: 'projectile' as Category,
    family: 'bows',
    primaryImageUrl: WEAPON_IMAGES['english-longbow'],
    primaryImageBlur: null,
    originEra: 'high_medieval' as Era,
    originRegion: 'british_isles' as Region,
    originCulture: 'english' as Culture,
    overallScore: 9,
  },
  {
    id: '11',
    slug: 'mongolian-composite-bow',
    name: 'Mongolian Composite Bow',
    domain: 'ranged' as Domain,
    category: 'projectile' as Category,
    family: 'bows',
    primaryImageUrl: WEAPON_IMAGES['mongolian-composite-bow'],
    primaryImageBlur: null,
    originEra: 'high_medieval' as Era,
    originRegion: 'asia_central' as Region,
    originCulture: 'mongolian' as Culture,
    overallScore: 10,
  },
  {
    id: '12',
    slug: 'yumi',
    name: 'Yumi',
    domain: 'ranged' as Domain,
    category: 'projectile' as Category,
    family: 'bows',
    primaryImageUrl: WEAPON_IMAGES.yumi,
    primaryImageBlur: null,
    originEra: 'high_medieval' as Era,
    originRegion: 'asia_east' as Region,
    originCulture: 'japanese' as Culture,
    overallScore: 8,
  },
  {
    id: '13',
    slug: 'crossbow',
    name: 'Crossbow',
    domain: 'ranged' as Domain,
    category: 'projectile' as Category,
    family: 'crossbows',
    primaryImageUrl: WEAPON_IMAGES.crossbow,
    primaryImageBlur: null,
    originEra: 'high_medieval' as Era,
    originRegion: 'europe_western' as Region,
    originCulture: 'germanic' as Culture,
    overallScore: 8,
  },
  {
    id: '14',
    slug: 'flintlock-musket',
    name: 'Flintlock Musket',
    domain: 'ranged' as Domain,
    category: 'firearms' as Category,
    family: 'long_guns',
    primaryImageUrl: WEAPON_IMAGES['flintlock-musket'],
    primaryImageBlur: null,
    originEra: 'early_modern' as Era,
    originRegion: 'europe_western' as Region,
    originCulture: 'english' as Culture,
    overallScore: 9,
  },
  {
    id: '15',
    slug: 'colt-single-action-army',
    name: 'Colt Single Action Army',
    domain: 'ranged' as Domain,
    category: 'firearms' as Category,
    family: 'handguns',
    primaryImageUrl: WEAPON_IMAGES['colt-single-action-army'],
    primaryImageBlur: null,
    originEra: 'industrial' as Era,
    originRegion: 'north_america' as Region,
    originCulture: 'military_standard' as Culture,
    overallScore: 8,
  },
  {
    id: '16',
    slug: 'roman-scutum',
    name: 'Roman Scutum',
    domain: 'auxiliary' as Domain,
    category: 'armor_defensive' as Category,
    family: 'shields',
    primaryImageUrl: WEAPON_IMAGES['roman-scutum'],
    primaryImageBlur: null,
    originEra: 'ancient' as Era,
    originRegion: 'europe_southern' as Region,
    originCulture: 'roman' as Culture,
    overallScore: 8,
  },
  {
    id: '17',
    slug: 'viking-round-shield',
    name: 'Viking Round Shield',
    domain: 'auxiliary' as Domain,
    category: 'armor_defensive' as Category,
    family: 'shields',
    primaryImageUrl: WEAPON_IMAGES['viking-round-shield'],
    primaryImageBlur: null,
    originEra: 'early_medieval' as Era,
    originRegion: 'europe_northern' as Region,
    originCulture: 'viking' as Culture,
    overallScore: 7,
  },
  {
    id: '18',
    slug: 'trebuchet',
    name: 'Trebuchet',
    domain: 'siege' as Domain,
    category: 'artillery' as Category,
    family: 'tension',
    primaryImageUrl: WEAPON_IMAGES.trebuchet,
    primaryImageBlur: null,
    originEra: 'high_medieval' as Era,
    originRegion: 'europe_western' as Region,
    originCulture: 'french' as Culture,
    overallScore: 8,
  },
];

// For now, use mock data. When database is connected, these will query the DB.
const useMockData = !process.env.DATABASE_URL;

export async function getWeapons(options?: {
  domain?: Domain;
  category?: Category;
  limit?: number;
  offset?: number;
}): Promise<WeaponSummary[]> {
  if (useMockData) {
    let result = [...MOCK_WEAPONS];

    if (options?.domain) {
      result = result.filter((w) => w.domain === options.domain);
    }
    if (options?.category) {
      result = result.filter((w) => w.category === options.category);
    }

    const start = options?.offset || 0;
    const end = options?.limit ? start + options.limit : undefined;

    return result.slice(start, end);
  }

  // TODO: Implement real database query
  return MOCK_WEAPONS;
}

export async function getWeaponBySlug(slug: string) {
  if (useMockData) {
    const summary = MOCK_WEAPONS.find((w) => w.slug === slug);
    if (!summary) return null;

    // Return enriched mock data
    return {
      ...summary,
      description: `The ${summary.name} is an iconic weapon from ${summary.originEra.replace('_', ' ')} era ${summary.originRegion.replace('_', ' ')}.`,
      history: `The ${summary.name} has a rich history spanning centuries of use in warfare and personal combat.`,
      combatUse: `Used primarily in ${summary.domain} combat, the ${summary.name} excels in its intended role.`,
      specifications: {
        weightTypical: 1000,
        lengthTypical: 800,
        handedness: 'two_handed',
      },
      metrics: {
        battlefieldImpact: 8,
        culturalImportance: 9,
        technologicalInnovation: 7,
        longevity: 8,
        influence: 8,
      },
    };
  }

  // TODO: Implement real database query
  return null;
}

export async function getWeaponsCount(options?: {
  domain?: Domain;
  category?: Category;
}): Promise<number> {
  if (useMockData) {
    let result = MOCK_WEAPONS;

    if (options?.domain) {
      result = result.filter((w) => w.domain === options.domain);
    }
    if (options?.category) {
      result = result.filter((w) => w.category === options.category);
    }

    return result.length;
  }

  // TODO: Implement real database query
  return MOCK_WEAPONS.length;
}

export async function getFeaturedWeapons(limit = 4): Promise<WeaponSummary[]> {
  if (useMockData) {
    return MOCK_WEAPONS.sort((a, b) => b.overallScore - a.overallScore).slice(0, limit);
  }

  // TODO: Implement real database query
  return MOCK_WEAPONS.slice(0, limit);
}
