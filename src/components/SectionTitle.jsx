export default function SectionTitle({ label, title, accent }) {
  return (
    <div className="mb-8">
      <p className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
        <span className="h-1 w-5 rounded bg-accent" />{label}
      </p>
      <h2 className="mt-1 text-3xl font-extrabold sm:text-4xl">
        {title} <span className="text-accent">{accent}</span>
      </h2>
    </div>
  );
}