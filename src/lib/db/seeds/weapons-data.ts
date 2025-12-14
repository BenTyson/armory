/**
 * Weapons Seed Data
 *
 * Initial collection of iconic weapons across all domains and eras.
 * Each entry follows the WeaponEntry structure from our type system.
 */

import type { Domain, Category, Family } from '@/types/taxonomy';

interface WeaponSeed {
  slug: string;
  name: string;
  alternateNames?: { name: string; language: string; isOriginal: boolean }[];
  domain: Domain;
  category: Category;
  family: Family;
  type: string;
  variant?: string;
  description: string;
  history: string;
  combatUse: string;
  construction?: string;
  // References (by slug)
  eraSlug: string;
  regionSlug: string;
  cultureSlug: string;
  materialSlugs: string[];
  // Temporal
  originYearStart?: number;
  originYearEnd?: number;
  // Physical
  specifications: {
    weightMin?: number;
    weightMax?: number;
    weightTypical?: number;
    lengthMin?: number;
    lengthMax?: number;
    lengthTypical?: number;
    handedness?: string;
    portability?: string;
  };
  // Metrics
  metrics: {
    battlefieldImpact: number;
    culturalImportance: number;
    technologicalInnovation: number;
    longevity: number;
    influence: number;
    historicalAbundance: string;
    survivalRate: string;
    collectibility: number;
    constructionComplexity: number;
  };
  // Functional
  functional: {
    primaryUses: string[];
    combatRoles: string[];
    userTypes: string[];
    isLethal: boolean;
  };
}

