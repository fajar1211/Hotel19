import { createFileRoute } from "@tanstack/react-router";
import SiteLayout from "@/components/SiteLayout";
import PageHeader from "@/components/PageHeader";
import { useState, useRef } from "react";
import loft1 from "@/assets/loft-1.jpg";
import loft2 from "@/assets/loft-2.jpg";
import loft3 from "@/assets/loft-3.jpg";
import loft4 from "@/assets/loft-4.jpg";

export const Route = createFileRoute("/lofts")({
  head: () => ({
    meta: [
      { title: "Loft Kami — Villa Intan Heights" },
      { name: "description", content: "Empat tipe loft industrial: dari studio mezzanine hingga penthouse rooftop dengan bata ekspos dan kayu hangat." },
      { property: "og:title", content: "Loft Kami — Villa Intan Heights" },
      { property: "og:description", content: "Empat tipe loft industrial ultra-premium." },
    ],
  }),
  component: Lofts,
});

const lofts = [
  { img: loft1, name: "The Mezzanine", size: "65 m²", beds: "1 King · 2 Tamu", price: "Rp 2,8 jt/malam", code: "L-01", tag: "Best Seller" },
  { img: loft2, name: "The Foundry", size: "120 m²", beds: "2 King · 4 Tamu", price: "Rp 4,5 jt/malam", code: "L-02", tag: "Dua Lantai" },
  { img: loft3, name: "The Boiler Suite", size: "85 m²", beds: "1 King · 2 Tamu", price: "Rp 3,4 jt/malam", code: "L-03", tag: "Spa Privat" },
  { img: loft4, name: "The Workshop", size: "150 m²", beds: "3 Kamar · 6 Tamu", price: "Rp 6,2 jt/malam", code: "L-04", tag: "Penthouse" },
];

function Sparks({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <>
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return (
          <span
            key={i}
            className="spark"
            style={
              {
                left: "50%",
                top: "50%",
                "--tx": `${Math.cos(angle) * 60}px`,
                "--ty": `${Math.sin(angle) * 60}px`,
                animation: `spark 0.6s ease-out forwards`,
                animationDelay: `${i * 0.02}s`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </>
  );
}

function LoftCard({ loft, index }: { loft: typeof lofts[number]; index: number }) {
  const [sparking, setSparking] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fireSparks = () => {
    if (timer.current) clearTimeout(timer.current);
    setSparking(false);
    requestAnimationFrame(() => setSparking(true));
    timer.current = setTimeout(() => setSparking(false), 800);
  };

  return (
    <div
      className={`group relative bg-card border border-border overflow-hidden animate-fade-up ${
        index % 2 === 0 ? "md:translate-y-0" : "md:translate-y-12"
      }`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={loft.img} alt={loft.name} loading="lazy" width={1280} height={1024} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
        <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* blueprint overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" viewBox="0 0 400 300" preserveAspectRatio="none">
          <g stroke="oklch(0.68 0.14 55)" strokeWidth="1" fill="none">
            <rect className="blueprint-line" x="40" y="40" width="320" height="220" />
            <line className="blueprint-line" x1="40" y1="140" x2="360" y2="140" />
            <line className="blueprint-line" x1="200" y1="40" x2="200" y2="260" />
            <rect className="blueprint-line" x="60" y="60" width="120" height="60" />
            <rect className="blueprint-line" x="220" y="60" width="120" height="60" />
            <rect className="blueprint-line" x="60" y="160" width="280" height="80" />
            <circle className="blueprint-line" cx="200" cy="200" r="15" strokeDasharray="100" />
            <text x="50" y="35" fill="oklch(0.68 0.14 55)" fontSize="9" fontFamily="monospace">{loft.code} · {loft.size}</text>
            <text x="350" y="280" fill="oklch(0.68 0.14 55)" fontSize="8" fontFamily="monospace" textAnchor="end">SCALE 1:50</text>
          </g>
        </svg>

        <div className="absolute top-4 left-4 px-3 py-1 text-[10px] font-display tracking-widest uppercase bg-charcoal/90 border border-copper/40 text-copper">
          {loft.tag}
        </div>
        <div className="absolute top-4 right-4 font-mono text-xs text-copper bg-charcoal/80 px-2 py-1 border border-copper/30">
          {loft.code}
        </div>
      </div>

      {/* content */}
      <div className="p-6 md:p-8 metal-plate border-t border-copper/20">
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <h3 className="font-display text-2xl md:text-3xl font-bold tracking-wide">{loft.name}</h3>
          <div className="font-mono text-xs text-muted-foreground">{loft.size}</div>
        </div>
        <div className="text-sm text-muted-foreground mb-5">{loft.beds}</div>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="copper-text font-display text-xl font-bold">{loft.price}</div>
          <button
            onClick={fireSparks}
            className="relative inline-flex items-center gap-2 px-5 py-2.5 bg-charcoal border border-copper/50 text-copper text-xs font-display tracking-widest uppercase hover:bg-copper/10 transition-colors overflow-visible"
          >
            <span className="relative">
              Virtual Tour
              <Sparks show={sparking} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Lofts() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="The Collection"
        title="LOFT KAMI"
        subtitle="Empat ruang yang ditempa dengan tangan — masing-masing dengan denah dan karakternya sendiri. Klik 'Virtual Tour' untuk membuka cetak biru."
        crumbs={[{ label: "Beranda", to: "/" }, { label: "Loft" }]}
      />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-8 md:gap-10">
            {lofts.map((l, i) => (
              <LoftCard key={l.code} loft={l} index={i} />
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
