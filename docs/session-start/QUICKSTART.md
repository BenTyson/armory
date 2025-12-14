# Armory - Agent Quick Start

## What is this?
Comprehensive weapons archive webapp with geographic/chronological exploration and head-to-head comparisons. Features a 5-level weapon taxonomy, faceted filtering, interactive map, and timeline exploration.

## Current Phase
Phase 6: Polish & Launch - All core features complete, ready for database connection

## Immediate Next Steps
1. [ ] Set up PostgreSQL database on Railway
2. [ ] Configure DATABASE_URL in `.env` (copy from `.env.example`)
3. [ ] Run `pnpm db:push` to create tables
4. [ ] Run `pnpm db:seed` to populate data
5. [ ] Add Meilisearch for full-text search
6. [ ] Deploy to Railway

## Before You Code
1. Read CURRENT_STATE.md for latest progress
2. Check BLOCKERS.md for known issues
3. Review recent git commits: `git log --oneline -20`

## Key Commands
```bash
pnpm dev          # Start dev server (http://localhost:3355)
pnpm build        # Production build
pnpm lint         # Run ESLint
pnpm db:push      # Push schema changes to database
pnpm db:generate  # Generate migrations
pnpm db:studio    # Open Drizzle Studio
pnpm db:migrate   # Run migrations
```

## Critical Files
- `/src/types/taxonomy.ts` - Domain/Category/Family enums
- `/src/types/weapon.ts` - Core WeaponEntry interface
- `/src/lib/db/schema.ts` - Database schema (Drizzle)
- `/src/app/weapons/` - Main feature routes
- `/src/components/ui/` - shadcn/ui base components

## Tech Stack Summary
| Layer | Tech |
|-------|------|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Animation | Framer Motion |
| Database | PostgreSQL + Drizzle ORM |
| Search | Meilisearch |
| Media | Cloudflare R2 |
| Hosting | Railway |

## Where to Find Help
- Architecture decisions: `/docs/decisions/`
- Setup issues: `/docs/guides/DEVELOPMENT.md`
- Database questions: `/docs/guides/DATABASE.md`
- Type definitions: `/docs/reference/TYPES.md`

## Project Structure
```
/armory
├── /src
│   ├── /app                 # Next.js App Router pages
│   ├── /components
│   │   ├── /ui              # shadcn/ui components
│   │   ├── /weapons         # Weapon-specific components
│   │   ├── /exploration     # Map, Timeline components
│   │   └── /comparison      # Comparison tool components
│   ├── /lib
│   │   ├── /db              # Drizzle schema, queries, seed
│   │   ├── /search          # Meilisearch client
│   │   └── /storage         # R2 upload utilities
│   └── /types               # TypeScript type definitions
├── /docs                    # Documentation
└── /public                  # Static assets
```
