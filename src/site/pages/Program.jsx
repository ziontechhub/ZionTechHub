import React from "react";
import { Link } from "react-router-dom";
import { programBySlug } from "../data/programs";
import { ARTICLES } from "../data/articles";
import { TESTIMONIALS } from "../data/testimonials";
import { waLink } from "../data/site";
import { PageHead, PackageCards, Faq, Quote, Cta } from "../ui";
import Mark from "../marks";

export default function Program({ slug }) {
  const p = programBySlug(slug);
  const stories = TESTIMONIALS.filter((t) => t.program === slug).slice(0, 3);
  const guide = ARTICLES.find((a) => a.program === slug);
  return (
    <>
      <PageHead crumbs={[["Programs", "/programs"], [p.name, "/" + slug]]} title={p.h1} lead={p.short + " A live 3-month program from Zion Tech Hub."}
        aside={<><Mark name={p.mark} /><dl className="facts">
          <div><dt>Length</dt><dd>3 months</dd></div><div><dt>Format</dt><dd>Live online, with in-person options in Port Harcourt and Anambra</dd></div>
          <div><dt>Level</dt><dd>{["data-engineering", "ai-ml-engineering"].includes(slug) ? "Beginner with some computer confidence" : "Beginner"}</dd></div><div><dt>Price</dt><dd>From $110 (₦159,000)</dd></div></dl></>}>
        <p className="actions"><Link className="btn btn-sun" to={`/enroll?program=${slug}`}>Enroll in this program</Link><a className="quiet" href={waLink(`Hi, I'd like to ask about the ${p.name} program.`)}>Ask a question on WhatsApp</a></p>
      </PageHead>
      <section className="section"><div className="wrap split"><h2>What is {p.name.toLowerCase().replace(/\bai\b/g, "AI")}?</h2>
        <div><p className="big">{p.what}</p><h3>This program is for you if</h3><ul className="ticks">{p.fit.map((x) => <li key={x}>{x}</li>)}</ul></div></div></section>
      <section className="section tint"><div className="wrap">
        <div className="head"><h2>What you'll learn, week by week</h2><p>Topics may be adjusted to suit the cohort.</p></div>
        <ol className="modules">{p.modules.map(([t, d], i) => <li key={t}><span>Weeks {i * 2 + 1} and {i * 2 + 2}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
      </div></section>
      <section className="section"><div className="wrap cols3">
        <div><h2>Tools you'll use</h2><ul className="plain">{p.tools.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h2>Projects you could build</h2><ul className="plain">{p.projects.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h2>Roles this can lead to</h2><ul className="plain">{p.roles.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div></section>
      {stories.length > 0 && <section className="section tint"><div className="wrap"><div className="head"><h2>From students on this program</h2></div><div className="quotes">{stories.map((t) => <Quote key={t.name} t={t} />)}</div></div></section>}
      <section className="section"><div className="wrap"><div className="head"><h2>Prices for {p.name}</h2><p><Link to="/packages">Compare packages</Link></p></div><PackageCards program={slug} /></div></section>
      <Faq items={p.faqs} title={"Questions about this program"} />
      <section className="section tint"><div className="wrap split"><h2>Related programs</h2><ul className="related">
        {p.related.map((s) => { const r = programBySlug(s); return <li key={s}><Link to={"/" + s}><Mark name={r.mark} /><span><b>{r.name}</b>{r.short}</span></Link></li>; })}
        {guide && <li><Link to={"/blog/" + guide.slug}><span><b>{guide.title}</b>{guide.desc}</span></Link></li>}</ul></div></section>
      <Cta title="Join the next cohort" text="Register online and we'll confirm your start date and class times on WhatsApp." to={`/enroll?program=${slug}`} label="Enroll in this program" />
    </>
  );
}
