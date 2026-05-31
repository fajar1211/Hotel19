import { Breadcrumb } from "./SiteLayout";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  crumbs: { label: string; to?: string }[];
}) {
  return (
    <>
      <Breadcrumb items={crumbs} />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 brick-texture opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
          {eyebrow && (
            <div className="text-xs font-display tracking-[0.4em] uppercase text-copper mb-4 animate-fade-up">
              {eyebrow}
            </div>
          )}
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-wide animate-fade-up" style={{ animationDelay: "0.1s" }}>
            {title.split(" ").map((w, i) => (
              <span key={i} className={i === 1 ? "copper-text" : ""}>{w}{" "}</span>
            ))}
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed animate-fade-up" style={{ animationDelay: "0.2s" }}>
              {subtitle}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
