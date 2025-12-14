'use client';

import { motion } from 'framer-motion';
import { Sword, Target, Shield, Flame } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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

interface WeaponCardProps {
  weapon: WeaponSummary;
  index?: number;
}

export function WeaponCard({ weapon, index = 0 }: WeaponCardProps) {
  const Icon = DOMAIN_ICONS[weapon.domain];
  const gradient = DOMAIN_COLORS[weapon.domain];

  return (
    <motion.a
      href={`/weapons/${weapon.slug}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group block"
    >
      <Card className={`relative overflow-hidden border-border/50 bg-gradient-to-br ${gradient} hover:border-primary/50 transition-all duration-300 h-full`}>
        {/* Image placeholder */}
        <div className="aspect-[4/3] bg-gradient-to-br from-secondary/50 to-muted/50 flex items-center justify-center relative overflow-hidden">
          {weapon.primaryImageUrl ? (
            <img
              src={weapon.primaryImageUrl}
              alt={weapon.name}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <Icon className="w-16 h-16 text-muted-foreground/30 group-hover:text-primary/30 transition-colors" />
          )}
          {/* Score badge */}
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
              {weapon.overallScore}/10
            </Badge>
          </div>
        </div>

        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <Badge variant="outline" className="text-xs">
              {DOMAIN_LABELS[weapon.domain]}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {CATEGORY_LABELS[weapon.category] || weapon.category}
            </Badge>
          </div>
          <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-1">
            {weapon.name}
          </CardTitle>
          <CardDescription className="text-sm line-clamp-1">
            {CULTURE_LABELS[weapon.originCulture] || weapon.originCulture} · {ERA_LABELS[weapon.originEra] || weapon.originEra}
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-0">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground capitalize">
              {weapon.family.replace('_', ' ')}
            </span>
            <span className="text-xs text-primary group-hover:underline">
              View details →
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.a>
  );
}
