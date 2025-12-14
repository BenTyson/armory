'use client';

import dynamic from 'next/dynamic';
import type { WeaponSummary } from '@/types/weapon';

// Dynamic import for the map (requires window object)
const MapExplorer = dynamic(
  () => import('./map-explorer'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[600px] bg-secondary/30 rounded-xl flex items-center justify-center">
        <p className="text-muted-foreground">Loading map...</p>
      </div>
    ),
  }
);

interface MapExplorerWrapperProps {
  weapons: WeaponSummary[];
}

export default function MapExplorerWrapper({ weapons }: MapExplorerWrapperProps) {
  return <MapExplorer weapons={weapons} />;
}
