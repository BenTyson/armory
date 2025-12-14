'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import type { WeaponSummary } from '@/types/weapon';
import type { Era } from '@/types/facets';
import { ERAS, ERA_LABELS, ERA_YEAR_RANGES, CULTURE_LABELS } from '@/types/facets';
import { DOMAIN_LABELS } from '@/types/taxonomy';

// Define eras in chronological order
const ERA_ORDER: Era[] = [
  'prehistoric',
  'ancient',
  'early_medieval',
  'high_medieval',
  'late_medieval',
  'renaissance',
  'early_modern',
  'industrial',
  'modern',
  'contemporary',
];

interface TimelineExplorerProps {
  weapons: WeaponSummary[];
}

function formatYear(year: number): string {
  if (year < 0) {
    return `${Math.abs(year)} BCE`;
  }
  return `${year} CE`;
}

function getEraColor(era: Era): string {
  const colors: Record<Era, string> = {
    prehistoric: 'from-stone-600 to-stone-800',
    ancient: 'from-amber-600 to-amber-800',
    early_medieval: 'from-slate-600 to-slate-800',
    high_medieval: 'from-blue-600 to-blue-800',
    late_medieval: 'from-indigo-600 to-indigo-800',
    renaissance: 'from-purple-600 to-purple-800',
    early_modern: 'from-rose-600 to-rose-800',
    industrial: 'from-zinc-600 to-zinc-800',
    modern: 'from-gray-600 to-gray-800',
    contemporary: 'from-emerald-600 to-emerald-800',
  };
  return colors[era] || 'from-gray-600 to-gray-800';
}

