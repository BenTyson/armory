/**
 * Reference Data Seeds
 *
 * Eras, regions, cultures, periods, and materials that weapons reference.
 * Run this FIRST before seeding weapons.
 */

export const erasSeed = [
  {
    slug: 'prehistoric',
    name: 'Prehistoric',
    description: 'Before written history, characterized by stone tools and early metalworking',
    yearStart: -100000,
    yearEnd: -3000,
    sortOrder: 1,
  },
  {
    slug: 'ancient',
    name: 'Ancient',
    description: 'Rise of civilizations, bronze and iron weapons, classical empires',
    yearStart: -3000,
    yearEnd: 500,
    sortOrder: 2,
  },
  {
    slug: 'early-medieval',
    name: 'Early Medieval',
    description: 'Fall of Rome, migration period, rise of feudalism',
    yearStart: 500,
    yearEnd: 1000,
    sortOrder: 3,
  },
  {
    slug: 'high-medieval',
    name: 'High Medieval',
    description: 'Crusades, castle warfare, knightly combat',
    yearStart: 1000,
    yearEnd: 1300,
    sortOrder: 4,
  },
  {
    slug: 'late-medieval',
    name: 'Late Medieval',
    description: 'Plate armor peak, early gunpowder, Hundred Years War',
    yearStart: 1300,
    yearEnd: 1500,
    sortOrder: 5,
  },
  {
    slug: 'renaissance',
    name: 'Renaissance',
    description: 'Gunpowder revolution, rapiers and dueling, pike and shot',
    yearStart: 1500,
    yearEnd: 1650,
    sortOrder: 6,
  },
  {
    slug: 'early-modern',
    name: 'Early Modern',
    description: 'Flintlock era, bayonets, line infantry tactics',
    yearStart: 1650,
    yearEnd: 1800,
    sortOrder: 7,
  },
  {
    slug: 'industrial',
    name: 'Industrial',
    description: 'Rifled barrels, repeating firearms, mechanized warfare',
    yearStart: 1800,
    yearEnd: 1914,
    sortOrder: 8,
  },
  {
    slug: 'modern',
    name: 'Modern',
    description: 'World Wars, automatic weapons, combined arms',
    yearStart: 1914,
    yearEnd: 1990,
    sortOrder: 9,
  },
  {
    slug: 'contemporary',
    name: 'Contemporary',
    description: 'Information age, precision weapons, modern military',
    yearStart: 1990,
    yearEnd: 2100,
    sortOrder: 10,
  },
];

export const regionsSeed = [
  { slug: 'europe-western', name: 'Western Europe', description: 'France, Germany, Low Countries, Iberia' },
  { slug: 'europe-eastern', name: 'Eastern Europe', description: 'Poland, Russia, Balkans, Ukraine' },
  { slug: 'europe-northern', name: 'Northern Europe', description: 'Scandinavia, Baltic states' },
  { slug: 'europe-southern', name: 'Southern Europe', description: 'Italy, Greece, Mediterranean' },
  { slug: 'british-isles', name: 'British Isles', description: 'England, Scotland, Ireland, Wales' },
  { slug: 'asia-east', name: 'East Asia', description: 'China, Japan, Korea, Mongolia' },
  { slug: 'asia-southeast', name: 'Southeast Asia', description: 'Vietnam, Thailand, Indonesia, Philippines' },
  { slug: 'asia-south', name: 'South Asia', description: 'India, Pakistan, Nepal, Sri Lanka' },
  { slug: 'asia-central', name: 'Central Asia', description: 'Steppes, Silk Road regions' },
  { slug: 'middle-east', name: 'Middle East', description: 'Persia, Arabia, Levant, Anatolia' },
  { slug: 'north-africa', name: 'North Africa', description: 'Egypt, Maghreb, Sahara' },
  { slug: 'sub-saharan-africa', name: 'Sub-Saharan Africa', description: 'West, East, Central, Southern Africa' },
  { slug: 'north-america', name: 'North America', description: 'USA, Canada, Mexico' },
  { slug: 'central-america', name: 'Central America', description: 'Maya, Aztec regions' },
  { slug: 'south-america', name: 'South America', description: 'Inca, Amazon, Andes regions' },
  { slug: 'oceania', name: 'Oceania', description: 'Australia, New Zealand, Pacific Islands' },
];

