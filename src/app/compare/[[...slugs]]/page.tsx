import { Suspense } from 'react';
import { getWeapons, getWeaponBySlug } from '@/lib/db/queries';
import { ComparisonView } from '@/components/comparison/comparison-view';
import { WeaponSelector } from '@/components/comparison/weapon-selector';
import { Skeleton } from '@/components/ui/skeleton';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compare Weapons',
  description: 'Compare two weapons side-by-side. Analyze stats, history, and specifications.',
};

interface ComparePageProps {
  params: Promise<{
    slugs?: string[];
  }>;
}

function ComparisonSkeleton() {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-4">
        <Skeleton className="h-64 w-full rounded-xl" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
      <div className="space-y-4">
        <Skeleton className="h-64 w-full rounded-xl" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

async function ComparisonContent({ slugs }: { slugs: string[] }) {
  const [weapon1, weapon2] = await Promise.all([
    getWeaponBySlug(slugs[0]),
    slugs[1] ? getWeaponBySlug(slugs[1]) : null,
  ]);

  const allWeapons = await getWeapons({ limit: 50 });

  if (!weapon1) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground text-lg">Weapon not found: {slugs[0]}</p>
      </div>
    );
  }

  return (
    <ComparisonView
      weapon1={weapon1}
      weapon2={weapon2}
      allWeapons={allWeapons}
    />
  );
}

export default async function ComparePage({ params }: ComparePageProps) {
  const { slugs } = await params;
  const allWeapons = await getWeapons({ limit: 50 });

  // No weapons selected - show selector
  if (!slugs || slugs.length === 0) {
    return (
      <div className="min-h-screen">
        {/* Header */}
        <section className="border-b border-border/40 bg-gradient-to-b from-secondary/20 to-background">
          <div className="container mx-auto px-4 py-12">
            <h1 className="font-[family-name:var(--font-cinzel)] text-4xl md:text-5xl font-bold mb-4">
              Compare Weapons
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Select two weapons to compare their stats, history, and specifications side-by-side.
            </p>
          </div>
        </section>

        {/* Selector */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <WeaponSelector weapons={allWeapons} selectedSlugs={[]} />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="border-b border-border/40 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-4 py-12">
          <h1 className="font-[family-name:var(--font-cinzel)] text-4xl md:text-5xl font-bold mb-4">
            Compare Weapons
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Analyzing stats, history, and specifications side-by-side.
          </p>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Suspense fallback={<ComparisonSkeleton />}>
            <ComparisonContent slugs={slugs} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