export default function TimelineExplorer({ weapons }: TimelineExplorerProps) {
  const [selectedEraIndex, setSelectedEraIndex] = useState(3); // Start at High Medieval
  const selectedEra = ERA_ORDER[selectedEraIndex];
  const yearRange = ERA_YEAR_RANGES[selectedEra];

  // Group weapons by era
  const weaponsByEra = useMemo(() => {
    const grouped: Record<Era, WeaponSummary[]> = {} as Record<Era, WeaponSummary[]>;
    ERA_ORDER.forEach((era) => {
      grouped[era] = weapons.filter((w) => w.originEra === era);
    });
    return grouped;
  }, [weapons]);

  const currentWeapons = weaponsByEra[selectedEra] || [];

  const goToPrevEra = () => {
    if (selectedEraIndex > 0) {
      setSelectedEraIndex(selectedEraIndex - 1);
    }
  };

  const goToNextEra = () => {
    if (selectedEraIndex < ERA_ORDER.length - 1) {
      setSelectedEraIndex(selectedEraIndex + 1);
    }
  };

  return (
    <div className="space-y-8">
      {/* Era Navigator */}
      <div className="relative">
        {/* Timeline bar */}
        <div className="h-2 bg-secondary rounded-full overflow-hidden mb-4">
          <div className="flex h-full">
            {ERA_ORDER.map((era, index) => (
              <button
                key={era}
                onClick={() => setSelectedEraIndex(index)}
                className={`flex-1 transition-all duration-300 ${
                  index === selectedEraIndex
                    ? 'bg-primary'
                    : weaponsByEra[era].length > 0
                    ? 'bg-primary/40 hover:bg-primary/60'
                    : 'bg-secondary hover:bg-secondary/80'
                }`}
                title={`${ERA_LABELS[era]} (${weaponsByEra[era].length} weapons)`}
              />
            ))}
          </div>
        </div>

        {/* Era labels */}
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Prehistoric</span>
          <span>Medieval</span>
          <span>Modern</span>
        </div>
      </div>

      {/* Current Era Card */}
      <motion.div
        key={selectedEra}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className={`overflow-hidden bg-gradient-to-br ${getEraColor(selectedEra)}`}>
          <CardContent className="p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={goToPrevEra}
                disabled={selectedEraIndex === 0}
                className="text-white hover:bg-white/20 disabled:opacity-30"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <div className="text-center">
                <h2 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold mb-1">
                  {ERA_LABELS[selectedEra]}
                </h2>
                <p className="text-white/80">
                  {formatYear(yearRange.start)} — {formatYear(yearRange.end)}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={goToNextEra}
                disabled={selectedEraIndex === ERA_ORDER.length - 1}
                className="text-white hover:bg-white/20 disabled:opacity-30"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
            <div className="flex justify-center gap-4 text-sm text-white/80">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {Math.abs(yearRange.end - yearRange.start)} years
              </span>
              <span>•</span>
              <span>{currentWeapons.length} weapons</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Slider control */}
      <div className="px-4">
        <Slider
          value={[selectedEraIndex]}
          onValueChange={(value) => setSelectedEraIndex(value[0])}
          max={ERA_ORDER.length - 1}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          {ERA_ORDER.map((era, index) => (
            <button
              key={era}
              onClick={() => setSelectedEraIndex(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === selectedEraIndex ? 'bg-primary' : 'bg-muted-foreground/30'
              }`}
              title={ERA_LABELS[era]}
            />
          ))}
        </div>
      </div>

      {/* Weapons Grid */}
      <div>
        <h3 className="text-xl font-semibold mb-4">
          Weapons from the {ERA_LABELS[selectedEra]}
          <Badge variant="secondary" className="ml-2">{currentWeapons.length}</Badge>
        </h3>

        <AnimatePresence mode="wait">
          {currentWeapons.length > 0 ? (
            <motion.div
              key={selectedEra}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              {currentWeapons.map((weapon, index) => (
                <motion.a
                  key={weapon.id}
                  href={`/weapons/${weapon.slug}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="group block"
                >
                  <Card className="overflow-hidden h-full hover:border-primary/50 transition-colors">
                    <div className="aspect-[4/3] bg-gradient-to-br from-secondary to-muted flex items-center justify-center overflow-hidden">
                      {weapon.primaryImageUrl ? (
                        <img
                          src={weapon.primaryImageUrl}
                          alt={weapon.name}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="text-muted-foreground/30 text-4xl">⚔️</div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <div className="flex gap-1 mb-2">
                        <Badge variant="outline" className="text-xs">
                          {DOMAIN_LABELS[weapon.domain]}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {weapon.overallScore}/10
                        </Badge>
                      </div>
                      <h4 className="font-semibold group-hover:text-primary transition-colors truncate">
                        {weapon.name}
                      </h4>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3" />
                        {CULTURE_LABELS[weapon.originCulture] || weapon.originCulture}
                      </p>
                    </CardContent>
                  </Card>
                </motion.a>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-muted-foreground"
            >
              <p>No weapons from this era in our collection yet.</p>
              <p className="text-sm mt-2">Try exploring a different time period!</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Era context */}
      <Card className="bg-secondary/30">
        <CardContent className="p-6">
          <h3 className="font-semibold mb-2">About this Era</h3>
          <p className="text-muted-foreground text-sm">
            {getEraDescription(selectedEra)}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function getEraDescription(era: Era): string {
  const descriptions: Record<Era, string> = {
    prehistoric: 'Before written history, humans crafted weapons from stone, bone, and wood. These early tools were essential for survival, used for hunting and protection.',
    ancient: 'The rise of civilizations brought bronze and iron working. Great empires like Rome, Greece, and China developed sophisticated military equipment and tactics.',
    early_medieval: 'After the fall of Rome, new cultures emerged across Europe and Asia. The Viking Age and the spread of Islam brought new weapon designs and fighting styles.',
    high_medieval: 'The age of knights and castles. Plate armor reached its peak, and weapons evolved to counter it. The Crusades led to cultural exchange between East and West.',
    late_medieval: 'Gunpowder weapons began to appear alongside traditional arms. The longbow proved devastating in major battles, while swords became more specialized.',
    renaissance: 'A period of artistic and scientific innovation. Rapiers became fashionable for dueling, while firearms continued to develop and spread.',
    early_modern: 'Flintlock firearms became the dominant military weapon. Swords evolved into cavalry sabers and military dress swords.',
    industrial: 'Mass production revolutionized weapon manufacturing. Repeating firearms, rifled barrels, and metallic cartridges transformed warfare.',
    modern: 'Two world wars drove rapid weapon development. Automatic weapons, tanks, and aircraft changed the nature of combat forever.',
    contemporary: 'Modern military technology includes precision-guided weapons, advanced materials, and digital systems. Traditional weapons remain important for ceremonial and sporting purposes.',
  };
  return descriptions[era];
}
