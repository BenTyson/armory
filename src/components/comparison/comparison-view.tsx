'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sword, Target, Shield, Flame, ChevronLeft, RefreshCw, Plus, Trophy, Minus, Equal } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { WeaponSelector } from './weapon-selector';
import type { WeaponSummary } from '@/types/weapon';
import type { Domain } from '@/types/taxonomy';
import { DOMAIN_LABELS, CATEGORY_LABELS, FAMILY_LABELS } from '@/types/taxonomy';
import { ERA_LABELS, CULTURE_LABELS } from '@/types/facets';

// Extend WeaponSummary with the additional fields from getWeaponBySlug
interface WeaponDetail extends WeaponSummary {
  description?: string;
  history?: string;
  combatUse?: string;
  specifications?: {
    weightTypical?: number;
    lengthTypical?: number;
    handedness?: string;
  };
  metrics?: {
    battlefieldImpact: number;
    culturalImportance: number;
    technologicalInnovation: number;
    longevity: number;
    influence: number;
  };
}

const DOMAIN_ICONS: Record<Domain, React.ComponentType<{ className?: string }>> = {
  melee: Sword,
  ranged: Target,
  siege: Flame,
  auxiliary: Shield,
};

interface ComparisonViewProps {
  weapon1: WeaponDetail;
  weapon2: WeaponDetail | null;
  allWeapons: WeaponSummary[];
}

function ComparisonStatBar({
  label,
  value1,
  value2,
  max = 10,
}: {
  label: string;
  value1: number;
  value2: number | null;
  max?: number;
}) {
  const percentage1 = (value1 / max) * 100;
  const percentage2 = value2 !== null ? (value2 / max) * 100 : 0;
  const winner = value2 === null ? null : value1 > value2 ? 1 : value2 > value1 ? 2 : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className={`font-medium ${winner === 1 ? 'text-primary' : 'text-foreground'}`}>
          {value1}
          {winner === 1 && <Trophy className="w-3 h-3 inline ml-1 text-primary" />}
        </span>
        <span className="text-muted-foreground text-xs uppercase tracking-wide">{label}</span>
        <span className={`font-medium ${winner === 2 ? 'text-primary' : value2 !== null ? 'text-foreground' : 'text-muted-foreground'}`}>
          {value2 !== null ? value2 : '-'}
          {winner === 2 && <Trophy className="w-3 h-3 inline ml-1 text-primary" />}
        </span>
      </div>
      <div className="flex gap-1 h-2">
        {/* Left bar (weapon 1) - grows from right to left */}
        <div className="flex-1 bg-secondary rounded-l-full overflow-hidden flex justify-end">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage1}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={`h-full rounded-l-full ${winner === 1 ? 'bg-primary' : 'bg-muted-foreground/50'}`}
          />
        </div>
        {/* Right bar (weapon 2) - grows from left to right */}
        <div className="flex-1 bg-secondary rounded-r-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: value2 !== null ? `${percentage2}%` : '0%' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={`h-full rounded-r-full ${winner === 2 ? 'bg-primary' : 'bg-muted-foreground/50'}`}
          />
        </div>
      </div>
    </div>
  );
}

