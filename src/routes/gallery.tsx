import { createFileRoute } from "@tanstack/react-router";
import SiteLayout from "@/components/SiteLayout";
import PageHeader from "@/components/PageHeader";
import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import l1 from "@/assets/loft-1.jpg";
import l2 from "@/assets/loft-2.jpg";
import l4 from "@/assets/loft-4.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Galeri — Villa Intan Heights" },
      { name: "description", content: "Galeri foto interior, eksterior, dan detail arsitektur loft industrial Villa Intan Heights." },
      { property: "og:title", content: "Galeri — Villa Intan Heights" },
      { property: "og:description", content: "Galeri lengkap loft industrial mewah." },
    ],
  }),
  component: Gallery,
});

const photos = [
  { src: g1, cat: "Fasilitas", title: "Kolam Indoor" },
  { src: l2, cat: "Interior", title: "Mezzanine Living" },
  { src: g4, cat: "Eksterior", title: "Fasad Malam" },
  { src: l1, cat: "Interior", title: "Master Bedroom" },
  { src: g3, cat: "Detail", title: "Pipa Tembaga" },
  { src: g2, cat: "Fasilitas", title: "Rooftop Bar" },
  { src: l4, cat: "Interior", title: "Workshop Kitchen" },
];
const categories = ["Semua", "Interior", "Eksterior", "Detail"] as const;

function Gallery() {
  const [filter, setFilter] = useState<typeof categories[number]>("Semua");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [sliderIdx, setSliderIdx] = useState(0);

  const filtered = photos.filter((p) => filter === "Semua" || p.cat === filter);
  const featured = photos.slice(0, 4);

  const next = () => setSliderIdx((i) => (i + 1) % featured.length);
  const prev = () => setSliderIdx((i) => (i - 1 + featured.length) % featured.length);

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Visual Archive"
        title="GALERI KAMI"
        subtitle="Setiap bingkai adalah dokumentasi arsitektur — bata, besi, kayu, dan cahaya yang bekerja sama."
        crumbs={[{ label: "Beranda", to: "/" }, { label: "Galeri" }]}
      />

      {/* SLIDER */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative aspect-[16/9] bg-card overflow-hidden border-2 border-charcoal rivets-corners">
            <span className="rivet" style={{ top: 6, left: 6 }} />
            <span className="rivet" style={{ top: 6, right: 6 }} />
            <span className="rivet" style={{ bottom: 6, left: 6 }} />
            <span className="rivet" style={{ bottom: 6, right: 6 }} />

            {/* steel frame */}
            <div className="absolute inset-3 border border-copper/40 z-10 pointer-events-none" />

            <img
              key={sliderIdx}
              src={featured[sliderIdx].src}
              alt={featured[sliderIdx].title}
              loading="lazy"
              width={1600}
              height={900}
              className="absolute inset-0 w-full h-full object-cover animate-shutter"
            />

            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-background to-transparent z-20">
              <div className="text-xs font-display tracking-widest uppercase text-copper">{featured[sliderIdx].cat}</div>
              <div className="font-display text-3xl font-bold">{featured[sliderIdx].title}</div>
            </div>

            <button onClick={prev} className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 metal-plate border border-copper/40 flex items-center justify-center text-copper hover:bg-copper/10">
              <ChevronLeft />
            </button>
            <button onClick={next} className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 metal-plate border border-copper/40 flex items-center justify-center text-copper hover:bg-copper/10">
              <ChevronRight />
            </button>

            <div className="absolute top-6 right-6 z-20 font-mono text-xs text-copper bg-charcoal/80 px-3 py-1.5 border border-copper/30">
              {String(sliderIdx + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
            </div>
          </div>
        </div>
      </section>

      {/* FILTER + GRID */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-5 py-2 text-xs font-display tracking-widest uppercase border transition-all ${
                  filter === c
                    ? "bg-primary text-primary-foreground border-copper"
                    : "border-border text-muted-foreground hover:border-copper hover:text-copper"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {filtered.map((p, i) => (
              <button
                key={p.src + i}
                onClick={() => setLightbox(photos.indexOf(p))}
                className="group relative aspect-square overflow-hidden border border-border bg-card hover:border-copper/60 transition-all animate-fade-up"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <img src={p.src} alt={p.title} loading="lazy" width={800} height={800} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s]" />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors" />
                <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform bg-gradient-to-t from-background to-transparent">
                  <div className="text-[10px] font-display tracking-widest uppercase text-copper">{p.cat}</div>
                  <div className="font-display text-sm font-bold">{p.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center p-6 animate-shutter" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 right-6 text-copper p-2 metal-plate border border-copper/40" onClick={() => setLightbox(null)}>
            <X />
          </button>
          <img src={photos[lightbox].src} alt={photos[lightbox].title} className="max-w-full max-h-full object-contain border-2 border-copper/40" />
        </div>
      )}
    </SiteLayout>
  );
}
