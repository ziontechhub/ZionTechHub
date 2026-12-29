import React from "react";
import { Link } from "react-router-dom";
import { GENERAL_FAQS } from "../data/faqs";
import { STUDENTS, student } from "../data/students";
import { SITE, waLink, FOUNDER } from "../data/site";
import { ProgramCards, PackageCards, Faq, Cta, Tone, Face, Flag } from "../ui";
import { ClassVideo, VideoCard } from "../video";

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
          <a className="rated" href={SITE.google.url} target="_blank" rel="noopener"><svg viewBox="0 0 120 24" width="120" height="24" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${i * 24} 0)`} fill="#f5a300" d="M12 2.2l2.95 6.2 6.8.88-4.98 4.7 1.26 6.74L12 17.4l-6.03 3.32 1.26-6.74-4.98-4.7 6.8-.88z" />)}</svg><span><b>Rated {SITE.google.rating} on Google</b> <span className="rated-more">Read our reviews</span></span></a>
        </div>
        <div className="hero-art"><img className="africa" src="/logo.svg" width="600" height="600" alt="" /><Note id="linda" /><Note id="satya" /><Note id="timothy" /></div>
      </div></section>

      <section className="stats" aria-label="Results"><ul className="wrap">
        <li className="t-green"><b>2,000+</b>data professionals trained</li>
        <li className="t-blue"><b>31+</b>countries</li>
        <li className="t-amber"><b>3 months</b>from first class to job-ready</li>
      </ul></section>

      <section className="section"><div className="wrap">
        <div className="head"><h2><Tone hl="Hear from">Hear from our student and founder</Tone></h2></div>
        <div className="proof">
          <article className="proof-story"><VideoCard name="onyinye" w={480} h={832} label="Onyinye tells her Zion Tech Hub story" />
            <div><blockquote>“I almost didn’t go. I am so glad I did.”</blockquote><p><b>Onyinye</b>Data Analyst</p></div></article>
          <article className="proof-talk"><VideoCard name="summit" w={496} h={464} label="Godsent Ndoma speaking at the Africa Digital Health Summit" />
            <div><h3>Our founder at the Africa Digital Health Summit</h3><p><b>{FOUNDER.name}</b>{FOUNDER.role}</p></div></article>
        </div>
      </div></section>

      <section className="section flush"><div className="wrap">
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
          <article className="b-class"><h3>Live online classes</h3><p>Join from anywhere. Rewatch when you need to.</p><ClassVideo /></article>
          <article className="b-side t-green"><div><span className="tag">Global Talent</span><h3>Projects from your industry</h3><p>Work you can show an employer.</p></div><ul className="chips"><li>Hospital wait times</li><li>Fraud alerts</li><li>Sales forecast</li><li>Stock planning</li></ul></article>
          <article className="b-side t-amber"><div><span className="tag">Global Talent</span><h3>A CV for global jobs</h3><p>Rewritten around results, not duties.</p></div><p className="slip"><del>Made monthly reports</del><br /><b>Cut reporting from two days to two hours</b></p></article>
          <article className="b-linkedin t-blue"><div><span className="tag">Global Talent</span><h3>LinkedIn that gets noticed</h3><p>We build your LinkedIn profile to stand out to recruiters and hiring managers.</p>
            <p className="b-founder"><b>{FOUNDER.name}, our founder</b><br /><a href={FOUNDER.linkedin} rel="me noopener">42,000+ followers on LinkedIn</a></p></div>
            <a className="shot" href={FOUNDER.linkedin} rel="me noopener"><img src="/img/linkedin-godsent.webp" width="932" height="592" loading="lazy" decoding="async" alt="LinkedIn profile of Godsent Ndoma, founder of Zion Tech Hub, with 42,746 followers" /></a></article>
          <article className="b-job"><span className="tag">Global Talent</span><h3>Job placement support</h3><p>We support your job search, not just your studies.</p><Link className="btn" to="/enroll?package=global">Enroll in Global Talent</Link></article>
          <article className="b-side"><div><h3>Mentors and community</h3><p>Ask questions between classes.</p></div><p className="faces">{["godsent", "samuel", "aphiwe", "satya"].map((k) => <Face key={k} id={k} name="" size={68} />)}</p></article>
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
