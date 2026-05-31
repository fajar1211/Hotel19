import { createFileRoute } from "@tanstack/react-router";
import SiteLayout from "@/components/SiteLayout";
import PageHeader from "@/components/PageHeader";
import { MapPin, Train, Coffee, ShoppingBag, Trees, Camera } from "lucide-react";

export const Route = createFileRoute("/location")({
  head: () => ({
    meta: [
      { title: "Lokasi & Sekitar — Villa Intan Heights" },
      { name: "description", content: "Lokasi strategis di pusat kota dengan akses kereta, kafe, dan landmark dalam jarak berjalan." },
      { property: "og:title", content: "Lokasi & Sekitar — Villa Intan Heights" },
      { property: "og:description", content: "Akses mudah ke stasiun, kafe, dan landmark." },
    ],
  }),
  component: Location,
});

const nearby = [
  { Icon: Train, name: "Stasiun Bandung", dist: "1.2 km", time: "5 mnt" },
  { Icon: Coffee, name: "Coffee District", dist: "300 m", time: "4 mnt jalan" },
  { Icon: ShoppingBag, name: "Pasar Antik Cihampelas", dist: "800 m", time: "10 mnt" },
  { Icon: Trees, name: "Taman Hutan Raya", dist: "3.5 km", time: "12 mnt" },
  { Icon: Camera, name: "Gedung Sate (landmark)", dist: "2.1 km", time: "8 mnt" },
  { Icon: MapPin, name: "Jl. Braga (heritage)", dist: "1.5 km", time: "6 mnt" },
];

