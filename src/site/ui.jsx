import React from "react";
import { Link } from "react-router-dom";
import { PROGRAMS } from "./data/programs";
import { PACKAGES, COMPARE, fmtNgn } from "./data/packages";
import { student } from "./data/students";
import Mark from "./marks";

// Two-tone headline: colours the part of the text given in `hl`.
export function Tone({ children: t, hl }) {
  const i = hl ? t.indexOf(hl) : -1;
  return i < 0 ? t : <>{t.slice(0, i)}<span className="tone">{hl}</span>{t.slice(i + hl.length)}</>;
}
export const Face = ({ id, name, size }) => <img className="face" src={`/img/face-${id}.webp`} width={size} height={size} alt={name} loading="lazy" decoding="async" />;
export const Flag = ({ code, country = "", size = 24 }) => <img className="flag" src={`/img/flags/${code}.svg`} width={size} height={size} alt={country && country + " flag"} />;
export function ClassWindow({ board, title, note }) {
  return (
    <div className="call">
      <div className="call-board"><p><b>{title}</b><span>{note}</span></p>{board}</div>
      <ul className="call-faces"><li><Face id="godsent" name="" size={72} /><span>Godsent</span></li>
        {["martha", "samuel", "aphiwe"].map((k) => { const s = student(k); return <li key={k}><Flag code={s.flag} country={s.country} /><Face id={k} name="" size={72} /><span>{s.name.replace("Miss ", "").split(" ")[0]}</span></li>; })}</ul>
    </div>
  );
}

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
export function PageHead({ crumbs, title, hl, lead, children, aside }) {
  return (
    <header className={"pagehead" + (aside ? " has-aside" : "")}><div className="wrap">
      <div><Crumbs items={crumbs} /><h1><Tone hl={hl}>{title}</Tone></h1>{lead && <p className="lead">{lead}</p>}{children}</div>
      {aside && <div className="pagehead-aside">{aside}</div>}
    </div></header>
  );
}
export function Faq({ items, title = "Questions people ask", id }) {
  return (
    <section className="section" id={id}><div className="wrap split">
      <h2>{title}</h2>
      <div className="faq">{items.map(([q, a, links]) => <details key={q}><summary><h3>{q}</h3></summary><p>{a}</p>{links && <ul className="faqlinks">{links.map(([t, to]) => <li key={to}><a href={to}>{t}</a></li>)}</ul>}</details>)}</div>
    </div></section>
  );
}
export function ProgramCards({ heading: H = "h3", tools }) {
  return (
    <ul className="programs">{PROGRAMS.map((p) => (
      <li key={p.slug}><Link to={"/" + p.slug}>
        <span className="programs-top"><H>{p.name}</H>{p.isNew && <span className="new">New</span>}</span>
        <span>{p.brief}</span>
        {tools && <span className="programs-tools">{p.tools.slice(0, 3).join(", ")}</span>}
      </Link></li>
    ))}</ul>
  );
}
export function PackageCards({ program, heading: H = "h3" }) {
  const q = program ? `&program=${program}` : "";
  return (
    <div className="packs">{PACKAGES.map((k) => (
      <article key={k.id} className={"pack pack-" + k.id}>
        <div><H>{k.name}</H><p className="pack-line">{k.tag}</p></div>
        <p className="price"><strong>${k.usd}</strong> <span>{fmtNgn(k.ngn)}</span></p>
        <ul className="ticks">{k.brief.map((x) => <li key={x}>{x}</li>)}</ul>
        <Link className="btn" to={`/enroll?package=${k.id}${q}`}>Enroll in {k.id === "global" ? "Global Talent" : k.name}</Link>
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
  return <figure className="quote"><blockquote><p>“{t.quote}”</p></blockquote><figcaption>{t.face && <Face id={t.face} name="" size={52} />}<span><b>{t.name}</b>{t.label}</span></figcaption></figure>;
}
export function Cta({ title, text, to = "/enroll", label = "Enroll now", children }) {
  return (
    <section className="cta"><div className="wrap"><h2>{title}</h2>{text && <p>{text}</p>}<p className="actions"><Link className="btn" to={to}>{label}</Link>{children}</p></div></section>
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