export const culturesSeed = [
  // European
  { slug: 'roman', name: 'Roman', regionSlug: 'europe-southern', description: 'Roman Republic and Empire' },
  { slug: 'greek', name: 'Greek', regionSlug: 'europe-southern', description: 'Ancient Greece and Hellenistic world' },
  { slug: 'viking', name: 'Viking', regionSlug: 'europe-northern', description: 'Norse seafarers and raiders' },
  { slug: 'celtic', name: 'Celtic', regionSlug: 'europe-western', description: 'Iron Age Celtic peoples' },
  { slug: 'germanic', name: 'Germanic', regionSlug: 'europe-western', description: 'Germanic tribes and kingdoms' },
  { slug: 'frankish', name: 'Frankish', regionSlug: 'europe-western', description: 'Frankish Empire and successors' },
  { slug: 'spanish', name: 'Spanish', regionSlug: 'europe-western', description: 'Iberian kingdoms and Spanish Empire' },
  { slug: 'italian', name: 'Italian', regionSlug: 'europe-southern', description: 'Italian city-states and kingdoms' },
  { slug: 'swiss', name: 'Swiss', regionSlug: 'europe-western', description: 'Swiss Confederation' },
  { slug: 'scottish', name: 'Scottish', regionSlug: 'british-isles', description: 'Highland and Lowland Scotland' },
  { slug: 'english', name: 'English', regionSlug: 'british-isles', description: 'Anglo-Saxon and English kingdoms' },
  { slug: 'french', name: 'French', regionSlug: 'europe-western', description: 'French kingdoms and Republic' },
  { slug: 'polish', name: 'Polish', regionSlug: 'europe-eastern', description: 'Polish-Lithuanian Commonwealth' },
  { slug: 'russian', name: 'Russian', regionSlug: 'europe-eastern', description: 'Russian principalities and Empire' },
  // Asian
  { slug: 'japanese', name: 'Japanese', regionSlug: 'asia-east', description: 'Feudal Japan and samurai culture' },
  { slug: 'chinese', name: 'Chinese', regionSlug: 'asia-east', description: 'Imperial China dynasties' },
  { slug: 'korean', name: 'Korean', regionSlug: 'asia-east', description: 'Korean kingdoms' },
  { slug: 'mongolian', name: 'Mongolian', regionSlug: 'asia-central', description: 'Mongol Empire and successor states' },
  { slug: 'indian', name: 'Indian', regionSlug: 'asia-south', description: 'Indian subcontinent cultures' },
  { slug: 'persian', name: 'Persian', regionSlug: 'middle-east', description: 'Persian Empires' },
  { slug: 'ottoman', name: 'Ottoman', regionSlug: 'middle-east', description: 'Ottoman Empire' },
  { slug: 'arab', name: 'Arab', regionSlug: 'middle-east', description: 'Arab caliphates and kingdoms' },
  { slug: 'vietnamese', name: 'Vietnamese', regionSlug: 'asia-southeast', description: 'Vietnamese dynasties' },
  { slug: 'thai', name: 'Thai', regionSlug: 'asia-southeast', description: 'Thai kingdoms' },
  { slug: 'filipino', name: 'Filipino', regionSlug: 'asia-southeast', description: 'Philippine islands cultures' },
  { slug: 'indonesian', name: 'Indonesian', regionSlug: 'asia-southeast', description: 'Indonesian archipelago cultures' },
  // African
  { slug: 'egyptian', name: 'Egyptian', regionSlug: 'north-africa', description: 'Ancient and medieval Egypt' },
  { slug: 'zulu', name: 'Zulu', regionSlug: 'sub-saharan-africa', description: 'Zulu Kingdom' },
  { slug: 'maasai', name: 'Maasai', regionSlug: 'sub-saharan-africa', description: 'Maasai warriors' },
  // American
  { slug: 'native-american', name: 'Native American', regionSlug: 'north-america', description: 'Indigenous North American peoples' },
  { slug: 'aztec', name: 'Aztec', regionSlug: 'central-america', description: 'Aztec Empire' },
  { slug: 'mayan', name: 'Mayan', regionSlug: 'central-america', description: 'Maya civilization' },
  { slug: 'incan', name: 'Incan', regionSlug: 'south-america', description: 'Inca Empire' },
  // Oceanian
  { slug: 'maori', name: 'Maori', regionSlug: 'oceania', description: 'Maori of New Zealand' },
  { slug: 'polynesian', name: 'Polynesian', regionSlug: 'oceania', description: 'Polynesian island cultures' },
];

