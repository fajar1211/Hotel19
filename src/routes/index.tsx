import { createFileRoute, Link } from "@tanstack/react-router";
import SiteLayout from "@/components/SiteLayout";
import heroImg from "@/assets/hero-villa.jpg";
import vibePipes from "@/assets/vibe-pipes.jpg";
import vibeLeather from "@/assets/vibe-leather.jpg";
import vibeShelf from "@/assets/vibe-shelf.jpg";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Villa Intan Heights — Loft Industrial Mewah" },
      { name: "description", content: "Penginapan loft industrial ultra-premium. Bata ekspos, besi tempa, kayu hangat. Nuansa Brooklyn di tengah kota." },
      { property: "og:title", content: "Villa Intan Heights — Loft Industrial Mewah" },
      { property: "og:description", content: "Penginapan loft industrial ultra-premium dengan bata ekspos dan aksen copper." },
    ],
  }),
  component: Home,
});

function DustParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <span
          key={i}
          className="dust-particle"
          style={{
            left: `${(i * 7) % 100}%`,
            bottom: 0,
            animationDuration: `${10 + (i % 5) * 3}s`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}
    </div>
  );
}

function PendantLamp({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute ${className}`}>
      <div className="w-px h-24 bg-border mx-auto" />
      <div className="animate-sway origin-top">
        <div className="w-px h-16 bg-charcoal mx-auto" />
        <div className="w-14 h-10 -mt-1 mx-auto rounded-b-full bg-gradient-to-b from-charcoal to-black border-x border-b border-copper/40 relative">
          <div className="absolute inset-x-2 -bottom-3 h-6 bg-copper/60 rounded-full blur-xl animate-flicker" />
          <div className="absolute inset-x-3 bottom-0 h-2 bg-copper rounded-full animate-flicker" />
        </div>
      </div>
    </div>
  );
}

function Home() {
  const vibes = [
    { img: vibePipes, title: "Pipa Tembaga Ekspos", note: "Estetika fungsional" },
    { img: vibeLeather, title: "Kulit & Kayu Tua", note: "Hangat & maskulin" },
    { img: vibeShelf, title: "Rak Besi Tempa", note: "Karakter brutalis" },
  ];

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden border-b border-border">
        <img src={heroImg} alt="Villa Intan Heights facade" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1280} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
        <DustParticles />
        <PendantLamp className="top-0 left-[15%] hidden md:block" />
        <PendantLamp className="top-0 right-[20%] hidden md:block" />

        <div className="relative mx-auto max-w-7xl px-6 py-32 w-full">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-3 text-xs font-display tracking-[0.4em] uppercase text-copper mb-6">
              <span className="w-8 h-px bg-copper" />
              Ultra Premium · Est. 2026
            </div>
            <h1 className="font-display text-6xl md:text-8xl font-bold leading-[0.95] tracking-wide">
              VILLA<br />
              <span className="copper-text">INTAN</span><br />
              HEIGHTS
            </h1>
            <p className="mt-8 text-lg md:text-xl text-foreground/80 max-w-xl leading-relaxed">
              Loft industrial yang ditempa dari bata merah, besi hitam, dan
              kayu tua — sebuah pelarian ke Brooklyn tanpa meninggalkan kota.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/lofts"
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-display tracking-widest uppercase text-sm border border-copper/40 hover:bg-brick/90 transition-all shadow-[var(--shadow-industrial)] rivets-corners"
              >
                <span className="rivet" style={{ top: 4, left: 4 }} />
                <span className="rivet" style={{ top: 4, right: 4 }} />
                <span className="rivet" style={{ bottom: 4, left: 4 }} />
                <span className="rivet" style={{ bottom: 4, right: 4 }} />
                Jelajahi Loft
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 border border-copper/50 text-copper font-display tracking-widest uppercase text-sm hover:bg-copper/10 transition-colors"
              >
                Pesan Sekarang
              </Link>
            </div>
          </div>
        </div>

        {/* horizontal steel beam at bottom */}
        <div className="absolute bottom-0 inset-x-0 h-3 bg-gradient-to-b from-charcoal to-black border-t border-copper/20" />
      </section>

      {/* VIBE SECTION */}
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl mb-16">
            <div className="text-xs font-display tracking-[0.4em] uppercase text-copper mb-4">— The Vibe</div>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-wide">
              KARAKTER YANG <span className="copper-text">TIDAK BISA DIPALSUKAN</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              Setiap detail di Intan Heights bukan dekorasi — ia berfungsi,
              ia menua dengan indah, ia bercerita.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {vibes.map((v, i) => (
              <div
                key={v.title}
                className="group relative overflow-hidden rounded-sm border border-border bg-card animate-fade-up"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={v.img}
                    alt={v.title}
                    loading="lazy"
                    width={1024}
                    height={1280}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <div className="text-xs font-display tracking-widest uppercase text-copper">{v.note}</div>
                  <div className="mt-1 font-display text-2xl font-bold">{v.title}</div>
                </div>
                {/* corner rivets */}
                <span className="absolute top-3 left-3 w-2 h-2 rounded-full bg-copper/60" />
                <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-copper/60" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE BAND */}
      <section className="relative py-20 brick-texture border-y-4 border-charcoal">
        <div className="absolute inset-0 bg-background/70" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <div className="font-display text-3xl md:text-5xl leading-tight tracking-wide">
            "Bata yang menua. Besi yang berkarat indah.<br />
            <span className="copper-text">Kayu yang menyimpan asap.</span>"
          </div>
          <div className="mt-6 text-xs font-display tracking-[0.4em] uppercase text-muted-foreground">
            — Filosofi Intan Heights
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
