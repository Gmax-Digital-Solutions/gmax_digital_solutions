export default function CaseStudiesPage() {
  return (
    <section className="p-12 space-y-10 bg-background text-on-surface">
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase text-primary tracking-wide">
          Case Studies
        </span>
        <h2 className="text-4xl font-bold tracking-tight">
          No case studies yet
        </h2>
        <p className="text-stone-500 max-w-xl">
          We publish case studies here once real client work is complete and
          the client has given permission to share it. Nothing is shown until
          both are true.
        </p>
      </div>
    </section>
  );
}
