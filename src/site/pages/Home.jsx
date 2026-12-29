import React from "react";
import { Link } from "react-router-dom";
import { GENERAL_FAQS } from "../data/faqs";
import { STUDENTS, student } from "../data/students";
import { waLink } from "../data/site";
import { ProgramCards, PackageCards, Faq, Cta, Tone, Face, Flag, ClassWindow } from "../ui";

const Bars = () => (
  <svg viewBox="0 0 310 180" role="img" aria-label="Bar chart of practice sales data rising over six months">
    <path d="M12 170h290" stroke="#c9d1de" strokeWidth="2" />
    {[[52, "#a9c3ff"], [70, "#a9c3ff"], [64, "#a9c3ff"], [92, "#6e99fb"], [108, "#6e99fb"], [138, "#034fe3"]].map(([v, c], i) => <rect key={i} x={24 + i * 46} y={170 - v} width="28" height={v} rx="4" fill={c} />)}
  </svg>
);
const Note = ({ id }) => {
  const s = student(id);
  return (
    <figure className={"note note-" + id}>
      <figcaption><span className="faceflag"><Face id={id} name="" size={52} /><Flag code={s.flag} /></span><span><b>{s.name}</b>{s.country}</span></figcaption>
      <blockquote>“{s.quote}”</blockquote>
    </figure>
  );
};
export default function Home() {
  return (
    <>
      <section className="hero"><div className="wrap">
        <div className="hero-copy">
          <p className="pill">100% online, live classes</p>
          <h1>Train here, <br />work <span className="tone">globally</span></h1>
          <p className="lead">Live training in data, AI and cybersecurity for global tech careers.</p>
          <p className="actions"><Link className="btn" to="/enroll">Enroll now</Link><a className="btn btn-line" href={waLink("Hi, I'd like to speak to an advisor about your programs.")}>Talk to an advisor</a></p>
        </div>
        <div className="hero-art"><img className="africa" src="/logo.svg" width="600" height="600" alt="" /><Note id="linda" /><Note id="satya" /><Note id="timothy" /></div>
      </div></section>

      <section className="stats" aria-label="Results"><ul className="wrap">
        <li className="t-green"><b>2,000+</b>data professionals trained</li>
        <li className="t-blue"><b>31+</b>countries</li>
        <li className="t-amber"><b>3 months</b>from first class to job-ready</li>
      </ul></section>

      <section className="section"><div className="wrap">
        <div className="head"><h2><Tone hl="Find your country">Find your country in our classroom</Tone></h2><p>Our students join live from 31+ countries.</p></div>
        <ul className="countries">{STUDENTS.map((s) => <li key={s.id}><span className="faceflag"><Face id={s.id} name={s.name} size={132} /><Flag code={s.flag} size={42} /></span><h3>{s.country}</h3><p>{s.name}<br />{s.role}</p></li>)}</ul>
      </div></section>

      <section className="section tint" id="programs"><div className="wrap">
        <div className="head"><h2><Tone hl="Nine programs">Nine programs for in-demand careers</Tone></h2><p>Each one runs live for 3 months.</p></div>
        <ProgramCards />
      </div></section>

      <section className="section"><div className="wrap">
        <div className="head"><h2><Tone hl="How we get you">How we get you job-ready</Tone></h2></div>
        <div className="bento">
          <article className="b-class"><h3>Live online classes</h3><p>Join from anywhere. Rewatch when you need to.</p><ClassWindow title="Monthly sales" note="Practice data" board={<Bars />} /></article>
          <article className="b-side t-blue"><div><span className="tag">Global Talent</span><h3>LinkedIn that gets noticed</h3><p>We rebuild your profile with you.</p></div>
            <div className="profile" aria-hidden="true"><svg viewBox="0 0 74 74"><circle cx="37" cy="37" r="37" fill="#dfe9ff" /><circle cx="37" cy="30" r="12" fill="#034fe3" /><path d="M14 65a24 24 0 0 1 46 0A37 37 0 0 1 14 65z" fill="#034fe3" /></svg><b>Your name here</b><p>Data Analyst, open to global roles</p><ul className="chips"><li>SQL</li><li>Power BI</li><li>Excel</li></ul></div></article>
          <article className="t-green"><span className="tag">Global Talent</span><h3>Projects from your industry</h3><p>Work you can show an employer.</p><ul className="chips"><li>Hospital wait times</li><li>Fraud alerts</li><li>Sales forecast</li><li>Stock planning</li></ul></article>
          <article className="t-amber"><span className="tag">Global Talent</span><h3>A CV for global jobs</h3><p>Rewritten around results, not duties.</p><p className="slip"><del>Made monthly reports</del><br /><b>Cut reporting from two days to two hours</b></p></article>
          <article><h3>Mentors and community</h3><p>Ask questions between classes.</p><p className="faces">{["godsent", "samuel", "aphiwe", "satya"].map((k) => <Face key={k} id={k} name="" size={68} />)}</p></article>
          <article className="b-job"><div><span className="tag">Global Talent</span><h3>Job placement support</h3><p>We support your job search, not just your studies.</p></div><Link className="btn" to="/enroll?package=global">Enroll in Global Talent</Link></article>
        </div>
      </div></section>

      <section className="section tint" id="packages"><div className="wrap">
        <div className="head"><h2><Tone hl="your package">Choose your package</Tone></h2><p><Link to="/packages">Compare the packages</Link></p></div>
        <PackageCards />
      </div></section>

      <section className="section"><figure className="wrap bigquote"><blockquote>“I was able to <span className="tone">secure a job shortly after</span> completing the course.”</blockquote>
        <figcaption><Flag code="gb" country="United Kingdom" size={36} /><span><b>Tunde Ogunsakin</b>, Birmingham, England</span></figcaption></figure></section>

      <Faq items={GENERAL_FAQS.slice(0, 6)} />
      <Cta title="Join our next cohort" />
    </>
  );
}
