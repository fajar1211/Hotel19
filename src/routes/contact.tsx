import { createFileRoute } from "@tanstack/react-router";
import SiteLayout from "@/components/SiteLayout";
import PageHeader from "@/components/PageHeader";
import { useEffect, useState } from "react";
import { Phone, Check } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Kontak & Harga — Villa Intan Heights" },
      { name: "description", content: "Tarif loft, formulir booking, dan kontak Villa Intan Heights. WhatsApp 24/7." },
      { property: "og:title", content: "Kontak & Harga — Villa Intan Heights" },
      { property: "og:description", content: "Harga transparan dan booking mudah." },
    ],
  }),
  component: Contact,
});

const tiers = [
  { name: "The Mezzanine", code: "L-01", price: "2,800,000", incl: ["1 King Bed", "Sarapan untuk 2", "Akses kolam & gym", "WiFi 1 Gbps"] },
  { name: "The Foundry", code: "L-02", price: "4,500,000", incl: ["2 Lantai · 4 Tamu", "Sarapan untuk 4", "Rooftop bar credit", "Late checkout"], featured: true },
  { name: "The Boiler Suite", code: "L-03", price: "3,400,000", incl: ["Spa privat", "Bath butler", "Sarapan untuk 2", "Aromatherapy set"] },
  { name: "The Workshop", code: "L-04", price: "6,200,000", incl: ["3 Kamar · 6 Tamu", "Chef privat tersedia", "Wine cellar access", "Airport pickup"] },
];

function Typewriter({ text, delay = 0 }: { text: string; delay?: number }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  if (!show) return <span className="font-mono opacity-30">{text}</span>;
  return <span className="font-mono typewriter">{text}</span>;
}

