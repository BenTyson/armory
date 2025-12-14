# Architecture Overview

## System Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (Browser)                         │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                     Next.js App Router                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │   /weapons   │  │   /explore   │  │   /compare   │           │
│  │   Listing    │  │  Map/Timeline│  │  Head-to-Head│           │
│  └──────────────┘  └──────────────┘  └──────────────┘           │
│                                                                   │
│  ┌──────────────────────────────────────────────────┐           │
│  │              React Server Components              │           │
│  │         (Data fetching, SEO, Initial render)     │           │
│  └──────────────────────────────────────────────────┘           │
└─────────────────────────────────────────────────────────────────┘
                                │
                ┌───────────────┼───────────────┐
                ▼               ▼               ▼
┌──────────────────┐  ┌──────────────┐  ┌──────────────────┐
│    PostgreSQL    │  │  Meilisearch │  │  Cloudflare R2   │
│   (Drizzle ORM)  │  │   (Search)   │  │  (Media Storage) │
│                  │  │              │  │                  │
│  - weapons       │  │  - Full-text │  │  - Weapon images │
│  - media         │  │  - Facets    │  │  - Thumbnails    │
│  - cultures      │  │  - Typo      │  │  - CDN delivery  │
│  - eras          │  │    tolerance │  │                  │
└──────────────────┘  └──────────────┘  └──────────────────┘
```

## Design Principles

1. **Server-first rendering**: Use React Server Components by default for better SEO and initial load performance. Client components only where interactivity is required.

2. **Type safety end-to-end**: TypeScript throughout, from database schema (Drizzle) to API responses to UI components.

3. **Dark theme primary**: Weapons are visually dramatic on dark backgrounds. Light theme as secondary option.

4. **Progressive enhancement**: Core content works without JavaScript. Animations and interactivity enhance the experience.

5. **Faceted classification**: Weapons exist in one canonical taxonomy position but have multiple facet values for cross-cutting filtering.

## Key Patterns

### Data Fetching
- **Server Components**: Direct database queries via Drizzle ORM
- **Search**: Meilisearch for instant, typo-tolerant search with faceted filtering
- **Caching**: Next.js built-in caching + ISR for weapon detail pages

### State Management
- **Server state**: React Server Components (no client state needed)
- **Client interactivity**: React useState/useReducer for comparison tool, filters
- **URL state**: Search params for shareable filter/comparison states

### Component Organization
```
/components
├── /ui              # Primitive shadcn/ui components (Button, Card, etc.)
├── /weapons         # Domain components (WeaponCard, WeaponGallery, StatChart)
├── /exploration     # MapView, TimelineView, EraCard
├── /comparison      # ComparisonTable, StatBar, WeaponPicker
└── /layout          # Header, Footer, Navigation
```

## Database Design

### Why PostgreSQL
- Complex relationships between weapons, cultures, eras, regions
- Full-text search capability (tsvector) as fallback
- JSONB for flexible weapon specifications
- Recursive CTEs for weapon variant trees

### Table Relationships
```
weapons ─────┬──────< weapon_media
             │
             ├──────< weapon_cultures ────> cultures
             │
             ├──────< weapon_regions ─────> regions
             │
             ├──────< weapon_periods ─────> periods
             │
             └──────< weapon_relationships (self-referential)
                      (variants, evolutions, counters)
```

### Indexing Strategy
- Primary: `weapons.slug` (unique, for URL lookups)
- Search: `weapons.search_vector` (GIN index for full-text)
- Filtering: Composite indexes on (domain, category), (era_id), (origin_region_id)
- Foreign keys: All relationship tables indexed

## File Organization

### Route Structure Rationale
```
/app
├── /page.tsx                    # Homepage with hero, featured weapons
├── /weapons
│   ├── /page.tsx                # Browse all with filters
│   └── /[slug]/page.tsx         # Individual weapon detail
├── /explore
│   ├── /map/page.tsx            # Geographic exploration
│   └── /timeline/page.tsx       # Chronological exploration
├── /compare
│   └── /[[...slugs]]/page.tsx   # Optional catch-all for 0-2 weapons
└── /categories
    └── /[...path]/page.tsx      # Dynamic category browsing
```

- **Catch-all routes**: `/compare/[[...slugs]]` handles `/compare`, `/compare/katana`, `/compare/katana/longsword`
- **Dynamic segments**: `[slug]` for weapon URLs, `[...path]` for nested categories

## Search Architecture

```
PostgreSQL (source of truth)
        │
        ▼ (sync on write)
Meilisearch Index
        │
        ▼
Search API ──> Filtered Results
```

### Meilisearch Configuration
- Searchable: name, description, culture names, era names
- Filterable: domain, category, era_id, region_id, origin_year
- Sortable: name, origin_year, historical_significance
