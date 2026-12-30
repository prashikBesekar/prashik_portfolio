import { useState } from "react";
import { resumes } from "../data";

export default function Resume() {
  const [role, setRole] = useState("fullstack");
  const file = `/resumes/${role}.pdf`;

  return (
    <section>
      <h1 className="text-3xl font-bold">Resume</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {Object.entries(resumes).map(([key, label]) => (
          <button key={key} onClick={() => setRole(key)}
            className={`rounded-full border px-4 py-1 ${role === key ? "bg-blue-700 text-white" : ""}`}>{label}</button>
        ))}
      </div>
      <p className="mt-4 flex gap-4 text-blue-700"><a href={file} target="_blank">Open</a><a href={file} download>Download</a></p>
      <iframe src={file} title="Resume preview" className="mt-4 h-[75vh] w-full rounded-lg border" />
    </section>
  );
}