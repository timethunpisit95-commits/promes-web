export function Section({
  id, title, intro, children, tone = "base",
}: {
  id?: string; title?: React.ReactNode; intro?: React.ReactNode; children: React.ReactNode; tone?: "base" | "soft";
}) {
  return (
    <section id={id} className={tone === "soft" ? "border-y border-line bg-surface py-16 sm:py-20" : "py-16 sm:py-20"}>
      <div className="container-x">
        {title && <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>}
        {intro && <p className="mt-3 max-w-3xl text-lg text-muted">{intro}</p>}
        <div className={title || intro ? "mt-10" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function PageHeader({ title, intro, top, actions }: {
  title: React.ReactNode; intro?: React.ReactNode; top?: React.ReactNode; actions?: React.ReactNode;
}) {
  return (
    <header className="grid-bg border-b border-line py-14 sm:py-20">
      <div className="container-x">
        {top}
        <h1 className="text-3xl font-bold leading-tight text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-3xl text-lg text-muted">{intro}</p>}
        {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </header>
  );
}
