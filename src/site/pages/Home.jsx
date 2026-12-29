import React, { useState } from "react";
import { Link } from "react-router-dom";
import { programBySlug } from "../data/programs";
import { packageById, fmtNgn } from "../data/packages";
import { TESTIMONIALS } from "../data/testimonials";
import { ARTICLES } from "../data/articles";
import { GENERAL_FAQS } from "../data/faqs";
import { SITE } from "../data/site";
import { Img, ProgramLedger, PackageCards, Quote, Faq, Cta } from "../ui";
import Mark from "../marks";

const BACKGROUNDS = [
  ["healthcare", "healthcare-data-analytics"], ["banking or finance", "financial-data-analytics"], ["sales or marketing", "sales-marketing-data-analytics"],
  ["logistics or operations", "supply-chain-analytics"], ["IT support or networks", "cybersecurity"], ["software", "ai-ml-engineering"],
  ["data already", "data-engineering"], ["research or maths", "data-science-and-ai"], ["something else, or nothing yet", "data-analytics"],
];
const NEEDS = [["learn the skill with a class", "basic"], ["be ready to apply for jobs", "global"], ["learn around a busy schedule", "foryou"]];

function Finder() {
  const [bg, setBg] = useState(0), [need, setNeed] = useState(1);
  const p = programBySlug(BACKGROUNDS[bg][1]), k = packageById(NEEDS[need][1]);
  return (
    <form className="finder" onSubmit={(e) => e.preventDefault()} aria-label="Find your program">
      <p className="finder-line">
        <label htmlFor="bg">I work in</label>{" "}
        <select id="bg" value={bg} onChange={(e) => setBg(+e.target.value)}>{BACKGROUNDS.map(([n], i) => <option key={n} value={i}>{n}</option>)}</select>{" "}
        <label htmlFor="need">and I want to</label>{" "}
        <select id="need" value={need} onChange={(e) => setNeed(+e.target.value)}>{NEEDS.map(([n], i) => <option key={n} value={i}>{n}</option>)}</select>
      </p>
      <div className="finder-out" aria-live="polite">
        <Mark name={p.mark} />
        <p><b>{p.name}</b><span>{k.name}, ${k.usd} ({fmtNgn(k.ngn)})</span></p>
        <Link className="btn" to={"/" + p.slug}>See the program</Link>
      </div>
    </form>
  );
}
export default function Home() {
  return (
    <>
      <section className="hero"><div className="wrap">
        <div className="hero-copy">
          <h1>Learn data, AI and cybersecurity for the industry you know</h1>
          <p className="lead">Live 3-month programs from Port Harcourt to wherever you are. You practise on problems from your own field, so your experience counts from the first class.</p>
          <Finder />
        </div>
        <div className="hero-photo"><Img name="class-present" eager w={810} h={1080} sizes="(max-width: 900px) 100vw, 480px" alt="A Zion Tech Hub student presents a sales dashboard to the class on a large screen" /></div>
      </div></section>

      <section className="section intro"><div className="wrap split">
        <h2>What is Zion Tech Hub?</h2>
        <div><p className="big">Zion Tech Hub is a technology training company and data consultancy based in Port Harcourt, Nigeria. We teach data analytics, data engineering, data science, AI and cybersecurity in live 3-month bootcamps, and we build our analytics programs around specific industries.</p>
          <p>We have trained 321 data analysts and data scientists, with students in 12 countries. Our national hackathon has been <a href={SITE.press}>covered by The Guardian Nigeria</a>.</p></div>
      </div></section>

      <section className="section tint" id="programs"><div className="wrap">
        <div className="head"><h2>Nine programs, grouped by where they take you</h2><p>Each one runs for 3 months, live, with projects you can show.</p></div>
        <ProgramLedger />
      </div></section>

      <section className="section why"><div className="wrap">
        <Img name="class-teach" w={810} h={1080} sizes="(max-width: 900px) 100vw, 420px" alt="An instructor leads a discussion with students in a Zion Tech Hub classroom" />
        <div>
          <h2>Generic courses teach tools. We start with your field.</h2>
          <p>A nurse can see that a blood pressure reading is wrong. A trader knows why sales jump before Christmas. That knowledge takes years to build, and a general data course rarely uses it.</p>
          <p>Our industry programs teach the same core skills, such as Excel, SQL and dashboards, on the kind of data you already understand. Each lesson connects to work you recognise, and your portfolio makes sense to the people who might hire you.</p>
          <Quote t={TESTIMONIALS[0]} />
        </div>
      </div></section>

      <section className="section" id="packages"><div className="wrap">
        <div className="head"><h2>Three ways to join</h2><p>The price is the same for every program. Pay in dollars or naira.</p></div>
        <PackageCards />
        <p className="after"><Link to="/packages">Compare the packages side by side</Link></p>
      </div></section>

      <section className="section tint"><div className="wrap split">
        <h2>How joining works</h2>
        <ol className="steps">
          <li><h3>Choose a program and package</h3><p>Not sure which? Message us on WhatsApp and tell us what you do now.</p></li>
          <li><h3>Register online</h3><p>The form takes about two minutes. It opens a WhatsApp chat with our team when you finish.</p></li>
          <li><h3>Confirm your place</h3><p>We agree your payment, start date and class times with you directly.</p></li>
          <li><h3>Learn, practise and present</h3><p>Join live classes, complete assignments each week and finish with a project.</p></li>
        </ol>
      </div></section>

      <section className="section"><div className="wrap">
        <div className="head"><h2>In their own words</h2><p><Link to="/success-stories">Read all student stories</Link></p></div>
        <div className="quotes">{[1, 3, 5].map((i) => <Quote key={i} t={TESTIMONIALS[i]} />)}</div>
      </div></section>

      <section className="section guides"><div className="wrap">
        <div className="head"><h2>Read before you decide</h2><p><Link to="/blog">See all guides</Link></p></div>
        <ul className="articles">{ARTICLES.slice(0, 3).map((a) => <li key={a.slug}><Link to={"/blog/" + a.slug}><h3>{a.title}</h3><p>{a.desc}</p></Link></li>)}</ul>
      </div></section>

      <Faq items={GENERAL_FAQS.slice(0, 6)} />
      <Cta title="Bring what you know. We'll teach you the rest." text="Register for the next cohort, or ask us which program fits your work." >
        <Link className="quiet" to="/contact-us">Talk to us first</Link></Cta>
    </>
  );
}