export const periodsSeed = [
  { slug: 'stone-age', name: 'Stone Age', yearStart: -100000, yearEnd: -3000 },
  { slug: 'bronze-age', name: 'Bronze Age', yearStart: -3000, yearEnd: -1200 },
  { slug: 'iron-age', name: 'Iron Age', yearStart: -1200, yearEnd: 500 },
  { slug: 'classical', name: 'Classical Antiquity', yearStart: -800, yearEnd: 500 },
  { slug: 'migration', name: 'Migration Period', yearStart: 300, yearEnd: 700 },
  { slug: 'feudal', name: 'Feudal Era', yearStart: 800, yearEnd: 1500 },
  { slug: 'crusades', name: 'Crusades', yearStart: 1095, yearEnd: 1291 },
  { slug: 'gunpowder', name: 'Gunpowder Age', yearStart: 1300, yearEnd: 1900 },
  { slug: 'colonial', name: 'Colonial Era', yearStart: 1500, yearEnd: 1900 },
  { slug: 'napoleonic', name: 'Napoleonic Wars', yearStart: 1799, yearEnd: 1815 },
  { slug: 'civil-war', name: 'Civil War Era', yearStart: 1850, yearEnd: 1875 },
  { slug: 'world-war-i', name: 'World War I', yearStart: 1914, yearEnd: 1918 },
  { slug: 'world-war-ii', name: 'World War II', yearStart: 1939, yearEnd: 1945 },
  { slug: 'cold-war', name: 'Cold War', yearStart: 1947, yearEnd: 1991 },
];

export const materialsSeed = [
  // Metals
  { slug: 'bronze', name: 'Bronze', category: 'metal', description: 'Copper-tin alloy, used before iron' },
  { slug: 'iron', name: 'Iron', category: 'metal', description: 'Basic ferrous metal' },
  { slug: 'steel', name: 'Steel', category: 'metal', description: 'Carbon-iron alloy' },
  { slug: 'damascus-steel', name: 'Damascus Steel', category: 'metal', description: 'Legendary patterned steel' },
  { slug: 'tamahagane', name: 'Tamahagane', category: 'metal', description: 'Japanese sword steel' },
  { slug: 'stainless-steel', name: 'Stainless Steel', category: 'metal', description: 'Corrosion-resistant steel' },
  // Organic
  { slug: 'wood', name: 'Wood', category: 'organic', description: 'Various hardwoods for handles and shafts' },
  { slug: 'bamboo', name: 'Bamboo', category: 'organic', description: 'Strong, flexible plant material' },
  { slug: 'bone', name: 'Bone', category: 'organic', description: 'Animal bone' },
  { slug: 'horn', name: 'Horn', category: 'organic', description: 'Animal horn material' },
  { slug: 'leather', name: 'Leather', category: 'organic', description: 'Tanned animal hide' },
  { slug: 'sinew', name: 'Sinew', category: 'organic', description: 'Animal tendon fibers' },
  // Stone
  { slug: 'flint', name: 'Flint', category: 'stone', description: 'Knappable stone for edges' },
  { slug: 'obsidian', name: 'Obsidian', category: 'stone', description: 'Volcanic glass, extremely sharp' },
  // Composite
  { slug: 'composite', name: 'Composite', category: 'composite', description: 'Multiple materials laminated' },
  { slug: 'fiberglass', name: 'Fiberglass', category: 'composite', description: 'Glass fiber composite' },
  { slug: 'carbon-fiber', name: 'Carbon Fiber', category: 'composite', description: 'High-strength carbon composite' },
];
