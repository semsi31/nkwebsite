type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export function PageHeader({ eyebrow, title, description, className = "" }: PageHeaderProps) {
  return (
    <div className={`mb-6 ${className}`}>
      <p className="text-xs font-bold uppercase tracking-wide text-cyan-700">{eyebrow}</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 md:text-3xl">{title}</h1>
      {description ? <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">{description}</p> : null}
    </div>
  );
}