function VintageMap() {
  return (
    <div className="relative aspect-[16/10] bg-foreground/95 border-2 border-charcoal rivets-corners overflow-hidden">
      <span className="rivet" style={{ top: 6, left: 6 }} />
      <span className="rivet" style={{ top: 6, right: 6 }} />
      <span className="rivet" style={{ bottom: 6, left: 6 }} />
      <span className="rivet" style={{ bottom: 6, right: 6 }} />

      <svg viewBox="0 0 800 500" className="absolute inset-0 w-full h-full" style={{ filter: "sepia(0.2)" }}>
        {/* paper grid */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="oklch(0.45 0.13 35 / 0.15)" strokeWidth="0.5" />
          </pattern>
          <path id="trainPath" d="M 50 250 Q 200 100, 400 200 T 750 250" fill="none" />
        </defs>
        <rect width="800" height="500" fill="url(#grid)" />

        {/* streets */}
        <path d="M 0 350 L 800 350" stroke="oklch(0.20 0.010 40)" strokeWidth="3" />
        <path d="M 0 150 L 800 150" stroke="oklch(0.20 0.010 40)" strokeWidth="2" />
        <path d="M 200 0 L 200 500" stroke="oklch(0.20 0.010 40)" strokeWidth="2" />
        <path d="M 550 0 L 550 500" stroke="oklch(0.20 0.010 40)" strokeWidth="3" />
        <path d="M 350 0 L 350 500" stroke="oklch(0.20 0.010 40)" strokeWidth="1.5" strokeDasharray="6 4" />

        {/* river */}
        <path d="M 0 80 Q 200 50, 400 90 T 800 70" fill="none" stroke="oklch(0.45 0.13 35 / 0.35)" strokeWidth="6" />

        {/* train line (animated) */}
        <path d="M 50 250 Q 200 100, 400 200 T 750 250" fill="none" stroke="oklch(0.45 0.13 35)" strokeWidth="2" strokeDasharray="2 6" />
        {/* sleepers */}
        {Array.from({ length: 30 }).map((_, i) => (
          <line key={i} x1={50 + i * 24} y1={245} x2={50 + i * 24} y2={255} stroke="oklch(0.20 0.010 40)" strokeWidth="1" />
        ))}

        {/* moving train */}
        <g style={{ offsetPath: "path('M 50 250 Q 200 100, 400 200 T 750 250')", animation: "train-move 14s linear infinite" }}>
          <rect x="-18" y="-7" width="36" height="14" fill="oklch(0.20 0.010 40)" rx="2" />
          <rect x="-14" y="-5" width="6" height="6" fill="oklch(0.68 0.14 55)" />
          <rect x="-4" y="-5" width="6" height="6" fill="oklch(0.68 0.14 55)" />
          <rect x="6" y="-5" width="6" height="6" fill="oklch(0.68 0.14 55)" />
          <circle cx="-10" cy="9" r="3" fill="oklch(0.16 0.012 40)" stroke="oklch(0.45 0.13 35)" />
          <circle cx="10" cy="9" r="3" fill="oklch(0.16 0.012 40)" stroke="oklch(0.45 0.13 35)" />
        </g>

        {/* labels */}
        <text x="60" y="40" fill="oklch(0.20 0.010 40)" fontFamily="serif" fontSize="14" fontStyle="italic">— BANDUNG —</text>
        <text x="60" y="60" fill="oklch(0.30 0.010 40)" fontFamily="monospace" fontSize="9">EST. 1810 · SCALE 1:5000</text>

        <text x="210" y="370" fill="oklch(0.30 0.010 40)" fontFamily="serif" fontSize="11" fontStyle="italic">Jl. Asia Afrika</text>
        <text x="560" y="170" fill="oklch(0.30 0.010 40)" fontFamily="serif" fontSize="11" fontStyle="italic">Jl. Braga</text>

        {/* compass */}
        <g transform="translate(720, 420)">
          <circle r="28" fill="none" stroke="oklch(0.20 0.010 40)" strokeWidth="1" />
          <path d="M 0 -22 L 5 0 L 0 22 L -5 0 Z" fill="oklch(0.45 0.13 35)" />
          <text x="0" y="-30" textAnchor="middle" fill="oklch(0.20 0.010 40)" fontSize="10" fontFamily="serif">N</text>
        </g>

        {/* villa marker - blinking */}
        <g transform="translate(420, 320)">
          <circle r="14" fill="oklch(0.45 0.13 35 / 0.3)" className="animate-blink" />
          <circle r="6" fill="oklch(0.55 0.20 25)" />
          <text x="20" y="5" fill="oklch(0.20 0.010 40)" fontFamily="serif" fontWeight="bold" fontSize="12">★ Villa Intan Heights</text>
        </g>

        {/* other markers */}
        {[
          { x: 100, y: 240, l: "Stasiun" },
          { x: 320, y: 380, l: "Pasar" },
          { x: 600, y: 380, l: "Gedung Sate" },
          { x: 580, y: 200, l: "Braga" },
        ].map((m) => (
          <g key={m.l} transform={`translate(${m.x},${m.y})`}>
            <circle r="5" fill="oklch(0.20 0.010 40)" />
            <text x="9" y="4" fill="oklch(0.30 0.010 40)" fontSize="10" fontFamily="serif">{m.l}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function Location() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="The Neighborhood"
        title="LOKASI &amp; SEKITAR"
        subtitle="Di jantung kota tua Bandung — tempat di mana stasiun bersejarah, kafe artisan, dan landmark heritage dalam satu peta."
        crumbs={[{ label: "Beranda", to: "/" }, { label: "Lokasi" }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <VintageMap />
        </div>
      </section>

      <section className="py-12 pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-baseline justify-between mb-10 flex-wrap gap-4">
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-wide">
              DALAM JANGKAUAN <span className="copper-text">KAKI</span>
            </h2>
            <div className="font-mono text-xs text-muted-foreground">06 destinasi terdekat</div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {nearby.map((n, i) => (
              <div key={n.name} className="bg-card p-8 hover:bg-muted transition-colors animate-fade-up" style={{ animationDelay: `${i * 0.06}s` }}>
                <div className="flex items-start justify-between mb-4">
                  <n.Icon className="text-copper" size={28} strokeWidth={1.5} />
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">#{String(i + 1).padStart(2, "0")}</div>
                </div>
                <h3 className="font-display text-xl font-bold mb-2 tracking-wide">{n.name}</h3>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-copper font-display tracking-widest">{n.dist}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-muted-foreground">{n.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
