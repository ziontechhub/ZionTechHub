import React from "react";
import { Link } from "react-router-dom";
export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function inline(text) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean).map((t, i) => {
    if (t.startsWith("**")) return <strong key={i}>{t.slice(2, -2)}</strong>;
    if (/^\*[^*]/.test(t)) return <em key={i}>{t.slice(1, -1)}</em>;
    const m = t.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return m[2].startsWith("/") ? <Link key={i} to={m[2]}>{m[1]}</Link> : <a key={i} href={m[2]}>{m[1]}</a>;
    return t;
  });
}
export const headings = (body) => [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
export function Markdown({ body }) {
  return body.split(/\n\n+/).map((b, i) => {
    if (b.startsWith("### ")) return <h3 key={i}>{b.slice(4)}</h3>;
    if (b.startsWith("## ")) return <h2 key={i} id={slugify(b.slice(3))}>{b.slice(3)}</h2>;
    if (b.startsWith("- ")) return <ul key={i}>{b.split("\n").map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>;
    return <p key={i}>{inline(b)}</p>;
  });
}