function Contact() {
  const [stamped, setStamped] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStamped(true);
    setTimeout(() => setStamped(false), 2000);
  };

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Reservations Desk"
        title="KONTAK HARGA"
        subtitle="Tarif tertulis seperti mesin tik kantor pos lama — jujur, hitam di atas putih. Pesan langsung atau lewat WhatsApp."
        crumbs={[{ label: "Beranda", to: "/" }, { label: "Kontak" }]}
      />

      {/* PRICING */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <div className="font-mono text-xs uppercase tracking-widest text-copper">// Tarif per malam · termasuk pajak</div>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-wide mt-2">DAFTAR <span className="copper-text">HARGA</span></h2>
          </div>

          <div className="bg-card border-2 border-charcoal rivets-corners overflow-x-auto">
            <span className="rivet" style={{ top: 6, left: 6 }} />
            <span className="rivet" style={{ top: 6, right: 6 }} />
            <span className="rivet" style={{ bottom: 6, left: 6 }} />
            <span className="rivet" style={{ bottom: 6, right: 6 }} />

            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b-2 border-copper/40 metal-plate">
                  <th className="text-left p-5 font-mono text-xs uppercase tracking-widest text-copper">Kode</th>
                  <th className="text-left p-5 font-mono text-xs uppercase tracking-widest text-copper">Tipe Loft</th>
                  <th className="text-left p-5 font-mono text-xs uppercase tracking-widest text-copper">Termasuk</th>
                  <th className="text-right p-5 font-mono text-xs uppercase tracking-widest text-copper">Tarif (IDR)</th>
                </tr>
              </thead>
              <tbody>
                {tiers.map((t, i) => (
                  <tr key={t.code} className={`border-b border-border last:border-0 ${t.featured ? "bg-copper/5" : ""}`}>
                    <td className="p-5 align-top">
                      <div className="font-mono text-sm text-copper">{t.code}</div>
                    </td>
                    <td className="p-5 align-top">
                      <div className="font-display text-xl font-bold tracking-wide">{t.name}</div>
                      {t.featured && <div className="mt-1 inline-block px-2 py-0.5 text-[9px] font-display tracking-widest uppercase bg-copper text-charcoal">Best Seller</div>}
                    </td>
                    <td className="p-5 align-top">
                      <ul className="space-y-1.5">
                        {t.incl.map((s, j) => (
                          <li key={s} className="flex items-center gap-2 text-sm text-foreground/80">
                            <Check size={14} className="text-copper flex-shrink-0" />
                            <Typewriter text={s} delay={i * 200 + j * 80} />
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-5 align-top text-right">
                      <div className="font-mono text-xs text-muted-foreground">Rp</div>
                      <div className="font-display text-2xl font-bold copper-text">{t.price}</div>
                      <div className="font-mono text-[10px] text-muted-foreground mt-1">/ malam</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section className="py-20 pb-32">
        <div className="mx-auto max-w-5xl px-6 grid md:grid-cols-5 gap-10">
          <div className="md:col-span-2">
            <div className="font-mono text-xs uppercase tracking-widest text-copper">// Formulir reservasi</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-wide mt-2 mb-6">PESAN <span className="copper-text">SEKARANG</span></h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Tim concierge kami akan merespons dalam 1 jam pada jam kerja
              (09:00–22:00 WIB). Untuk kebutuhan mendesak, hubungi WhatsApp.
            </p>
            <div className="metal-plate border border-copper/40 p-5">
              <div className="font-mono text-xs uppercase tracking-widest text-copper mb-2">Reservasi langsung</div>
              <div className="font-display text-2xl tracking-wider">+62 812 3456 7890</div>
              <div className="font-mono text-xs text-muted-foreground mt-1">stay@intanheights.id</div>
            </div>
          </div>

          <form onSubmit={submit} className="md:col-span-3 bg-card border border-border p-8 space-y-5 rivets-corners relative">
            <span className="rivet" style={{ top: 6, left: 6 }} />
            <span className="rivet" style={{ top: 6, right: 6 }} />
            <span className="rivet" style={{ bottom: 6, left: 6 }} />
            <span className="rivet" style={{ bottom: 6, right: 6 }} />

            {(["Nama Lengkap", "Email", "Nomor WhatsApp"] as const).map((label) => (
              <div key={label}>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-copper mb-2">{label}</label>
                <input type="text" required className="w-full bg-charcoal border border-border focus:border-copper outline-none px-4 py-3 font-body text-sm transition-colors" />
              </div>
            ))}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-copper mb-2">Check-in</label>
                <input type="date" required className="w-full bg-charcoal border border-border focus:border-copper outline-none px-4 py-3 font-body text-sm transition-colors" />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-copper mb-2">Check-out</label>
                <input type="date" required className="w-full bg-charcoal border border-border focus:border-copper outline-none px-4 py-3 font-body text-sm transition-colors" />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-widest text-copper mb-2">Pilih Loft</label>
              <select className="w-full bg-charcoal border border-border focus:border-copper outline-none px-4 py-3 font-body text-sm transition-colors">
                {tiers.map((t) => <option key={t.code}>{t.code} — {t.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-widest text-copper mb-2">Catatan</label>
              <textarea rows={3} className="w-full bg-charcoal border border-border focus:border-copper outline-none px-4 py-3 font-body text-sm transition-colors resize-none" />
            </div>

            <button
              type="submit"
              className={`stamp-press relative w-full bg-primary text-primary-foreground py-4 font-display tracking-[0.3em] uppercase text-sm border-2 border-copper/40 hover:bg-brick/90 transition-colors shadow-[var(--shadow-industrial)] ${stamped ? "bg-copper text-charcoal border-copper" : ""}`}
            >
              {stamped ? "✓ TERKIRIM · BOOKED" : "STEMPEL — KIRIM BOOKING"}
            </button>
          </form>
        </div>
      </section>

      {/* WhatsApp float */}
      <a
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noopener"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full metal-plate border-2 border-copper/60 flex items-center justify-center shadow-[var(--shadow-copper-glow)] hover:scale-110 transition-transform group"
        aria-label="WhatsApp"
      >
        <Phone className="text-copper animate-phone-ring" size={26} strokeWidth={2} />
      </a>
    </SiteLayout>
  );
}
