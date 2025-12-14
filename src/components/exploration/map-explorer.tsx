'use client';

import { useState } from 'react';
import { WorldMap, RegionSidebar } from './world-map';
import type { WeaponSummary } from '@/types/weapon';
import type { Region } from '@/types/facets';

interface MapExplorerProps {
  weapons: WeaponSummary[];
}

export default function MapExplorer({ weapons }: MapExplorerProps) {
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);

  return (
    <div className="grid lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3">
        <WorldMap
          weapons={weapons}
          selectedRegion={selectedRegion}
          onRegionSelect={setSelectedRegion}
        />
      </div>
      <div>
        <RegionSidebar
          weapons={weapons}
          selectedRegion={selectedRegion}
          onRegionSelect={setSelectedRegion}
        />
      </div>
    </div>
  );
}