export const weaponsSeed: WeaponSeed[] = [
  // ============================================
  // MELEE - BLADED - SWORDS
  // ============================================
  {
    slug: 'katana',
    name: 'Katana',
    alternateNames: [
      { name: '刀', language: 'Japanese', isOriginal: true },
      { name: 'Nihontō', language: 'Japanese', isOriginal: false },
    ],
    domain: 'melee',
    category: 'bladed',
    family: 'swords',
    type: 'katana',
    description: 'The iconic curved, single-edged sword of feudal Japan. Known for its distinctive appearance, exceptional sharpness, and the spiritual significance attributed to it by the samurai class.',
    history: 'The katana emerged during the Muromachi period (1336-1573) as an evolution of earlier Japanese swords. It became the primary weapon of the samurai and remained in use until the Meiji Restoration in 1868. The sword was considered the soul of the samurai, and its creation was elevated to an art form.',
    combatUse: 'Designed for quick, precise cuts from the draw. The curved blade facilitates smooth drawing and cutting in a single motion (iaijutsu). Used in both armored and unarmored combat, with techniques emphasizing timing, distance, and clean cuts.',
    construction: 'Forged from tamahagane steel through repeated folding and differential hardening. The edge is coated with thin clay, the spine with thick clay, creating the characteristic hamon (temper line) when quenched.',
    eraSlug: 'late-medieval',
    regionSlug: 'asia-east',
    cultureSlug: 'japanese',
    materialSlugs: ['tamahagane', 'wood', 'leather'],
    originYearStart: 1400,
    originYearEnd: 1876,
    specifications: {
      weightMin: 900,
      weightMax: 1400,
      weightTypical: 1100,
      lengthMin: 600,
      lengthMax: 800,
      lengthTypical: 700,
      handedness: 'two_handed',
      portability: 'sidearm',
    },
    metrics: {
      battlefieldImpact: 7,
      culturalImportance: 10,
      technologicalInnovation: 9,
      longevity: 8,
      influence: 9,
      historicalAbundance: 'uncommon',
      survivalRate: 'uncommon',
      collectibility: 10,
      constructionComplexity: 10,
    },
    functional: {
      primaryUses: ['war', 'self_defense', 'ceremony', 'dueling'],
      combatRoles: ['infantry'],
      userTypes: ['nobility', 'military'],
      isLethal: true,
    },
  },
  {
    slug: 'longsword',
    name: 'Longsword',
    alternateNames: [
      { name: 'Langes Schwert', language: 'German', isOriginal: false },
      { name: 'Spada Longa', language: 'Italian', isOriginal: false },
    ],
    domain: 'melee',
    category: 'bladed',
    family: 'swords',
    type: 'longsword',
    description: 'A European double-edged sword with a cruciform hilt and grip for two-handed use. The quintessential weapon of medieval knights and men-at-arms, equally capable of cutting and thrusting.',
    history: 'The longsword evolved from earlier medieval swords in the 13th century and reached its peak during the 14th-16th centuries. It was the subject of extensive martial arts treatises and remained in military and civilian use until firearms rendered armor obsolete.',
    combatUse: 'Versatile weapon used in armored and unarmored combat. Techniques include cuts, thrusts, half-swording (gripping the blade), and mordhau (striking with the pommel). The long grip allows for powerful leverage in binds and grappling.',
    construction: 'Forged from high-carbon steel with a tapered blade for balance. Cross-guard provides hand protection, pommel serves as counterweight and striking surface.',
    eraSlug: 'late-medieval',
    regionSlug: 'europe-western',
    cultureSlug: 'germanic',
    materialSlugs: ['steel', 'wood', 'leather'],
    originYearStart: 1250,
    originYearEnd: 1550,
    specifications: {
      weightMin: 1200,
      weightMax: 1800,
      weightTypical: 1400,
      lengthMin: 1000,
      lengthMax: 1300,
      lengthTypical: 1150,
      handedness: 'two_handed',
      portability: 'carried',
    },
    metrics: {
      battlefieldImpact: 8,
      culturalImportance: 9,
      technologicalInnovation: 7,
      longevity: 6,
      influence: 9,
      historicalAbundance: 'common',
      survivalRate: 'uncommon',
      collectibility: 9,
      constructionComplexity: 7,
    },
    functional: {
      primaryUses: ['war', 'dueling', 'self_defense'],
      combatRoles: ['infantry', 'cavalry'],
      userTypes: ['nobility', 'military'],
      isLethal: true,
    },
  },
  {
    slug: 'gladius',
    name: 'Gladius',
    alternateNames: [
      { name: 'Gladius Hispaniensis', language: 'Latin', isOriginal: true },
    ],
    domain: 'melee',
    category: 'bladed',
    family: 'swords',
    type: 'gladius',
    description: 'The short sword of the Roman legions. A devastatingly effective weapon designed for close-quarters combat in tight formations, responsible for the expansion of the Roman Empire.',
    history: 'Adopted from Iberian designs after the Second Punic War, the gladius became the standard sidearm of Roman legionaries for over 400 years. It was eventually replaced by the longer spatha as cavalry became more important.',
    combatUse: 'Used in conjunction with the scutum (large shield). The short blade excels in the crush of formation combat where long weapons are impractical. Primarily a thrusting weapon, though capable of cuts.',
    construction: 'Forged from iron or steel with a double-edged blade, wooden grip, and distinctive pommel. Several variants existed including Mainz and Pompeii types.',
    eraSlug: 'ancient',
    regionSlug: 'europe-southern',
    cultureSlug: 'roman',
    materialSlugs: ['iron', 'steel', 'wood', 'bone'],
    originYearStart: -250,
    originYearEnd: 300,
    specifications: {
      weightMin: 700,
      weightMax: 1000,
      weightTypical: 800,
      lengthMin: 450,
      lengthMax: 680,
      lengthTypical: 500,
      handedness: 'one_handed',
      portability: 'sidearm',
    },
    metrics: {
      battlefieldImpact: 10,
      culturalImportance: 9,
      technologicalInnovation: 6,
      longevity: 8,
      influence: 10,
      historicalAbundance: 'very_common',
      survivalRate: 'rare',
      collectibility: 9,
      constructionComplexity: 5,
    },
    functional: {
      primaryUses: ['war'],
      combatRoles: ['infantry', 'formation'],
      userTypes: ['military'],
      isLethal: true,
    },
  },
  {
    slug: 'rapier',
    name: 'Rapier',
    alternateNames: [
      { name: 'Espada Ropera', language: 'Spanish', isOriginal: true },
    ],
    domain: 'melee',
    category: 'bladed',
    family: 'swords',
    type: 'rapier',
    description: 'A slender, sharply pointed sword optimized for thrusting. The weapon of choice for civilian self-defense and dueling during the Renaissance.',
    history: 'Developed in Spain during the late 15th century, the rapier spread throughout Europe as civilian sword fighting became fashionable. It spawned elaborate fencing schools and treatises on its use.',
    combatUse: 'Primarily a thrusting weapon using precise, economical movements. Often paired with a dagger, buckler, or cloak for defense. Emphasizes timing, distance, and counterattacks.',
    eraSlug: 'renaissance',
    regionSlug: 'europe-western',
    cultureSlug: 'spanish',
    materialSlugs: ['steel', 'wood', 'leather'],
    originYearStart: 1500,
    originYearEnd: 1700,
    specifications: {
      weightMin: 900,
      weightMax: 1400,
      weightTypical: 1100,
      lengthMin: 1000,
      lengthMax: 1300,
      lengthTypical: 1100,
      handedness: 'one_handed',
      portability: 'sidearm',
    },
    metrics: {
      battlefieldImpact: 3,
      culturalImportance: 8,
      technologicalInnovation: 7,
      longevity: 5,
      influence: 8,
      historicalAbundance: 'common',
      survivalRate: 'uncommon',
      collectibility: 8,
      constructionComplexity: 7,
    },
    functional: {
      primaryUses: ['self_defense', 'dueling'],
      combatRoles: ['skirmish'],
      userTypes: ['nobility', 'civilian'],
      isLethal: true,
    },
  },
  {
    slug: 'viking-sword',
    name: 'Viking Sword',
    alternateNames: [
      { name: 'Ulfberht', language: 'Old Norse', isOriginal: false },
    ],
    domain: 'melee',
    category: 'bladed',
    family: 'swords',
    type: 'arming_sword',
    variant: 'viking',
    description: 'The double-edged sword of Norse warriors. A versatile weapon for both raiding and battlefield combat, often featuring pattern-welded blades and decorated hilts.',
    history: 'Used throughout the Viking Age (793-1066 CE), these swords were prestigious weapons often passed down through generations. The finest blades, marked "ULFBERHT," were made from crucible steel.',
    combatUse: 'Used one-handed with a shield, or two-handed for powerful cuts. Effective for both cutting and thrusting, suited to the mobile, aggressive Viking fighting style.',
    eraSlug: 'early-medieval',
    regionSlug: 'europe-northern',
    cultureSlug: 'viking',
    materialSlugs: ['steel', 'iron', 'wood', 'leather'],
    originYearStart: 750,
    originYearEnd: 1100,
    specifications: {
      weightMin: 900,
      weightMax: 1300,
      weightTypical: 1100,
      lengthMin: 700,
      lengthMax: 950,
      lengthTypical: 850,
      handedness: 'one_handed',
      portability: 'sidearm',
    },
    metrics: {
      battlefieldImpact: 7,
      culturalImportance: 9,
      technologicalInnovation: 7,
      longevity: 5,
      influence: 8,
      historicalAbundance: 'uncommon',
      survivalRate: 'rare',
      collectibility: 10,
      constructionComplexity: 8,
    },
    functional: {
      primaryUses: ['war', 'self_defense'],
      combatRoles: ['infantry', 'naval'],
      userTypes: ['military', 'nobility'],
      isLethal: true,
    },
  },

  // ============================================
  // MELEE - BLADED - DAGGERS
  // ============================================
  {
    slug: 'kukri',
    name: 'Kukri',
    alternateNames: [
      { name: 'Khukuri', language: 'Nepali', isOriginal: true },
    ],
    domain: 'melee',
    category: 'bladed',
    family: 'knives',
    type: 'kukri',
    description: 'The iconic curved knife of the Gurkhas. A versatile tool and devastating weapon with a distinctive inward-curving blade that concentrates force at the point of impact.',
    history: 'Used for centuries in Nepal, the kukri gained worldwide fame through the legendary Gurkha soldiers who served in the British Army. It remains the official knife of Gurkha regiments today.',
    combatUse: 'The forward-weighted blade delivers powerful chopping cuts. The curve concentrates impact force, making it extremely effective against both armored and unarmored opponents.',
    eraSlug: 'early-modern',
    regionSlug: 'asia-south',
    cultureSlug: 'indian',
    materialSlugs: ['steel', 'wood', 'leather'],
    originYearStart: 1500,
    specifications: {
      weightMin: 450,
      weightMax: 900,
      weightTypical: 600,
      lengthMin: 300,
      lengthMax: 450,
      lengthTypical: 380,
      handedness: 'one_handed',
      portability: 'sidearm',
    },
    metrics: {
      battlefieldImpact: 6,
      culturalImportance: 9,
      technologicalInnovation: 6,
      longevity: 9,
      influence: 7,
      historicalAbundance: 'common',
      survivalRate: 'common',
      collectibility: 8,
      constructionComplexity: 5,
    },
    functional: {
      primaryUses: ['war', 'utility', 'self_defense'],
      combatRoles: ['infantry', 'guerrilla'],
      userTypes: ['military', 'civilian'],
      isLethal: true,
    },
  },

  // ============================================
  // MELEE - POLEARMS
  // ============================================
  {
    slug: 'halberd',
    name: 'Halberd',
    alternateNames: [
      { name: 'Hellebarde', language: 'German', isOriginal: true },
    ],
    domain: 'melee',
    category: 'polearms',
    family: 'hafted',
    type: 'halberd',
    description: 'A versatile polearm combining an axe blade, spike, and hook on a long shaft. Capable of chopping, thrusting, and pulling armored opponents from horseback.',
    history: 'Developed in Switzerland during the 14th century, the halberd became the signature weapon of Swiss pikemen and later spread throughout Europe. It remained in ceremonial use by palace guards.',
    combatUse: 'The axe blade delivers devastating chops, the spike enables thrusts against armored foes, and the hook can pull riders from horses or trap weapons. Effective against both infantry and cavalry.',
    eraSlug: 'late-medieval',
    regionSlug: 'europe-western',
    cultureSlug: 'swiss',
    materialSlugs: ['steel', 'wood'],
    originYearStart: 1300,
    originYearEnd: 1700,
    specifications: {
      weightMin: 2300,
      weightMax: 3600,
      weightTypical: 2700,
      lengthMin: 1500,
      lengthMax: 1800,
      lengthTypical: 1650,
      handedness: 'two_handed',
      portability: 'carried',
    },
    metrics: {
      battlefieldImpact: 8,
      culturalImportance: 7,
      technologicalInnovation: 8,
      longevity: 6,
      influence: 8,
      historicalAbundance: 'common',
      survivalRate: 'uncommon',
      collectibility: 8,
      constructionComplexity: 7,
    },
    functional: {
      primaryUses: ['war'],
      combatRoles: ['infantry', 'anti_cavalry', 'formation'],
      userTypes: ['military'],
      isLethal: true,
    },
  },
  {
    slug: 'yari',
    name: 'Yari',
    alternateNames: [
      { name: '槍', language: 'Japanese', isOriginal: true },
    ],
    domain: 'melee',
    category: 'polearms',
    family: 'spears',
    type: 'yari',
    description: 'The Japanese spear, used extensively by samurai and ashigaru foot soldiers. Various head shapes existed for different tactical purposes.',
    history: 'While swords received more cultural attention, the yari was actually the most common battlefield weapon in feudal Japan. Large formations of ashigaru spearmen decided many battles.',
    combatUse: 'Primarily a thrusting weapon used in formation fighting. The long reach provided advantage over sword-armed opponents. Some variants had cross-blades for parrying.',
    eraSlug: 'late-medieval',
    regionSlug: 'asia-east',
    cultureSlug: 'japanese',
    materialSlugs: ['tamahagane', 'steel', 'wood', 'bamboo'],
    originYearStart: 1200,
    originYearEnd: 1868,
    specifications: {
      weightMin: 900,
      weightMax: 1500,
      weightTypical: 1200,
      lengthMin: 2000,
      lengthMax: 6500,
      lengthTypical: 4000,
      handedness: 'two_handed',
      portability: 'carried',
    },
    metrics: {
      battlefieldImpact: 9,
      culturalImportance: 6,
      technologicalInnovation: 5,
      longevity: 7,
      influence: 6,
      historicalAbundance: 'very_common',
      survivalRate: 'uncommon',
      collectibility: 7,
      constructionComplexity: 6,
    },
    functional: {
      primaryUses: ['war'],
      combatRoles: ['infantry', 'formation', 'anti_cavalry'],
      userTypes: ['military', 'militia'],
      isLethal: true,
    },
  },

  // ============================================
  // MELEE - IMPACT
  // ============================================
  {
    slug: 'war-hammer',
    name: 'War Hammer',
    alternateNames: [
      { name: 'Streithammer', language: 'German', isOriginal: false },
    ],
    domain: 'melee',
    category: 'impact',
    family: 'hammers',
    type: 'war_hammer',
    description: 'A devastating weapon designed to defeat plate armor. Features a hammer head for concussive blows and often a spike for penetrating armor.',
    history: 'Developed in response to increasingly effective plate armor during the 14th-15th centuries. The concentrated impact could dent or breach armor that swords could not cut.',
    combatUse: 'The hammer face delivers concussive trauma through armor, while the spike can penetrate weak points. Often used in the close-quarters grappling phase of armored combat.',
    eraSlug: 'late-medieval',
    regionSlug: 'europe-western',
    cultureSlug: 'germanic',
    materialSlugs: ['steel', 'wood'],
    originYearStart: 1350,
    originYearEnd: 1600,
    specifications: {
      weightMin: 1000,
      weightMax: 2000,
      weightTypical: 1500,
      lengthMin: 400,
      lengthMax: 700,
      lengthTypical: 600,
      handedness: 'one_handed',
      portability: 'sidearm',
    },
    metrics: {
      battlefieldImpact: 7,
      culturalImportance: 5,
      technologicalInnovation: 7,
      longevity: 4,
      influence: 6,
      historicalAbundance: 'uncommon',
      survivalRate: 'rare',
      collectibility: 8,
      constructionComplexity: 6,
    },
    functional: {
      primaryUses: ['war'],
      combatRoles: ['infantry', 'anti_armor'],
      userTypes: ['military', 'nobility'],
      isLethal: true,
    },
  },

  // ============================================
  // RANGED - BOWS
  // ============================================
  {
    slug: 'english-longbow',
    name: 'English Longbow',
    domain: 'ranged',
    category: 'projectile',
    family: 'bows',
    type: 'longbow',
    variant: 'english',
    description: 'The devastating war bow of medieval England. A simple but powerful self bow that dominated European battlefields during the Hundred Years War.',
    history: 'English longbow archery reached its peak during the 14th-15th centuries, with victories at Crécy, Poitiers, and Agincourt demonstrating its effectiveness. Training began in childhood.',
    combatUse: 'Used in massed volleys to devastate enemy formations. High rate of fire (10-12 arrows per minute) created deadly arrow storms. Effective against both infantry and cavalry at range.',
    eraSlug: 'high-medieval',
    regionSlug: 'british-isles',
    cultureSlug: 'english',
    materialSlugs: ['wood', 'sinew', 'horn'],
    originYearStart: 1250,
    originYearEnd: 1600,
    specifications: {
      weightMin: 500,
      weightMax: 900,
      weightTypical: 700,
      lengthMin: 1700,
      lengthMax: 2000,
      lengthTypical: 1850,
      handedness: 'two_handed',
      portability: 'carried',
    },
    metrics: {
      battlefieldImpact: 10,
      culturalImportance: 9,
      technologicalInnovation: 6,
      longevity: 6,
      influence: 9,
      historicalAbundance: 'very_common',
      survivalRate: 'extremely_rare',
      collectibility: 10,
      constructionComplexity: 5,
    },
    functional: {
      primaryUses: ['war', 'hunting'],
      combatRoles: ['infantry', 'skirmish'],
      userTypes: ['military', 'militia', 'peasant'],
      isLethal: true,
    },
  },
  {
    slug: 'mongolian-composite-bow',
    name: 'Mongolian Composite Bow',
    domain: 'ranged',
    category: 'projectile',
    family: 'bows',
    type: 'composite_bow',
    variant: 'mongolian',
    description: 'The recurve composite bow of the Mongol Empire. A technological marvel that enabled mounted archery and helped create the largest contiguous land empire in history.',
    history: 'The Mongol bow was central to their military success under Genghis Khan and his successors. Its power-to-size ratio allowed effective use from horseback.',
    combatUse: 'Used for mounted archery at gallop, enabling hit-and-run tactics. Could penetrate armor at close range. Mongols carried multiple bows and dozens of arrows into battle.',
    eraSlug: 'high-medieval',
    regionSlug: 'asia-central',
    cultureSlug: 'mongolian',
    materialSlugs: ['wood', 'horn', 'sinew', 'bone'],
    originYearStart: 1000,
    originYearEnd: 1500,
    specifications: {
      weightMin: 300,
      weightMax: 500,
      weightTypical: 400,
      lengthMin: 1000,
      lengthMax: 1300,
      lengthTypical: 1150,
      handedness: 'two_handed',
      portability: 'carried',
    },
    metrics: {
      battlefieldImpact: 10,
      culturalImportance: 10,
      technologicalInnovation: 9,
      longevity: 7,
      influence: 10,
      historicalAbundance: 'common',
      survivalRate: 'extremely_rare',
      collectibility: 10,
      constructionComplexity: 9,
    },
    functional: {
      primaryUses: ['war', 'hunting'],
      combatRoles: ['cavalry', 'skirmish'],
      userTypes: ['military'],
      isLethal: true,
    },
  },
  {
    slug: 'yumi',
    name: 'Yumi',
    alternateNames: [
      { name: '弓', language: 'Japanese', isOriginal: true },
    ],
    domain: 'ranged',
    category: 'projectile',
    family: 'bows',
    type: 'longbow',
    variant: 'japanese',
    description: 'The asymmetric longbow of Japan, distinguished by its off-center grip. Used by samurai both on foot and horseback for over a millennium.',
    history: 'The yumi predates the samurai class itself. Despite the cultural emphasis on swords, archery (kyūjutsu) was considered the supreme martial art for much of Japanese history.',
    combatUse: 'The asymmetric design allows use from horseback while maintaining length for power. Traditional archery emphasized spiritual discipline alongside martial effectiveness.',
    eraSlug: 'high-medieval',
    regionSlug: 'asia-east',
    cultureSlug: 'japanese',
    materialSlugs: ['bamboo', 'wood', 'leather'],
    originYearStart: 500,
    originYearEnd: 1868,
    specifications: {
      weightMin: 400,
      weightMax: 700,
      weightTypical: 550,
      lengthMin: 2000,
      lengthMax: 2450,
      lengthTypical: 2200,
      handedness: 'two_handed',
      portability: 'carried',
    },
    metrics: {
      battlefieldImpact: 7,
      culturalImportance: 9,
      technologicalInnovation: 7,
      longevity: 9,
      influence: 7,
      historicalAbundance: 'common',
      survivalRate: 'rare',
      collectibility: 9,
      constructionComplexity: 8,
    },
    functional: {
      primaryUses: ['war', 'hunting', 'ceremony', 'sport'],
      combatRoles: ['infantry', 'cavalry', 'skirmish'],
      userTypes: ['nobility', 'military'],
      isLethal: true,
    },
  },

  // ============================================
  // RANGED - CROSSBOWS
  // ============================================
  {
    slug: 'crossbow',
    name: 'Crossbow',
    alternateNames: [
      { name: 'Arbalest', language: 'French', isOriginal: false },
    ],
    domain: 'ranged',
    category: 'projectile',
    family: 'crossbows',
    type: 'crossbow',
    description: 'A mechanical bow that stores energy in a prod and releases it via trigger mechanism. Requires less training than traditional bows while delivering devastating power.',
    history: 'Used in China from 600 BCE and Europe from Roman times. Medieval crossbows were so effective against armored knights that the Church attempted to ban their use against Christians.',
    combatUse: 'Point-and-shoot simplicity allowed rapid training of levies. Powerful bolts could penetrate armor at close range. Slower rate of fire than bows compensated by hitting power.',
    eraSlug: 'high-medieval',
    regionSlug: 'europe-western',
    cultureSlug: 'germanic',
    materialSlugs: ['steel', 'wood', 'sinew', 'horn'],
    originYearStart: 400,
    originYearEnd: 1600,
    specifications: {
      weightMin: 2500,
      weightMax: 7000,
      weightTypical: 4000,
      lengthMin: 600,
      lengthMax: 900,
      lengthTypical: 750,
      handedness: 'two_handed',
      portability: 'carried',
    },
    metrics: {
      battlefieldImpact: 8,
      culturalImportance: 6,
      technologicalInnovation: 9,
      longevity: 8,
      influence: 9,
      historicalAbundance: 'common',
      survivalRate: 'rare',
      collectibility: 8,
      constructionComplexity: 8,
    },
    functional: {
      primaryUses: ['war', 'hunting'],
      combatRoles: ['infantry', 'siege'],
      userTypes: ['military', 'militia'],
      isLethal: true,
    },
  },

  // ============================================
  // RANGED - FIREARMS
  // ============================================
  {
    slug: 'flintlock-musket',
    name: 'Flintlock Musket',
    alternateNames: [
      { name: 'Brown Bess', language: 'English', isOriginal: false },
    ],
    domain: 'ranged',
    category: 'firearms',
    family: 'long_guns',
    type: 'musket',
    variant: 'flintlock',
    description: 'The smoothbore infantry weapon that dominated warfare for over 150 years. Reliable flintlock mechanism and socket bayonet made it the ultimate infantry weapon of its era.',
    history: 'The flintlock mechanism appeared around 1610 and remained standard until the 1840s. Muskets like the Brown Bess and Charleville armed the armies of the Napoleonic Wars and American Revolution.',
    combatUse: 'Fired in volleys at close range (50-100 yards effective). Rate of fire 2-3 rounds per minute for trained soldiers. Socket bayonet turned it into a spear for close combat.',
    eraSlug: 'early-modern',
    regionSlug: 'europe-western',
    cultureSlug: 'english',
    materialSlugs: ['steel', 'wood'],
    originYearStart: 1620,
    originYearEnd: 1850,
    specifications: {
      weightMin: 4000,
      weightMax: 5500,
      weightTypical: 4700,
      lengthMin: 1400,
      lengthMax: 1600,
      lengthTypical: 1500,
      handedness: 'two_handed',
      portability: 'carried',
    },
    metrics: {
      battlefieldImpact: 10,
      culturalImportance: 8,
      technologicalInnovation: 8,
      longevity: 8,
      influence: 10,
      historicalAbundance: 'ubiquitous',
      survivalRate: 'common',
      collectibility: 7,
      constructionComplexity: 7,
    },
    functional: {
      primaryUses: ['war'],
      combatRoles: ['infantry', 'formation'],
      userTypes: ['military'],
      isLethal: true,
    },
  },
  {
    slug: 'colt-single-action-army',
    name: 'Colt Single Action Army',
    alternateNames: [
      { name: 'Peacemaker', language: 'English', isOriginal: false },
      { name: 'SAA', language: 'English', isOriginal: false },
    ],
    domain: 'ranged',
    category: 'firearms',
    family: 'handguns',
    type: 'revolver',
    variant: 'single_action',
    description: 'The iconic revolver of the American West. Simple, reliable, and powerful, it became synonymous with frontier justice and remains in production today.',
    history: 'Introduced in 1873 as the standard U.S. Army sidearm, it served until 1892. Its association with famous lawmen and outlaws made it a cultural icon.',
    combatUse: 'Six-shot capacity with .45 Colt cartridge provided stopping power for both men and horses. Single-action required manual cocking but provided consistent accuracy.',
    eraSlug: 'industrial',
    regionSlug: 'north-america',
    cultureSlug: 'military-standard',
    materialSlugs: ['steel', 'wood'],
    originYearStart: 1873,
    specifications: {
      weightMin: 1000,
      weightMax: 1200,
      weightTypical: 1100,
      lengthMin: 280,
      lengthMax: 350,
      lengthTypical: 320,
      handedness: 'one_handed',
      portability: 'sidearm',
    },
    metrics: {
      battlefieldImpact: 6,
      culturalImportance: 10,
      technologicalInnovation: 7,
      longevity: 10,
      influence: 9,
      historicalAbundance: 'common',
      survivalRate: 'common',
      collectibility: 10,
      constructionComplexity: 7,
    },
    functional: {
      primaryUses: ['war', 'self_defense'],
      combatRoles: ['cavalry', 'skirmish'],
      userTypes: ['military', 'civilian'],
      isLethal: true,
    },
  },

  // ============================================
  // AUXILIARY - SHIELDS
  // ============================================
  {
    slug: 'roman-scutum',
    name: 'Roman Scutum',
    alternateNames: [
      { name: 'Scutum', language: 'Latin', isOriginal: true },
    ],
    domain: 'auxiliary',
    category: 'armor_defensive',
    family: 'shields',
    type: 'tower_shield',
    description: 'The large, curved rectangular shield of the Roman legions. Provided near-complete frontal protection and enabled the famous testudo (tortoise) formation.',
    history: 'The scutum evolved from earlier Italian designs and was standard equipment for Roman infantry. Its curved shape deflected blows and allowed overlapping in formation.',
    combatUse: 'Used in conjunction with gladius for close combat. Shield punches and boss strikes were offensive techniques. Enabled formations like the testudo against missiles.',
    eraSlug: 'ancient',
    regionSlug: 'europe-southern',
    cultureSlug: 'roman',
    materialSlugs: ['wood', 'leather', 'iron'],
    originYearStart: -300,
    originYearEnd: 300,
    specifications: {
      weightMin: 5500,
      weightMax: 10000,
      weightTypical: 7500,
      lengthMin: 1000,
      lengthMax: 1200,
      lengthTypical: 1100,
      handedness: 'one_handed',
      portability: 'carried',
    },
    metrics: {
      battlefieldImpact: 9,
      culturalImportance: 8,
      technologicalInnovation: 7,
      longevity: 6,
      influence: 9,
      historicalAbundance: 'very_common',
      survivalRate: 'extremely_rare',
      collectibility: 9,
      constructionComplexity: 6,
    },
    functional: {
      primaryUses: ['war'],
      combatRoles: ['infantry', 'formation'],
      userTypes: ['military'],
      isLethal: false,
    },
  },
  {
    slug: 'viking-round-shield',
    name: 'Viking Round Shield',
    domain: 'auxiliary',
    category: 'armor_defensive',
    family: 'shields',
    type: 'round_shield',
    description: 'The iconic round shield of Norse warriors. Light enough for aggressive offense while providing solid defense, featuring a central iron boss for hand protection.',
    history: 'Standard equipment for Viking warriors from the 8th-11th centuries. Decorated shields proclaimed status and clan affiliation.',
    combatUse: 'Active defense with punches, binds, and boss strikes. Could trap opponent weapons. Light weight allowed aggressive, mobile fighting style.',
    eraSlug: 'early-medieval',
    regionSlug: 'europe-northern',
    cultureSlug: 'viking',
    materialSlugs: ['wood', 'leather', 'iron'],
    originYearStart: 700,
    originYearEnd: 1100,
    specifications: {
      weightMin: 3000,
      weightMax: 5000,
      weightTypical: 4000,
      lengthMin: 750,
      lengthMax: 950,
      lengthTypical: 850,
      handedness: 'one_handed',
      portability: 'carried',
    },
    metrics: {
      battlefieldImpact: 7,
      culturalImportance: 8,
      technologicalInnovation: 5,
      longevity: 5,
      influence: 7,
      historicalAbundance: 'very_common',
      survivalRate: 'extremely_rare',
      collectibility: 9,
      constructionComplexity: 4,
    },
    functional: {
      primaryUses: ['war'],
      combatRoles: ['infantry', 'naval'],
      userTypes: ['military', 'militia'],
      isLethal: false,
    },
  },

  // ============================================
  // SIEGE - ARTILLERY
  // ============================================
  {
    slug: 'trebuchet',
    name: 'Trebuchet',
    alternateNames: [
      { name: 'Counterweight Trebuchet', language: 'English', isOriginal: false },
    ],
    domain: 'siege',
    category: 'artillery',
    family: 'tension',
    type: 'trebuchet',
    description: 'The most powerful siege engine of the medieval period. Uses a counterweight to hurl massive projectiles with devastating accuracy.',
    history: 'Developed in the 12th century, the counterweight trebuchet could hurl 300+ pound stones over 300 yards. Famous examples include "Warwolf" used by Edward I against Scotland.',
    combatUse: 'Demolished castle walls and towers. Could also launch incendiaries, diseased corpses, or captured messengers for psychological warfare.',
    eraSlug: 'high-medieval',
    regionSlug: 'europe-western',
    cultureSlug: 'french',
    materialSlugs: ['wood', 'iron'],
    originYearStart: 1100,
    originYearEnd: 1500,
    specifications: {
      weightTypical: 10000000, // ~10 tons
      lengthTypical: 18000, // ~18 meters tall
      handedness: 'not_applicable',
      portability: 'emplaced',
    },
    metrics: {
      battlefieldImpact: 9,
      culturalImportance: 7,
      technologicalInnovation: 9,
      longevity: 4,
      influence: 8,
      historicalAbundance: 'rare',
      survivalRate: 'extremely_rare',
      collectibility: 5,
      constructionComplexity: 9,
    },
    functional: {
      primaryUses: ['war'],
      combatRoles: ['siege'],
      userTypes: ['military', 'specialist'],
      isLethal: true,
    },
  },
];

export default weaponsSeed;
