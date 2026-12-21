import Link from "next/link";

export function Hero({
  eyebrow, title, subtitle, primary, secondary,
}: {
  eyebrow?: string; title: string; subtitle: string;
  primary: { label: string; href: string }; secondary: { label: string; href: string };
}) {
  return (
    <section className="grid-bg border-b border-line">
      <div className="container-x py-20 sm:py-28">
        {eyebrow && (
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-card px-4 py-1.5 text-sm text-ink">
            <span aria-hidden className="size-2 rounded-full bg-accent" />
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-4xl text-4xl font-bold leading-tight text-white sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg text-muted sm:text-xl">{subtitle}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href={primary.href} className="btn-primary">{primary.label}</Link>
          <Link href={secondary.href} className="btn-ghost">{secondary.label}</Link>
        </div>
      </div>
    </section>
  );
}
