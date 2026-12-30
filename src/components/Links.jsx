import { links } from "../data";

export default function Links() {
  return (
    <>
      <h2 className="text-2xl font-semibold">Find me</h2>
      <div className="mt-4 flex flex-wrap gap-5">
        {Object.entries(links).map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer" className="text-blue-700 underline">{name}</a>
        ))}
      </div>
    </>
  );
}