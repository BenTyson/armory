'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon, LatLngExpression } from 'leaflet';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import type { WeaponSummary } from '@/types/weapon';
import type { Region } from '@/types/facets';
import { REGION_LABELS, CULTURE_LABELS, ERA_LABELS } from '@/types/facets';
import { DOMAIN_LABELS } from '@/types/taxonomy';

import 'leaflet/dist/leaflet.css';

// Region center coordinates for map markers
const REGION_COORDINATES: Record<Region, LatLngExpression> = {
  europe_western: [48.8566, 2.3522],      // Paris
  europe_eastern: [52.2297, 21.0122],     // Warsaw
  europe_northern: [59.9139, 10.7522],    // Oslo
  europe_southern: [41.9028, 12.4964],    // Rome
  british_isles: [51.5074, -0.1278],      // London
  asia_east: [35.6762, 139.6503],         // Tokyo
  asia_southeast: [13.7563, 100.5018],    // Bangkok
  asia_south: [28.6139, 77.2090],         // Delhi
  asia_central: [47.9184, 106.9177],      // Ulaanbaatar
  middle_east: [33.3128, 44.3615],        // Baghdad
  north_africa: [30.0444, 31.2357],       // Cairo
  sub_saharan_africa: [-1.2921, 36.8219], // Nairobi
  north_america: [38.9072, -77.0369],     // Washington DC
  central_america: [19.4326, -99.1332],   // Mexico City
  south_america: [-23.5505, -46.6333],    // São Paulo
  oceania: [-33.8688, 151.2093],          // Sydney
  global: [0, 0],
};

// Custom marker icon
const createCustomIcon = (count: number) => {
  const size = Math.min(40, 24 + count * 4);
  return new Icon({
    iconUrl: `data:image/svg+xml,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="18" fill="#d4a574" stroke="#1a1a1a" stroke-width="2"/>
        <text x="20" y="25" text-anchor="middle" fill="#1a1a1a" font-size="14" font-weight="bold">${count}</text>
      </svg>
    `)}`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
};

interface RegionData {
  region: Region;
  weapons: WeaponSummary[];
  coordinates: LatLngExpression;
}

interface WorldMapProps {
  weapons: WeaponSummary[];
  onRegionSelect?: (region: Region) => void;
  selectedRegion?: Region | null;
}

function MapController({ center, zoom }: { center: LatLngExpression; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  return null;
}

export function WorldMap({ weapons, onRegionSelect, selectedRegion }: WorldMapProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Group weapons by region
  const regionData: RegionData[] = Object.entries(REGION_COORDINATES)
    .filter(([region]) => region !== 'global')
    .map(([region, coordinates]) => ({
      region: region as Region,
      weapons: weapons.filter((w) => w.originRegion === region),
      coordinates,
    }))
    .filter((r) => r.weapons.length > 0);

  if (!mounted) {
    return (
      <div className="w-full h-[600px] bg-secondary/30 rounded-xl flex items-center justify-center">
        <p className="text-muted-foreground">Loading map...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-[600px] rounded-xl overflow-hidden border border-border/50">
      <MapContainer
        center={[30, 10]}
        zoom={2}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {selectedRegion && REGION_COORDINATES[selectedRegion] && (
          <MapController center={REGION_COORDINATES[selectedRegion]} zoom={5} />
        )}
        {regionData.map(({ region, weapons: regionWeapons, coordinates }) => (
          <Marker
            key={region}
            position={coordinates}
            icon={createCustomIcon(regionWeapons.length)}
            eventHandlers={{
              click: () => onRegionSelect?.(region),
            }}
          >
            <Popup>
              <div className="min-w-[200px] p-2">
                <h3 className="font-bold text-lg mb-2">{REGION_LABELS[region]}</h3>
                <p className="text-sm text-gray-600 mb-3">
                  {regionWeapons.length} weapon{regionWeapons.length !== 1 ? 's' : ''}
                </p>
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  {regionWeapons.slice(0, 5).map((weapon) => (
                    <a
                      key={weapon.id}
                      href={`/weapons/${weapon.slug}`}
                      className="block p-2 bg-gray-100 rounded hover:bg-gray-200 transition-colors"
                    >
                      <p className="font-medium text-sm">{weapon.name}</p>
                      <p className="text-xs text-gray-500">
                        {CULTURE_LABELS[weapon.originCulture] || weapon.originCulture}
                      </p>
                    </a>
                  ))}
                  {regionWeapons.length > 5 && (
                    <p className="text-xs text-gray-500 text-center">
                      +{regionWeapons.length - 5} more
                    </p>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

interface RegionSidebarProps {
  weapons: WeaponSummary[];
  selectedRegion: Region | null;
  onRegionSelect: (region: Region | null) => void;
}

export function RegionSidebar({ weapons, selectedRegion, onRegionSelect }: RegionSidebarProps) {
  // Group weapons by region and count
  const regionCounts = weapons.reduce((acc, weapon) => {
    const region = weapon.originRegion;
    acc[region] = (acc[region] || 0) + 1;
    return acc;
  }, {} as Record<Region, number>);

  const sortedRegions = Object.entries(regionCounts)
    .sort(([, a], [, b]) => b - a)
    .filter(([region]) => region !== 'global');

  const selectedWeapons = selectedRegion
    ? weapons.filter((w) => w.originRegion === selectedRegion)
    : [];

  return (
    <div className="space-y-6">
      {/* Region list */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3">Regions</h3>
          <div className="space-y-1 max-h-[300px] overflow-y-auto">
            <button
              onClick={() => onRegionSelect(null)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                !selectedRegion ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
              }`}
            >
              All Regions
              <Badge variant="secondary" className="ml-2">{weapons.length}</Badge>
            </button>
            {sortedRegions.map(([region, count]) => (
              <button
                key={region}
                onClick={() => onRegionSelect(region as Region)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  selectedRegion === region ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                }`}
              >
                {REGION_LABELS[region as Region]}
                <Badge variant="secondary" className="ml-2">{count}</Badge>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Selected region weapons */}
      {selectedRegion && selectedWeapons.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3">
                {REGION_LABELS[selectedRegion]}
                <Badge variant="outline" className="ml-2">{selectedWeapons.length}</Badge>
              </h3>
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {selectedWeapons.map((weapon) => (
                  <a
                    key={weapon.id}
                    href={`/weapons/${weapon.slug}`}
                    className="block p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      {weapon.primaryImageUrl ? (
                        <img
                          src={weapon.primaryImageUrl}
                          alt={weapon.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-muted rounded flex items-center justify-center text-muted-foreground text-xs">
                          No img
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{weapon.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {CULTURE_LABELS[weapon.originCulture] || weapon.originCulture}
                        </p>
                        <div className="flex gap-1 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {DOMAIN_LABELS[weapon.domain]}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {ERA_LABELS[weapon.originEra] || weapon.originEra}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
