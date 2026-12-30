"use client";

import { useState, type CSSProperties } from "react";

/** A joke in code: it types itself out, and Run shows the punchline. */
export default function Snippet({ code, output }: { code: string[]; output: string }) {
  const [ran, setRan] = useState(false);
  // Each line starts when the one above has finished: 28ms a letter.
  const starts = code.map((_, i) => code.slice(0, i).join("").length * 28 + 150);

  return (
    <div className="snippet">
      <pre><code>{code.map((line, i) => (
        <span key={line} style={{ "--n": line.length, "--wait": `${starts[i]}ms` } as CSSProperties}>{line}{"\n"}</span>
      ))}</code></pre>
      <div className="run">
        <button type="button" onClick={() => setRan(true)} disabled={ran}>{ran ? "Done" : "Run"}</button>
        <p role="status">{ran && <span>{output}</span>}</p>
      </div>
    </div>
  );
}
