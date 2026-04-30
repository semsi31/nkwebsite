type AboutHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
};

export function AboutHero({ eyebrow, title, subtitle }: AboutHeroProps) {
  return (
    <header className="rounded-[32px] border border-slate-100 bg-white/80 p-6 shadow-sm md:p-10">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-700">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{title}</h1>
      {subtitle ? (
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{subtitle}</p>
      ) : null}
    </header>
  );
}