function WeaponColumn({
  weapon,
  position,
  showChangeButton = false,
  onChangeClick,
}: {
  weapon: WeaponDetail | null;
  position: 'left' | 'right';
  showChangeButton?: boolean;
  onChangeClick?: () => void;
}) {
  if (!weapon) {
    return (
      <motion.div
        initial={{ opacity: 0, x: position === 'left' ? -20 : 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed border-border/50 bg-secondary/10 min-h-[400px]"
      >
        <Plus className="w-12 h-12 text-muted-foreground/30 mb-4" />
        <p className="text-muted-foreground text-center">Select a weapon to compare</p>
      </motion.div>
    );
  }

  const Icon = DOMAIN_ICONS[weapon.domain];

  return (
    <motion.div
      initial={{ opacity: 0, x: position === 'left' ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      {/* Image */}
      <div className="aspect-square bg-gradient-to-br from-secondary/50 to-muted/50 rounded-2xl flex items-center justify-center overflow-hidden">
        {weapon.primaryImageUrl ? (
          <img
            src={weapon.primaryImageUrl}
            alt={weapon.name}
            className="object-cover w-full h-full"
          />
        ) : (
          <Icon className="w-24 h-24 text-muted-foreground/20" />
        )}
      </div>

      {/* Info */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">{DOMAIN_LABELS[weapon.domain]}</Badge>
          <Badge variant="secondary">{CATEGORY_LABELS[weapon.category] || weapon.category}</Badge>
        </div>
        <h2 className="font-[family-name:var(--font-cinzel)] text-2xl md:text-3xl font-bold">
          {weapon.name}
        </h2>
        <p className="text-muted-foreground text-sm">
          {CULTURE_LABELS[weapon.originCulture] || weapon.originCulture} · {ERA_LABELS[weapon.originEra] || weapon.originEra}
        </p>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold text-primary">{weapon.overallScore}</span>
            <span className="text-muted-foreground text-sm">/10</span>
          </div>
          {showChangeButton && (
            <Button variant="outline" size="sm" onClick={onChangeClick}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Change
            </Button>
          )}
        </div>
      </div>

      {/* Specs */}
      {weapon.specifications && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Specifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {weapon.specifications.weightTypical && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Weight</span>
                <span>{(weapon.specifications.weightTypical / 1000).toFixed(2)} kg</span>
              </div>
            )}
            {weapon.specifications.lengthTypical && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Length</span>
                <span>{weapon.specifications.lengthTypical} mm</span>
              </div>
            )}
            {weapon.specifications.handedness && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Grip</span>
                <span className="capitalize">{weapon.specifications.handedness.replace('_', '-')}</span>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}

function calculateTotalScore(metrics: WeaponDetail['metrics']): number {
  if (!metrics) return 0;
  return metrics.battlefieldImpact + metrics.culturalImportance + metrics.technologicalInnovation + metrics.longevity + metrics.influence;
}

export function ComparisonView({ weapon1, weapon2, allWeapons }: ComparisonViewProps) {
  const router = useRouter();
  const [showSelector, setShowSelector] = useState(false);
  const [selectingFor, setSelectingFor] = useState<'weapon1' | 'weapon2' | null>(null);

  const handleWeaponChange = (position: 'weapon1' | 'weapon2') => {
    setSelectingFor(position);
    setShowSelector(true);
  };

  const handleWeaponSelect = (slugs: string[]) => {
    if (slugs.length === 0) return;

    const newSlug = slugs[slugs.length - 1];
    if (selectingFor === 'weapon1') {
      router.push(weapon2 ? `/compare/${newSlug}/${weapon2.slug}` : `/compare/${newSlug}`);
    } else {
      router.push(`/compare/${weapon1.slug}/${newSlug}`);
    }
    setShowSelector(false);
    setSelectingFor(null);
  };

  // Determine overall winner
  const total1 = calculateTotalScore(weapon1.metrics);
  const total2 = weapon2 ? calculateTotalScore(weapon2.metrics) : 0;
  const overallWinner = !weapon2 ? null : total1 > total2 ? 1 : total2 > total1 ? 2 : 0;

  if (showSelector) {
    return (
      <div className="space-y-6">
        <Button variant="outline" onClick={() => setShowSelector(false)}>
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to comparison
        </Button>
        <h2 className="text-xl font-semibold">
          Select {selectingFor === 'weapon1' ? 'first' : 'second'} weapon
        </h2>
        <WeaponSelector
          weapons={allWeapons.filter((w) => {
            if (selectingFor === 'weapon1') return weapon2 ? w.slug !== weapon2.slug : true;
            return w.slug !== weapon1.slug;
          })}
          selectedSlugs={[]}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Back button */}
      <div className="flex items-center justify-between">
        <a
          href="/compare"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          New comparison
        </a>

        {/* Share URL */}
        {weapon2 && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
            }}
          >
            Copy link
          </Button>
        )}
      </div>

      {/* Overall winner banner */}
      {weapon2 && overallWinner !== null && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-lg text-center ${
            overallWinner === 0
              ? 'bg-secondary/50'
              : 'bg-primary/10 border border-primary/30'
          }`}
        >
          {overallWinner === 0 ? (
            <div className="flex items-center justify-center gap-2">
              <Equal className="w-5 h-5 text-muted-foreground" />
              <span className="font-semibold">It's a tie!</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              <span className="font-semibold">
                {overallWinner === 1 ? weapon1.name : weapon2.name} wins with{' '}
                {overallWinner === 1 ? total1 : total2} total points!
              </span>
            </div>
          )}
        </motion.div>
      )}

      {/* Weapons side by side */}
      <div className="grid md:grid-cols-2 gap-8">
        <WeaponColumn
          weapon={weapon1}
          position="left"
          showChangeButton
          onChangeClick={() => handleWeaponChange('weapon1')}
        />
        <WeaponColumn
          weapon={weapon2}
          position="right"
          showChangeButton={!!weapon2}
          onChangeClick={() => handleWeaponChange('weapon2')}
        />
      </div>

      {/* Add second weapon button */}
      {!weapon2 && (
        <div className="flex justify-center">
          <Button onClick={() => handleWeaponChange('weapon2')} size="lg">
            <Plus className="w-5 h-5 mr-2" />
            Add weapon to compare
          </Button>
        </div>
      )}

      {/* Stats comparison */}
      {weapon1.metrics && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Ratings Comparison</span>
              <div className="flex items-center gap-4 text-sm font-normal">
                <span className="text-primary">{weapon1.name}</span>
                <span className="text-muted-foreground">vs</span>
                <span className={weapon2 ? 'text-primary' : 'text-muted-foreground'}>
                  {weapon2?.name || 'Select weapon'}
                </span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <ComparisonStatBar
              label="Battlefield Impact"
              value1={weapon1.metrics.battlefieldImpact}
              value2={weapon2?.metrics?.battlefieldImpact ?? null}
            />
            <ComparisonStatBar
              label="Cultural Importance"
              value1={weapon1.metrics.culturalImportance}
              value2={weapon2?.metrics?.culturalImportance ?? null}
            />
            <ComparisonStatBar
              label="Innovation"
              value1={weapon1.metrics.technologicalInnovation}
              value2={weapon2?.metrics?.technologicalInnovation ?? null}
            />
            <ComparisonStatBar
              label="Longevity"
              value1={weapon1.metrics.longevity}
              value2={weapon2?.metrics?.longevity ?? null}
            />
            <ComparisonStatBar
              label="Influence"
              value1={weapon1.metrics.influence}
              value2={weapon2?.metrics?.influence ?? null}
            />

            <Separator />

            {/* Total scores */}
            <div className="flex items-center justify-between py-2">
              <span className={`text-2xl font-bold ${overallWinner === 1 ? 'text-primary' : ''}`}>
                {total1}
                {overallWinner === 1 && <Trophy className="w-5 h-5 inline ml-2 text-primary" />}
              </span>
              <span className="text-sm text-muted-foreground uppercase tracking-wide">Total Score</span>
              <span className={`text-2xl font-bold ${overallWinner === 2 ? 'text-primary' : weapon2 ? '' : 'text-muted-foreground'}`}>
                {weapon2 ? total2 : '-'}
                {overallWinner === 2 && <Trophy className="w-5 h-5 inline ml-2 text-primary" />}
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick actions */}
      <div className="flex flex-wrap gap-4 justify-center">
        <Button variant="outline" asChild>
          <a href={`/weapons/${weapon1.slug}`}>View {weapon1.name} details</a>
        </Button>
        {weapon2 && (
          <Button variant="outline" asChild>
            <a href={`/weapons/${weapon2.slug}`}>View {weapon2.name} details</a>
          </Button>
        )}
      </div>
    </div>
  );
}
