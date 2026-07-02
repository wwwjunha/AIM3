type ConceptCardProps = {
  title: string;
  description: string;
};

export function ConceptCard({ title, description }: ConceptCardProps) {
  return (
    <article className="rounded-3xl border border-slategold/20 bg-black/25 p-5">
      <p className="text-sm uppercase tracking-[0.25em] text-goldsoft/70">{title}</p>
      <p className="mt-3 text-sm leading-6 text-white/78">{description}</p>
    </article>
  );
}
