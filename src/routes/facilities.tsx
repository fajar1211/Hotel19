import { createFileRoute } from "@tanstack/react-router";
import SiteLayout from "@/components/SiteLayout";
import PageHeader from "@/components/PageHeader";
import { Waves, Wine, Dumbbell, Gamepad2, Car, Coffee } from "lucide-react";

export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [
      { title: "Fasilitas — Villa Intan Heights" },
      { name: "description", content: "Kolam indoor industrial, rooftop bar, gym, game room, parkir luas, dan kafe — semua dengan estetika loft." },
      { property: "og:title", content: "Fasilitas — Villa Intan Heights" },
      { property: "og:description", content: "Fasilitas premium bergaya loft industrial." },
    ],
  }),
  component: Facilities,
});

function Gear({ teeth = 8, size = 80 }: { teeth?: number; size?: number }) {
  const points = Array.from({ length: teeth }).map((_, i) => {
    const angle = (i / teeth) * 360;
    return (
      <rect
        key={i}
        x={size / 2 - 4}
        y={2}
        width={8}
        height={10}
        fill="currentColor"
        transform={`rotate(${angle} ${size / 2} ${size / 2})`}
      />
    );
  });
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="text-copper">
      {points}
      <circle cx={size / 2} cy={size / 2} r={size / 2 - 10} fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx={size / 2} cy={size / 2} r={size / 6} fill="currentColor" />
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const r = size / 3;
        return <circle key={i} cx={size / 2 + Math.cos(angle) * r} cy={size / 2 + Math.sin(angle) * r} r="3" fill="oklch(0.16 0.012 40)" />;
      })}
    </svg>
  );
}

const facilities = [
  { Icon: Waves, title: "Kolam Indoor Industrial", desc: "Kolam 25m di bawah balok besi ekspos dengan lampu gantung warm.", spec: "25 × 8 m" },
  { Icon: Wine, title: "Rooftop Bar & Lounge", desc: "Bar tembaga di atap dengan string light Edison dan vista kota.", spec: "Buka 17:00 – 01:00" },
  { Icon: Dumbbell, title: "Gym Workshop", desc: "Peralatan vintage hitam — barbel, kettlebell, rig besi tempa.", spec: "24 / 7 Akses" },
  { Icon: Gamepad2, title: "Game Room", desc: "Meja biliar kulit, dartboard, pinball jadul, jukebox kayu.", spec: "12 Permainan" },
  { Icon: Car, title: "Parkir Tertutup", desc: "Garasi bata ekspos dengan EV charger dan valet 24 jam.", spec: "40 Slot" },
  { Icon: Coffee, title: "Kafe Tembaga", desc: "Espresso bar dengan mesin La Marzocco vintage dan roastery sendiri.", spec: "06:00 – 22:00" },
];

function Facilities() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Engineering Excellence"
        title="FASILITAS PREMIUM"
        subtitle="Setiap fasilitas dirancang seperti mesin presisi — fungsional, indah, dibuat untuk bertahan."
        crumbs={[{ label: "Beranda", to: "/" }, { label: "Fasilitas" }]}
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((f, i) => (
              <div
                key={f.title}
                className="group relative bg-card border border-border p-8 hover:border-copper/60 transition-all duration-500 animate-fade-up overflow-hidden"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {/* decorative gear in corner */}
                <div className="absolute -top-6 -right-6 opacity-20 animate-spin-slow group-hover:animate-spin-fast">
                  <Gear size={120} />
                </div>

                <div className="relative">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="animate-spin-slow group-hover:animate-spin-fast">
                      <Gear size={48} teeth={10} />
                    </div>
                    <f.Icon className="text-copper" size={32} strokeWidth={1.5} />
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-wide mb-3">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">{f.desc}</p>

                  <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Spec</span>
                    <span className="font-display text-sm tracking-widest text-copper">{f.spec}</span>
                  </div>
                </div>

                {/* rivets */}
                <span className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-copper/40" />
                <span className="absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full bg-copper/40" />
                <span className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-copper/40" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
