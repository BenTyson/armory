import { Suspense } from 'react';
import { getWeapons } from '@/lib/db/queries';
import { Skeleton } from '@/components/ui/skeleton';
import TimelineExplorer from '@/components/exploration/timeline-explorer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Explore by Timeline',
  description: 'Journey through history and discover weapons from every era.',
};

function TimelineSkeleton() {
  return (
    <div className="space-y-8">
      <Skeleton className="h-2 w-full rounded-full" />
      <Skeleton className="h-32 w-full rounded-xl" />
      <Skeleton className="h-8 w-48" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-64 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

async function TimelineContent() {
  const weapons = await getWeapons({ limit: 100 });

  return <TimelineExplorer weapons={weapons} />;
}

export default function TimelinePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="border-b border-border/40 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-4 py-12">
          <h1 className="font-[family-name:var(--font-cinzel)] text-4xl md:text-5xl font-bold mb-4">
            Explore by Timeline
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Journey through history and discover how weapons evolved across the ages.
            Drag the slider or click on an era to explore weapons from that period.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <Suspense fallback={<TimelineSkeleton />}>
            <TimelineContent />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
