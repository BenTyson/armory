'use client';

import { motion } from 'framer-motion';
import { Sword, Target, Shield, Map, Clock, GitCompare, ChevronRight, Flame } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const DOMAIN_CARDS = [
  {
    title: 'Melee',
    description: 'Swords, daggers, axes, polearms, and close combat weapons',
    icon: Sword,
    href: '/categories/melee',
    count: '500+',
    gradient: 'from-amber-500/20 to-orange-500/10',
  },
  {
    title: 'Ranged',
    description: 'Bows, crossbows, firearms, and projectile weapons',
    icon: Target,
    href: '/categories/ranged',
    count: '350+',
    gradient: 'from-blue-500/20 to-cyan-500/10',
  },
  {
    title: 'Siege',
    description: 'Trebuchets, cannons, battering rams, and siege engines',
    icon: Flame,
    href: '/categories/siege',
    count: '150+',
    gradient: 'from-red-500/20 to-rose-500/10',
  },
  {
    title: 'Auxiliary',
    description: 'Shields, armor, and defensive equipment',
    icon: Shield,
    href: '/categories/auxiliary',
    count: '200+',
    gradient: 'from-emerald-500/20 to-green-500/10',
  },
];

const FEATURE_CARDS = [
  {
    title: 'World Map',
    description: 'Explore weapons by geographic origin. Click any region to discover its arsenal.',
    icon: Map,
    href: '/explore/map',
  },
  {
    title: 'Timeline',
    description: 'Travel through history. See how weapons evolved across the ages.',
    icon: Clock,
    href: '/explore/timeline',
  },
  {
    title: 'Compare',
    description: 'Head-to-head comparisons. Pit any two weapons against each other.',
    icon: GitCompare,
    href: '/compare',
  },
];

const FEATURED_WEAPONS = [
  {
    name: 'Katana',
    era: 'Feudal Japan',
    category: 'Sword',
    slug: 'katana',
  },
  {
    name: 'Longbow',
    era: 'Medieval Europe',
    category: 'Bow',
    slug: 'longbow',
  },
  {
    name: 'Gladius',
    era: 'Roman Empire',
    category: 'Sword',
    slug: 'gladius',
  },
  {
    name: 'Halberd',
    era: 'Renaissance',
    category: 'Polearm',
    slug: 'halberd',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge variant="secondary" className="mb-6 px-4 py-1">
              The Comprehensive Weapons Archive
            </Badge>

            <h1 className="font-[family-name:var(--font-cinzel)] text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
              <span className="text-primary">ARMORY</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Explore humanity&apos;s arsenal through the ages. From ancient bronze swords to modern
              firearms—discover, compare, and understand the weapons that shaped history.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/weapons"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl"
              >
                Explore the Archive
                <ChevronRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="/compare"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background/50 px-8 py-4 text-lg font-semibold transition-all hover:bg-secondary"
              >
                Compare Weapons
                <GitCompare className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2"
          >
            <motion.div className="w-1 h-2 rounded-full bg-muted-foreground/50" />
          </motion.div>
        </motion.div>
      </section>

      {/* Domain Categories */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl md:text-4xl font-bold mb-4">
              Browse by Domain
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Every weapon classified into four primary domains, each with detailed subcategories
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DOMAIN_CARDS.map((domain, index) => (
              <motion.a
                key={domain.title}
                href={domain.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="group block"
              >
                <Card className={`relative overflow-hidden border-border/50 bg-gradient-to-br ${domain.gradient} hover:border-primary/50 transition-all duration-300 h-full`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <domain.icon className="w-10 h-10 text-primary" />
                      <Badge variant="outline" className="text-xs">
                        {domain.count}
                      </Badge>
                    </div>
                    <CardTitle className="font-[family-name:var(--font-cinzel)] text-2xl group-hover:text-primary transition-colors">
                      {domain.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {domain.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="inline-flex items-center text-sm text-primary group-hover:underline">
                      Explore {domain.title}
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </CardContent>
                </Card>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl md:text-4xl font-bold mb-4">
              Explore Your Way
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Multiple ways to discover and explore the archive
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {FEATURE_CARDS.map((feature, index) => (
              <motion.a
                key={feature.title}
                href={feature.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="group block"
              >
                <Card className="border-border/50 bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-300 h-full">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="w-7 h-7 text-primary" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Weapons Preview */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12"
          >
            <div>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl md:text-4xl font-bold mb-2">
                Featured Weapons
              </h2>
              <p className="text-muted-foreground">
                Iconic weapons from across history
              </p>
            </div>
            <a
              href="/weapons"
              className="inline-flex items-center text-primary hover:underline"
            >
              View all weapons
              <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_WEAPONS.map((weapon, index) => (
              <motion.a
                key={weapon.slug}
                href={`/weapons/${weapon.slug}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="group block"
              >
                <Card className="overflow-hidden border-border/50 bg-card/50 hover:border-primary/30 transition-all duration-300">
                  <div className="aspect-[4/3] bg-gradient-to-br from-secondary to-muted flex items-center justify-center">
                    <Sword className="w-16 h-16 text-muted-foreground/30" />
                  </div>
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {weapon.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {weapon.name}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {weapon.era}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 border border-primary/20 p-12 md:p-16 text-center"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl md:text-5xl font-bold mb-6">
                Ready to Explore?
              </h2>
              <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8">
                Dive into the most comprehensive weapons archive ever assembled.
                Discover the weapons that shaped civilizations.
              </p>
              <motion.a
                href="/weapons"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl"
              >
                Start Exploring
                <ChevronRight className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
