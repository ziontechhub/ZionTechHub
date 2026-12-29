import React from "react";
import { Link } from "react-router-dom";
import { SITE, TEAM, waLink } from "../data/site";
import { PROGRAMS } from "../data/programs";
import { PACKAGE_FAQS, packageById, fmtNgn } from "../data/packages";
import { TESTIMONIALS } from "../data/testimonials";
import { GENERAL_FAQS, FAQ_GROUPS } from "../data/faqs";
import { PageHead, ProgramLedger, PackageCards, CompareTable, Faq, Quote, Cta, Img } from "../ui";

export const Programs = () => (
  <>
    <PageHead crumbs={[["Programs", "/programs"]]} title="Live programs in data, AI and cybersecurity" lead="Nine programs, each 3 months long. Pick the industry you know, or start from the beginning." />
    <section className="section"><div className="wrap"><ProgramLedger heading="h2" /></div></section>
    <section className="section tint"><div className="wrap split"><h2>How do I choose?</h2><div className="prose">
      <p><b>You already work in a field.</b> Choose the program for that field: <Link to="/healthcare-data-analytics">healthcare</Link>, <Link to="/financial-data-analytics">finance</Link>, <Link to="/sales-marketing-data-analytics">sales and marketing</Link> or <Link to="/supply-chain-analytics">supply chain</Link>. Your experience becomes an advantage.</p>
      <p><b>You are starting fresh.</b> Take <Link to="/data-analytics">Data Analytics</Link>. Its skills are useful in any office, and you can specialise later.</p>
      <p><b>You like building or protecting systems.</b> Look at <Link to="/data-engineering">Data Engineering</Link> or <Link to="/cybersecurity">Cybersecurity</Link>.</p>
      <p><b>You are comfortable with code or maths.</b> Consider <Link to="/data-science-and-ai">Data Science and AI</Link> or <Link to="/ai-ml-engineering">AI and Machine Learning Engineering</Link>.</p>
      <p>Still unsure? Read <Link to="/blog/data-analyst-vs-data-engineer-vs-data-scientist">how the roles differ</Link>, or <a href={waLink("Hi, I need help choosing a program.")}>ask us on WhatsApp</a>.</p>
    </div></div></section>
    <Cta title="Found your program?" text="Registration takes about two minutes." />
  </>
);

export const Packages = () => (
  <>
    <PageHead crumbs={[["Packages", "/packages"]]} title="Packages and prices" lead="Choose how much support you want. The price is the same for all nine programs." />
    <section className="section"><div className="wrap"><PackageCards heading="h2" /></div></section>
    <section className="section tint"><div className="wrap"><div className="head"><h2>Compare side by side</h2></div><CompareTable /></div></section>
    <section className="section"><div className="wrap split"><h2>What the Global Talent Package adds</h2><div className="prose">
      <p className="big">The bootcamp teaches you the skill. The Global Talent Package helps you prove it.</p>
      <h3>Projects chosen for you</h3><p>We look at your industry and interests, then shape projects around problems employers in that field will recognise.</p>
      <h3>A portfolio that communicates</h3><p>Each project explains the question, your decisions and the result, so a recruiter can follow your thinking without a technical background.</p>
      <h3>A CV for global roles</h3><p>We rewrite your CV around evidence and the conventions employers abroad expect.</p>
      <h3>A LinkedIn profile that gets read</h3><p>We rebuild your headline, summary and featured work so that your profile and your CV tell the same story.</p>
    </div></div></section>
    <Faq items={PACKAGE_FAQS} title="Questions about packages" />
    <Cta title="Ready to choose?" text="Pick a package on the form. You can change your mind when we confirm your place." />
  </>
);

export const ForYou = () => {
  const k = packageById("foryou");
  return (
    <>
      <PageHead crumbs={[["Packages", "/packages"], ["For You", "/for-you"]]} title="One-to-one training, planned around your week" lead={`For You is private training in any Zion Tech Hub program. It costs $${k.usd} (${fmtNgn(k.ngn)}).`}>
        <p className="actions"><Link className="btn btn-sun" to="/enroll?package=foryou">Enroll in For You</Link><a className="quiet" href={waLink("Hi, I'm interested in the For You one-to-one package.")}>Discuss your schedule</a></p>
      </PageHead>
      <section className="section"><div className="wrap split"><h2>Who it's for</h2><div className="prose"><p className="big">Some weeks don't have a free Tuesday evening. For You exists for people whose time isn't their own.</p>
        <ul className="ticks"><li>Nurses, doctors and engineers whose shifts change every week</li><li>Business owners who work until the shop closes</li><li>Parents who study after bedtime</li><li>Professionals in another time zone</li><li>People who want to move faster, or slower, than a class</li></ul></div></div></section>
      <section className="section tint"><div className="wrap split"><h2>How it works</h2><ol className="steps">
        <li><h3>Tell us about your week</h3><p>Share your free hours, your starting level and what you want to be able to do.</p></li>
        <li><h3>Get a personal plan</h3><p>We map the program to your schedule and agree the pace and session times.</p></li>
        <li><h3>Learn one-to-one</h3><p>Every session is yours. Ask anything, and spend longer on whatever is hard.</p></li>
        <li><h3>Adjust as you go</h3><p>When work or family changes, we replan with you.</p></li></ol></div></section>
      <section className="section"><div className="wrap split"><h2>Programs you can take</h2><ul className="plain two">{PROGRAMS.map((p) => <li key={p.slug}><Link to={"/" + p.slug}>{p.name}</Link></li>)}</ul></div></section>
      <Cta title="Your schedule, your program" text="Register and tell us when you're free." to="/enroll?package=foryou" label="Enroll in For You" />
    </>
  );
};

