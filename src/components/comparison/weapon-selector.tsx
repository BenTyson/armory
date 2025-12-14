'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sword, Target, Shield, Flame, Shuffle, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { WeaponSummary } from '@/types/weapon';
import type { Domain } from '@/types/taxonomy';
import { DOMAIN_LABELS, CATEGORY_LABELS } from '@/types/taxonomy';
import { ERA_LABELS, CULTURE_LABELS } from '@/types/facets';

const DOMAIN_ICONS: Record<Domain, React.ComponentType<{ className?: string }>> = {
  melee: Sword,
  ranged: Target,
  siege: Flame,
  auxiliary: Shield,
};

const DOMAIN_COLORS: Record<Domain, string> = {
  melee: 'from-amber-500/20 to-orange-500/10',
  ranged: 'from-blue-500/20 to-cyan-500/10',
  siege: 'from-red-500/20 to-rose-500/10',
  auxiliary: 'from-emerald-500/20 to-green-500/10',
};

interface WeaponSelectorProps {
  weapons: WeaponSummary[];
  selectedSlugs: string[];
  onSelect?: (slugs: string[]) => void;
}

export function WeaponSelector({ weapons, selectedSlugs }: WeaponSelectorProps) {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>(selectedSlugs);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredWeapons = weapons.filter((w) =>
    w.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.family.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSelection = (slug: string) => {
    setSelected((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((s) => s !== slug);
      }
      if (prev.length >= 2) {
        // Replace the oldest selection
        return [prev[1], slug];
      }
      return [...prev, slug];
    });
  };

  const handleCompare = () => {
    if (selected.length === 2) {
      router.push(`/compare/${selected[0]}/${selected[1]}`);
    } else if (selected.length === 1) {
      router.push(`/compare/${selected[0]}`);
    }
  };

  const handleRandomMatchup = () => {
    const shuffled = [...weapons].sort(() => Math.random() - 0.5);
    const randomPair = shuffled.slice(0, 2);
    router.push(`/compare/${randomPair[0].slug}/${randomPair[1].slug}`);
  };

  return (
    <div className="space-y-8">
      {/* Actions bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex-1 max-w-md">
          <Input
            type="search"
            placeholder="Search weapons..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleRandomMatchup}>
            <Shuffle className="w-4 h-4 mr-2" />
            Random Matchup
          </Button>
          <Button
            onClick={handleCompare}
            disabled={selected.length === 0}
          >
            Compare {selected.length > 0 && `(${selected.length})`}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Selected weapons preview */}
      {selected.length > 0 && (
        <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
          <p className="text-sm text-muted-foreground mb-3">Selected weapons:</p>
          <div className="flex flex-wrap gap-2">
            {selected.map((slug) => {
              const weapon = weapons.find((w) => w.slug === slug);
              if (!weapon) return null;
              return (
                <Badge
                  key={slug}
                  variant="secondary"
                  className="cursor-pointer hover:bg-destructive/20"
                  onClick={() => toggleSelection(slug)}
                >
                  {weapon.name} ×
                </Badge>
              );
            })}
          </div>
        </div>
      )}

      {/* Weapons grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredWeapons.map((weapon, index) => {
          const Icon = DOMAIN_ICONS[weapon.domain];
          const gradient = DOMAIN_COLORS[weapon.domain];
          const isSelected = selected.includes(weapon.slug);

          return (
            <motion.div
              key={weapon.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
            >
              <Card
                className={`cursor-pointer transition-all duration-200 overflow-hidden ${
                  isSelected
                    ? 'ring-2 ring-primary border-primary'
                    : 'hover:border-primary/50'
                } bg-gradient-to-br ${gradient}`}
                onClick={() => toggleSelection(weapon.slug)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-background/50">
                      <Icon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-xs">
                          {DOMAIN_LABELS[weapon.domain]}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {weapon.overallScore}/10
                        </Badge>
                      </div>
                      <h3 className="font-semibold truncate">{weapon.name}</h3>
                      <p className="text-xs text-muted-foreground truncate">
                        {CULTURE_LABELS[weapon.originCulture] || weapon.originCulture} · {ERA_LABELS[weapon.originEra] || weapon.originEra}
                      </p>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                        {selected.indexOf(weapon.slug) + 1}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filteredWeapons.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No weapons found matching "{searchTerm}"</p>
        </div>
      )}
    </div>
  );
}
