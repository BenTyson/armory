import { notFound } from 'next/navigation';
import { Sword, Target, Shield, Flame, ChevronLeft, Scale, Clock, MapPin, Hammer, Swords } from 'lucide-react';
import { getWeaponBySlug, getWeapons } from '@/lib/db/queries';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { DOMAIN_LABELS, CATEGORY_LABELS, FAMILY_LABELS } from '@/types/taxonomy';
import { ERA_LABELS, CULTURE_LABELS, REGION_LABELS } from '@/types/facets';
import type { Domain } from '@/types/taxonomy';
import type { Metadata } from 'next';

interface WeaponPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const DOMAIN_ICONS: Record<Domain, React.ComponentType<{ className?: string }>> = {
  melee: Sword,
  ranged: Target,
  siege: Flame,
  auxiliary: Shield,
};

export async function generateMetadata({ params }: WeaponPageProps): Promise<Metadata> {
  const { slug } = await params;
  const weapon = await getWeaponBySlug(slug);

  if (!weapon) {
    return {
      title: 'Weapon Not Found',
    };
  }

  return {
    title: weapon.name,
    description: weapon.description,
  };
}

function StatBar({ value, max = 10, label }: { value: number; max?: number; label: string }) {
  const percentage = (value / max) * 100;

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{value}/{max}</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default async function WeaponPage({ params }: WeaponPageProps) {
  const { slug } = await params;
  const weapon = await getWeaponBySlug(slug);

  if (!weapon) {
    notFound();
  }

  const Icon = DOMAIN_ICONS[weapon.domain];

  return (
    <div className="min-h-screen">
      {/* Back navigation */}
      <div className="border-b border-border/40 bg-background/95 backdrop-blur-sm sticky top-16 z-40">
        <div className="container mx-auto px-4 py-3">
          <a
            href="/weapons"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to weapons
          </a>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Image */}
            <div className="aspect-square bg-gradient-to-br from-secondary to-muted rounded-2xl flex items-center justify-center overflow-hidden">
              {weapon.primaryImageUrl ? (
                <img
                  src={weapon.primaryImageUrl}
                  alt={weapon.name}
                  className="object-cover w-full h-full"
                />
              ) : (
                <Icon className="w-32 h-32 text-muted-foreground/20" />
              )}
            </div>

            {/* Info */}
            <div className="space-y-6">
              {/* Breadcrumb badges */}
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">{DOMAIN_LABELS[weapon.domain]}</Badge>
                <Badge variant="outline">{CATEGORY_LABELS[weapon.category] || weapon.category}</Badge>
                <Badge variant="secondary">{FAMILY_LABELS[weapon.family] || weapon.family}</Badge>
              </div>

              <h1 className="font-[family-name:var(--font-cinzel)] text-4xl md:text-5xl font-bold">
                {weapon.name}
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {weapon.description}
              </p>

              {/* Quick facts */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Era</p>
                    <p className="font-medium">{ERA_LABELS[weapon.originEra] || weapon.originEra}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Origin</p>
                    <p className="font-medium">{CULTURE_LABELS[weapon.originCulture] || weapon.originCulture}</p>
                  </div>
                </div>
                {weapon.specifications?.weightTypical && (
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Scale className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Weight</p>
                      <p className="font-medium">{(weapon.specifications.weightTypical / 1000).toFixed(1)} kg</p>
                    </div>
                  </div>
                )}
                {weapon.specifications?.lengthTypical && (
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Hammer className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Length</p>
                      <p className="font-medium">{weapon.specifications.lengthTypical} mm</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Compare button */}
              <a
                href={`/compare/${weapon.slug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground shadow transition-all hover:bg-primary/90"
              >
                <Swords className="w-5 h-5" />
                Compare with another weapon
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              {/* History */}
              {weapon.history && (
                <Card>
                  <CardHeader>
                    <CardTitle>History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{weapon.history}</p>
                  </CardContent>
                </Card>
              )}

              {/* Combat Use */}
              {weapon.combatUse && (
                <Card>
                  <CardHeader>
                    <CardTitle>Combat Use</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{weapon.combatUse}</p>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar - Metrics */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Ratings
                    <Badge variant="default" className="text-lg px-3">
                      {weapon.overallScore}/10
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {weapon.metrics && (
                    <>
                      <StatBar value={weapon.metrics.battlefieldImpact} label="Battlefield Impact" />
                      <StatBar value={weapon.metrics.culturalImportance} label="Cultural Importance" />
                      <StatBar value={weapon.metrics.technologicalInnovation} label="Innovation" />
                      <StatBar value={weapon.metrics.longevity} label="Longevity" />
                      <StatBar value={weapon.metrics.influence} label="Influence" />
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Specifications */}
              {weapon.specifications && (
                <Card>
                  <CardHeader>
                    <CardTitle>Specifications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <dl className="space-y-3 text-sm">
                      {weapon.specifications.weightTypical && (
                        <div className="flex justify-between">
                          <dt className="text-muted-foreground">Weight</dt>
                          <dd className="font-medium">{(weapon.specifications.weightTypical / 1000).toFixed(2)} kg</dd>
                        </div>
                      )}
                      {weapon.specifications.lengthTypical && (
                        <div className="flex justify-between">
                          <dt className="text-muted-foreground">Length</dt>
                          <dd className="font-medium">{weapon.specifications.lengthTypical} mm</dd>
                        </div>
                      )}
                      {weapon.specifications.handedness && (
                        <div className="flex justify-between">
                          <dt className="text-muted-foreground">Grip</dt>
                          <dd className="font-medium capitalize">{weapon.specifications.handedness.replace('_', '-')}</dd>
                        </div>
                      )}
                    </dl>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
