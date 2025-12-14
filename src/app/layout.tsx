import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Cinzel } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Serif font for dramatic headings
const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Armory | The Comprehensive Weapons Archive",
    template: "%s | Armory",
  },
  description:
    "Explore the world's most comprehensive weapons archive. Discover historical weapons across all eras and cultures, compare stats, and explore through interactive maps and timelines.",
  keywords: [
    "weapons",
    "swords",
    "historical weapons",
    "armor",
    "medieval weapons",
    "weapon archive",
    "weapon database",
    "weapon comparison",
  ],
  authors: [{ name: "Armory" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Armory",
    title: "Armory | The Comprehensive Weapons Archive",
    description:
      "Explore the world's most comprehensive weapons archive. Discover historical weapons across all eras and cultures.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Armory | The Comprehensive Weapons Archive",
    description:
      "Explore the world's most comprehensive weapons archive. Discover historical weapons across all eras and cultures.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cinzel.variable} font-sans antialiased bg-background text-foreground min-h-screen`}
      >
        <div className="relative flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <a href="/" className="flex items-center gap-2">
            <span className="font-[family-name:var(--font-cinzel)] text-2xl font-semibold tracking-wide text-primary">
              ARMORY
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="/weapons"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Browse
            </a>
            <a
              href="/explore/map"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Map
            </a>
            <a
              href="/explore/timeline"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Timeline
            </a>
            <a
              href="/compare"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Compare
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="/weapons"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            Explore Weapons
          </a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-[family-name:var(--font-cinzel)] text-lg font-semibold text-primary mb-4">
              ARMORY
            </h3>
            <p className="text-sm text-muted-foreground">
              The comprehensive weapons archive. Explore, compare, and discover
              weapons across all eras and cultures.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-3">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/weapons" className="hover:text-foreground transition-colors">
                  All Weapons
                </a>
              </li>
              <li>
                <a href="/explore/map" className="hover:text-foreground transition-colors">
                  World Map
                </a>
              </li>
              <li>
                <a href="/explore/timeline" className="hover:text-foreground transition-colors">
                  Timeline
                </a>
              </li>
              <li>
                <a href="/compare" className="hover:text-foreground transition-colors">
                  Compare
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-3">Categories</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/categories/melee" className="hover:text-foreground transition-colors">
                  Melee
                </a>
              </li>
              <li>
                <a href="/categories/ranged" className="hover:text-foreground transition-colors">
                  Ranged
                </a>
              </li>
              <li>
                <a href="/categories/siege" className="hover:text-foreground transition-colors">
                  Siege
                </a>
              </li>
              <li>
                <a href="/categories/auxiliary" className="hover:text-foreground transition-colors">
                  Auxiliary
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-3">Eras</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/weapons?era=ancient" className="hover:text-foreground transition-colors">
                  Ancient
                </a>
              </li>
              <li>
                <a href="/weapons?era=medieval" className="hover:text-foreground transition-colors">
                  Medieval
                </a>
              </li>
              <li>
                <a href="/weapons?era=renaissance" className="hover:text-foreground transition-colors">
                  Renaissance
                </a>
              </li>
              <li>
                <a href="/weapons?era=modern" className="hover:text-foreground transition-colors">
                  Modern
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Armory. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Built for enthusiasts, historians, and collectors.
          </p>
        </div>
      </div>
    </footer>
  );
}
