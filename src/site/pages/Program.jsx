import React from "react";
import { Link } from "react-router-dom";
import { programBySlug } from "../data/programs";
import { ARTICLES } from "../data/articles";
import { TESTIMONIALS } from "../data/testimonials";
import { waLink } from "../data/site";
import { PageHead, PackageCards, Faq, Quote, Cta, Tone, ClassWindow } from "../ui";
import Mark from "../marks";

export default function Program({ slug }) {
  const p = programBySlug(slug);
  const stories = TESTIMONIALS.filter((t) => t.program === slug).slice(0, 3);
  const guide = ARTICLES.find((a) => a.program === slug);
  const topic = p.name.toLowerCase().replace(/\bai\b/g, "AI");
  return (
    <>
      <PageHead crumbs={[["Programs", "/programs"], [p.name, "/" + slug]]} title={p.h1} hl={p.h1.split(" training")[0]} lead={p.lead || p.short}
        aside={<ClassWindow title={p.modules[0][0]} note="Week 1" board={<Mark name={p.mark} />} />}>
        <p className="actions"><Link className="btn" to={`/enroll?program=${slug}`}>Enroll now</Link><a className="btn btn-line" href={waLink(`Hi, I'd like to ask about the ${p.name} program.`)}>Talk to an advisor</a></p>
      </PageHead>
      <section className="stats stats-4" aria-label="Program facts"><ul className="wrap">
        <li className="t-green"><b>3 months</b>live classes</li><li className="t-blue"><b>100%</b>online</li>
        <li className="t-amber"><b>Beginner</b>{["data-engineering", "ai-ml-engineering"].includes(slug) ? "with some computer confidence" : "friendly"}</li><li className="t-white"><b>$110</b>starting price (₦159,000)</li>
      </ul></section>
      <section className="section"><div className="wrap split"><h2><Tone hl={topic}>{`What is ${topic}?`}</Tone></h2>
        <div><p className="big">{p.what}</p><h3>This program is for you if</h3><ul className="ticks">{p.fit.map((x) => <li key={x}>{x}</li>)}</ul></div></div></section>
      <section className="section tint"><div className="wrap">
        <div className="head"><h2><Tone hl="week by week">What you’ll learn, week by week</Tone></h2><p>Topics may be adjusted to suit the cohort.</p></div>
        <ol className="modules">{p.modules.map(([t, d], i) => <li key={t}><span>Weeks {i * 2 + 1} and {i * 2 + 2}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </div></section>
      <section className="section"><div className="wrap"><ul className="tiles three">
        <li className="t-blue"><h2>Tools you’ll use</h2><ul className="chips">{p.tools.map((x) => <li key={x}>{x}</li>)}</ul></li>
        <li className="t-green"><h2>Projects you could build</h2><ul className="plain">{p.projects.map((x) => <li key={x}>{x}</li>)}</ul></li>
        <li className="t-amber"><h2>Jobs this can lead to</h2><ul className="plain">{p.roles.map((x) => <li key={x}>{x}</li>)}</ul></li>
      </ul></div></section>
      {stories.length > 0 && <section className="section flush"><div className="wrap"><div className="head"><h2><Tone hl="From students">From students on this program</Tone></h2></div><div className={"quotes q" + stories.length}>{stories.map((t) => <Quote key={t.name} t={t} />)}</div></div></section>}
      <section className="section tint"><div className="wrap"><div className="head"><h2><Tone hl="your package">Choose your package</Tone></h2><p><Link to="/packages">Compare the packages</Link></p></div><PackageCards program={slug} /></div></section>
      <Faq items={p.faqs} title={"Questions about this program"} />
      <section className="section flush"><div className="wrap"><h2 className="solo">You may also like</h2><ul className="programs">
        {p.related.slice(0, guide ? 2 : 3).map((s) => { const r = programBySlug(s); return <li key={s}><Link to={"/" + s}><span className="programs-top"><h3>{r.name}</h3></span><span>{r.brief}</span></Link></li>; })}
        {guide && <li><Link to={"/blog/" + guide.slug}><span className="programs-top"><h3>{guide.title}</h3><span className="new">Guide</span></span></Link></li>}</ul></div></section>
      <Cta title="Join our next cohort" to={`/enroll?program=${slug}`} />
    </>
  );
}
