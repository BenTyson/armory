import { Suspense } from 'react';
import { getWeapons } from '@/lib/db/queries';
import { Skeleton } from '@/components/ui/skeleton';
import MapExplorerWrapper from '@/components/exploration/map-explorer-wrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Explore by Map',
  description: 'Discover weapons from around the world on an interactive map.',
};

function MapSkeleton() {
  return (
    <div className="grid lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3">
        <Skeleton className="w-full h-[600px] rounded-xl" />
      </div>
      <div className="space-y-4">
        <Skeleton className="h-[300px] rounded-xl" />
        <Skeleton className="h-[200px] rounded-xl" />
      </div>
    </div>
  );
}

async function MapContent() {
  const weapons = await getWeapons({ limit: 100 });

  return <MapExplorerWrapper weapons={weapons} />;
}

export default function MapPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="border-b border-border/40 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-4 py-12">
          <h1 className="font-[family-name:var(--font-cinzel)] text-4xl md:text-5xl font-bold mb-4">
            Explore by Map
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Discover weapons from around the world. Click on a region to see weapons
            that originated there, or browse the sidebar to filter by location.
          </p>
        </div>
      </section>

      {/* Map */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <Suspense fallback={<MapSkeleton />}>
            <MapContent />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