export const Stories = () => (
  <>
    <PageHead crumbs={[["Student stories", "/success-stories"]]} title="Student stories" lead="What people in our programs say, in their own words." />
    <section className="section"><div className="wrap"><div className="quotes wall">{TESTIMONIALS.map((t) => <Quote key={t.name} t={t} />)}</div></div></section>
    <Cta title="Start your own story" text="Choose a program built around what you already know." to="/programs" label="See the programs" />
  </>
);

export const FaqPage = () => (
  <>
    <PageHead crumbs={[["FAQ", "/faq"]]} title="Frequently asked questions" lead="Can't find your answer? Message us and a person will reply." />
    {FAQ_GROUPS.map(([t, items]) => <Faq key={t} title={t} items={items} />)}
    <Cta title="Ask us directly" text={`We're available ${SITE.hours}.`} to="/contact-us" label="Contact us" />
  </>
);

export const About = () => (
  <>
    <PageHead crumbs={[["About us", "/about-us"]]} title="We train African talent for work that travels" lead="Zion Tech Hub is a technology training company and data consultancy based in Port Harcourt, Nigeria." />
    <section className="section why"><div className="wrap"><Img name="class-room" w={810} h={1080} sizes="(max-width: 900px) 100vw, 420px" alt="Students working on laptops during a Zion Tech Hub class" />
      <div className="prose"><h2>What we do</h2><p>We run live training and mentorship in data analytics, data engineering, data science, AI and cybersecurity. We also train company teams and advise organisations on how to use their data.</p>
        <p>We have trained 321 data analysts and data scientists, with students in 12 countries.</p>
        <h2>Our mission</h2><ul className="ticks"><li>Equip people across Africa with practical, current technology skills, and make room for everyone who wants to learn.</li><li>Help businesses of every size grow with decisions based on data.</li><li>Connect trained people with opportunities at home and abroad.</li></ul>
        <h2>Our vision</h2><p>An Africa transformed by technology and recognised around the world as a centre of creativity and progress.</p></div></div></section>
    <section className="section tint"><div className="wrap"><div className="head"><h2>Meet the team</h2></div>
      <ul className="team">{TEAM.map((t) => <li key={t.name}><img src={`/img/team-${t.img}.webp`} width="360" height="420" loading="lazy" alt={`Portrait of ${t.name}`} /><b>{t.name}</b><span>{t.role}</span></li>)}</ul></div></section>
    <Cta title="Work with us" text="Join a program, train your team or partner with us on an event." to="/contact-us" label="Contact us" />
  </>
);

export const Contact = () => (
  <>
    <PageHead crumbs={[["Contact us", "/contact-us"]]} title="Contact us" lead={`We're available ${SITE.hours}.`} />
    <section className="section"><div className="wrap"><dl className="contact">
      <div><dt>WhatsApp</dt><dd><a href={waLink("Hi, I have a question about Zion Tech Hub.")}>{SITE.whatsapp}</a><p>Best for questions about programs, prices and start dates.</p></dd></div>
      <div><dt>Phone</dt><dd><a href={"tel:" + SITE.phone.replace(/ /g, "")}>{SITE.phone}</a><p>Call during working hours.</p></dd></div>
      <div><dt>Email</dt><dd><a href={"mailto:" + SITE.email}>{SITE.email}</a><p>For general enquiries, partnerships and certificates.</p></dd></div>
      <div><dt>Company training</dt><dd><a href={"mailto:" + SITE.salesEmail}>{SITE.salesEmail}</a><p>For team training and consulting projects.</p></dd></div>
      <div><dt>Location</dt><dd>Port Harcourt, Rivers State, Nigeria<p>In-person training is also available in Anambra State. Contact us before you visit.</p></dd></div>
      <div><dt>Community</dt><dd><a href={SITE.community}>Join our WhatsApp community</a><p>Meet learners and working data professionals.</p></dd></div>
    </dl></div></section>
    <Faq items={GENERAL_FAQS.slice(1, 6)} />
  </>
);

export const PartnerWithUs = () => (
  <>
    <PageHead crumbs={[["Partner with us", "/partner-with-us"]]} title="Partner with Zion Tech Hub" lead="Train your team, sponsor learners or build a program with us.">
      <p className="actions"><a className="btn btn-sun" href={`mailto:${SITE.email}?subject=Partnership%20with%20Zion%20Tech%20Hub`}>Email us about a partnership</a></p></PageHead>
    <section className="section"><div className="wrap cols3">
      <div><h2>Companies</h2><p>Upskill your staff in data analysis, dashboards, AI or security awareness, with examples drawn from your own operations.</p></div>
      <div><h2>Schools and NGOs</h2><p>Give students and communities practical technology training, delivered online or in person in Port Harcourt and Anambra.</p></div>
      <div><h2>Sponsors and employers</h2><p>Support a hackathon, fund places for learners, or meet people who have finished our programs.</p></div>
    </div></section>
    <Cta title="Want to refer learners instead?" text="Our partnership program pays 10% cash back on each successful enrollment." to="/zth-partnership-program" label="See the partnership program" />
  </>
);

export const NotFound = () => (
  <PageHead crumbs={[["Page not found", ""]]} title="We can't find that page" lead="It may have moved when we rebuilt the site.">
    <p className="actions"><Link className="btn btn-sun" to="/programs">See all programs</Link><Link className="quiet" to="/">Go to the home page</Link></p>
  </PageHead>
);
