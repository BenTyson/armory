import { Suspense } from 'react';
import { getWeapons, getWeaponsCount } from '@/lib/db/queries';
import { WeaponCard } from '@/components/weapons/weapon-card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { DOMAINS, DOMAIN_LABELS } from '@/types/taxonomy';
import type { Domain } from '@/types/taxonomy';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Browse Weapons',
  description: 'Explore our comprehensive archive of historical weapons from all eras and cultures.',
};

interface WeaponsPageProps {
  searchParams: Promise<{
    domain?: string;
    page?: string;
  }>;
}

function WeaponCardSkeleton() {
  return (
    <div className="rounded-lg border border-border/50 overflow-hidden">
      <Skeleton className="aspect-[4/3] w-full" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

function WeaponsGridSkeleton() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <WeaponCardSkeleton key={i} />
      ))}
    </div>
  );
}

async function WeaponsGrid({ domain }: { domain?: Domain }) {
  const weapons = await getWeapons({ domain, limit: 24 });

  if (weapons.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground text-lg">No weapons found.</p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {weapons.map((weapon, index) => (
        <WeaponCard key={weapon.id} weapon={weapon} index={index} />
      ))}
    </div>
  );
}

export default async function WeaponsPage({ searchParams }: WeaponsPageProps) {
  const params = await searchParams;
  const domainFilter = params.domain as Domain | undefined;
  const validDomain = domainFilter && Object.values(DOMAINS).includes(domainFilter) ? domainFilter : undefined;

  const totalCount = await getWeaponsCount({ domain: validDomain });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="border-b border-border/40 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-4 py-12">
          <h1 className="font-[family-name:var(--font-cinzel)] text-4xl md:text-5xl font-bold mb-4">
            Browse Weapons
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Explore {totalCount} weapons across all domains, eras, and cultures.
            Filter by category or search for specific weapons.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-border/40 sticky top-16 z-40 bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground mr-2">Filter:</span>
            <a href="/weapons">
              <Badge
                variant={!validDomain ? 'default' : 'outline'}
                className="cursor-pointer hover:bg-primary/20"
              >
                All
              </Badge>
            </a>
            {Object.entries(DOMAINS).map(([key, value]) => (
              <a key={key} href={`/weapons?domain=${value}`}>
                <Badge
                  variant={validDomain === value ? 'default' : 'outline'}
                  className="cursor-pointer hover:bg-primary/20"
                >
                  {DOMAIN_LABELS[value]}
                </Badge>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Results count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted-foreground">
              Showing {totalCount} weapon{totalCount !== 1 ? 's' : ''}
              {validDomain && ` in ${DOMAIN_LABELS[validDomain]}`}
            </p>
          </div>

          {/* Grid */}
          <Suspense fallback={<WeaponsGridSkeleton />}>
            <WeaponsGrid domain={validDomain} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
