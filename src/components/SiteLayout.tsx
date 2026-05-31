import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { to: "/", label: "Beranda" },
  { to: "/lofts", label: "Loft" },
  { to: "/facilities", label: "Fasilitas" },
  { to: "/gallery", label: "Galeri" },
  { to: "/location", label: "Lokasi" },
  { to: "/contact", label: "Kontak" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 metal-plate border-b border-border/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-sm metal-plate flex items-center justify-center border border-copper/40">
            <span className="font-display font-bold text-copper text-lg leading-none">VI</span>
          </div>
          <div className="font-display tracking-widest">
            <div className="text-xs text-muted-foreground uppercase">Villa</div>
            <div className="text-sm font-bold text-foreground -mt-0.5">INTAN HEIGHTS</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-accent border-accent" }}
              inactiveProps={{ className: "text-foreground/80 border-transparent hover:text-accent hover:border-accent/40" }}
              className="px-4 py-2 text-xs font-display tracking-[0.2em] uppercase border-b-2 transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <button className="md:hidden text-foreground p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-border bg-card">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 text-sm font-display tracking-widest uppercase border-b border-border/50 text-foreground hover:bg-muted hover:text-accent"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <div className="border-b border-border bg-charcoal/60">
      <div className="mx-auto max-w-7xl px-6 py-3 text-xs font-display tracking-widest uppercase text-muted-foreground">
        {items.map((it, i) => (
          <span key={i}>
            {it.to ? (
              <Link to={it.to} className="hover:text-accent transition-colors">{it.label}</Link>
            ) : (
              <span className="text-accent">{it.label}</span>
            )}
            {i < items.length - 1 && <span className="mx-3 text-border">&gt;</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t-2 border-copper/30 metal-plate">
      <div className="mx-auto max-w-7xl px-6 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="font-display text-3xl font-bold tracking-wider">
            VILLA <span className="copper-text">INTAN</span> HEIGHTS
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-md leading-relaxed">
            Loft industrial mewah di jantung kota. Bata ekspos, besi tempa,
            kayu hangat — pengalaman menginap layaknya tinggal di studio
            seniman Brooklyn.
          </p>
          <div className="mt-6 flex gap-3">
            {["IG", "FB", "TW"].map((s) => (
              <div key={s} className="w-10 h-10 rounded-sm metal-plate flex items-center justify-center text-xs font-display tracking-wider text-copper border border-copper/30 hover:border-copper transition-colors cursor-pointer">
                {s}
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-sm uppercase tracking-widest text-copper mb-4">Navigasi</h4>
          <ul className="space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-foreground/70 hover:text-accent transition-colors">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm uppercase tracking-widest text-copper mb-4">Kontak</h4>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li>Jl. Industri No. 17</li>
            <li>Bandung, Jawa Barat</li>
            <li className="pt-2 text-copper">+62 812 3456 7890</li>
            <li>stay@intanheights.id</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/50 py-5 text-center text-xs text-muted-foreground font-display tracking-widest uppercase">
        © 2026 Villa Intan Heights — Forged in Brick & Steel
      </div>
    </footer>
  );
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
