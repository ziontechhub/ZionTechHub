import React from "react";
import { Link } from "react-router-dom";
import { PROGRAMS, GROUPS } from "./data/programs";
import { PACKAGES, COMPARE, fmtNgn } from "./data/packages";
import Mark from "./marks";

export function Img({ name, alt, w, h, sizes = "100vw", eager, className }) {
  const small = Math.min(480, w);
  return (
    <img className={className} src={`/img/${name}.webp`} srcSet={`/img/${name}-480.webp ${small}w, /img/${name}.webp ${w}w`} sizes={sizes}
      width={w} height={h} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" {...(eager ? { fetchpriority: "high" } : {})} />
  );
}
export function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb"><ol>
      <li><Link to="/">Home</Link></li>
      {items.map(([n, p], i) => <li key={n}>{p && i < items.length - 1 ? <Link to={p}>{n}</Link> : <span aria-current="page">{n}</span>}</li>)}
    </ol></nav>
  );
}
export function PageHead({ crumbs, title, lead, children, aside }) {
  return (
    <header className={"pagehead" + (aside ? " has-aside" : "")}><div className="wrap">
      <div><Crumbs items={crumbs} /><h1>{title}</h1>{lead && <p className="lead">{lead}</p>}{children}</div>
      {aside && <div className="pagehead-aside">{aside}</div>}
    </div></header>
  );
}
export function Faq({ items, title = "Questions people ask", id }) {
  return (
    <section className="section" id={id}><div className="wrap split">
      <h2>{title}</h2>
      <div className="faq">{items.map(([q, a]) => <details key={q}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}</div>
    </div></section>
  );
}
export function ProgramLedger({ heading: H = "h3" }) {
  return (
    <div className="ledger">
      {GROUPS.map((g) => (
        <section key={g} className="ledger-group">
          <H className="ledger-title">{g}</H>
          <ul>{PROGRAMS.filter((p) => p.group === g).map((p) => (
            <li key={p.slug}><Link to={"/" + p.slug}>
              <Mark name={p.mark} />
              <span className="ledger-name">{p.name}{p.isNew && <span className="new">New</span>}</span>
              <span className="ledger-short">{p.short}</span>
              <span className="ledger-tools">{p.tools.slice(0, 3).join(", ")}</span>
            </Link></li>
          ))}</ul>
        </section>
      ))}
    </div>
  );
}
export function PackageCards({ program, heading: H = "h3" }) {
  const q = program ? `&program=${program}` : "";
  return (
    <div className="packs">{PACKAGES.map((k) => (
      <article key={k.id} className={"pack pack-" + k.id}>
        <H>{k.name}</H>
        <p className="pack-line">{k.line}</p>
        <p className="price"><strong>${k.usd}</strong> <span>{fmtNgn(k.ngn)}</span></p>
        <ul className="ticks">{k.includes.map((x) => <li key={x}>{x}</li>)}</ul>
        <p className="pack-for"><b>Choose this if:</b> {k.forWho}</p>
        <Link className="btn" to={`/enroll?package=${k.id}${q}`}>Enroll in {k.id === "global" ? "Global Talent" : k.name}</Link>
        {k.id === "foryou" && <Link className="quiet" to="/for-you">How one-to-one training works</Link>}
      </article>
    ))}</div>
  );
}
export function CompareTable() {
  return (
    <div className="tablewrap" tabIndex="0" role="region" aria-label="Package comparison"><table>
      <caption>What each package includes</caption>
      <thead><tr><td></td>{PACKAGES.map((p) => <th scope="col" key={p.id}>{p.name}</th>)}</tr></thead>
      <tbody>
        <tr><th scope="row">Price</th>{PACKAGES.map((p) => <td key={p.id}>${p.usd} or {fmtNgn(p.ngn)}</td>)}</tr>
        {COMPARE.map(([r, ...c]) => <tr key={r}><th scope="row">{r}</th>{c.map((x, i) => <td key={i}>{x}</td>)}</tr>)}
      </tbody>
    </table></div>
  );
}
export function Quote({ t }) {
  return <figure className="quote"><blockquote><p>{t.quote}</p></blockquote><figcaption><b>{t.name}</b>{t.label}</figcaption></figure>;
}
export function Cta({ title, text, to = "/enroll", label = "Enroll in a program", children }) {
  return (
    <section className="cta"><div className="wrap"><h2>{title}</h2><div><p>{text}</p><Link className="btn btn-sun" to={to}>{label}</Link>{children}</div></div></section>
  );
}
export function Field({ label, name, hint, as = "input", children, ...rest }) {
  const Tag = as, id = "f-" + name;
  return (
    <div className="field"><label htmlFor={id}>{label}{!rest.required && <span className="opt"> (optional)</span>}</label>
      {hint && <p className="hint" id={id + "-h"}>{hint}</p>}
      <Tag id={id} name={name} aria-describedby={hint ? id + "-h" : undefined} {...rest}>{children}</Tag></div>
  );
}
export function Notice({ kind, children }) {
  return children ? <p className={"notice " + (kind || "")} role={kind === "error" ? "alert" : "status"}>{children}</p> : null;
}
