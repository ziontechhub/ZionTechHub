import React from "react";
import { Link } from "react-router-dom";
import { SITE, TEAM, FOUNDER, waLink, COMPANY, NEWS } from "../data/site";
import { PROGRAMS } from "../data/programs";
import { PACKAGE_FAQS, packageById, fmtNgn } from "../data/packages";
import { TESTIMONIALS } from "../data/testimonials";
import { GENERAL_FAQS, FAQ_GROUPS } from "../data/faqs";
import { PageHead, ProgramCards, PackageCards, CompareTable, Faq, Quote, Cta, Tone } from "../ui";

export const Programs = () => (
  <>
    <PageHead crumbs={[["Programs", "/programs"]]} title="Live programs in data, AI and cybersecurity" hl="data, AI and cybersecurity" lead="Nine programs. 3 months each. 100% online." />
    <section className="section"><div className="wrap"><ProgramCards heading="h2" tools /></div></section>
    <section className="section tint"><div className="wrap"><h2 className="solo"><Tone hl="Not sure">Not sure which to choose?</Tone></h2><ul className="tiles four">
      <li className="t-green"><h3>You have a career already</h3><p>Pick your field: <Link to="/healthcare-data-analytics">healthcare</Link>, <Link to="/financial-data-analytics">finance</Link>, <Link to="/sales-marketing-data-analytics">sales</Link> or <Link to="/supply-chain-analytics">supply chain</Link>.</p></li>
      <li className="t-blue"><h3>You’re starting fresh</h3><p>Take <Link to="/data-analytics">Data Analytics</Link>. It’s useful in any office.</p></li>
      <li className="t-amber"><h3>You like systems</h3><p>Look at <Link to="/data-engineering">Data Engineering</Link> or <Link to="/cybersecurity">Cybersecurity</Link>.</p></li>
      <li><h3>You enjoy code or maths</h3><p>Try <Link to="/data-science-and-ai">Data Science and AI</Link> or <Link to="/ai-ml-engineering">AI Engineering</Link>.</p></li>
    </ul><p className="after"><a href={waLink("Hi, I need help choosing a program.")}>Ask an advisor on WhatsApp</a></p></div></section>
    <Cta title="Join our next cohort" />
  </>
);

export const Packages = () => (
  <>
    <PageHead crumbs={[["Packages", "/packages"]]} title="Choose your package" hl="your package" lead="One price for every program. Pay in dollars or naira." />
    <section className="section"><div className="wrap"><PackageCards heading="h2" /></div></section>
    <section className="section tint"><div className="wrap"><h2 className="solo"><Tone hl="Global Talent">What Global Talent adds</Tone></h2><ul className="tiles adds">
      <li className="t-night"><h3>Job placement support</h3><p>We support your job search, not just your studies.</p></li>
      <li className="t-green"><h3>Projects chosen for you</h3><p>Real problems from the industry you want to work in.</p></li>
      <li className="t-blue"><h3>A portfolio that stands out</h3><p>Each project shows the question, your decisions and the result.</p></li>
      <li className="t-amber"><h3>A CV for global jobs</h3><p>Rewritten the way employers abroad expect.</p></li>
      <li><h3>LinkedIn that gets noticed</h3><p>A new headline, summary and featured work.</p></li>
    </ul></div></section>
    <section className="section"><div className="wrap"><h2 className="solo"><Tone hl="side by side">Compare side by side</Tone></h2><CompareTable /></div></section>
    <Faq items={PACKAGE_FAQS} title="Questions about packages" />
    <Cta title="Join our next cohort" />
  </>
);

export const ForYou = () => {
  const k = packageById("foryou");
  return (
    <>
      <PageHead crumbs={[["Packages", "/packages"], ["For You", "/for-you"]]} title="One-to-one training, planned around your week" hl="planned around your week" lead={`For You is private training in any Zion Tech Hub program. It costs $${k.usd} (${fmtNgn(k.ngn)}).`}>
        <p className="actions"><Link className="btn" to="/enroll?package=foryou">Enroll in For You</Link><a className="quiet" href={waLink("Hi, I'm interested in the For You one-to-one package.")}>Discuss your schedule</a></p>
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
    <PageHead crumbs={[["Student stories", "/success-stories"]]} title="Student stories" hl="stories" lead="What people in our programs say, in their own words." />
    <section className="section"><div className="wrap"><div className="quotes wall">{TESTIMONIALS.map((t) => <Quote key={t.name} t={t} />)}</div></div></section>
    <Cta title="Start your own story" text="" to="/programs" label="See the programs" />
  </>
);

export const FaqPage = () => (
  <>
    <PageHead crumbs={[["FAQ", "/faq"]]} title="Frequently asked questions" hl="questions" lead="Can't find your answer? Message us and a person will reply." />
    {FAQ_GROUPS.map(([t, items]) => <Faq key={t} title={t} items={items} />)}
    <Cta title="Ask us directly" text={`We're available ${SITE.hours}.`} to="/contact-us" label="Contact us" />
  </>
);

export const About = () => (
  <>
    <PageHead crumbs={[["About us", "/about-us"]]} title="Training data professionals for global careers" hl="global careers" lead="Zion Tech Hub is a technology training company and data consultancy based in Port Harcourt, Nigeria." />
    <section className="section why"><div className="wrap"><figure><img src="/video/summit.jpg" width="496" height="464" loading="lazy" alt="Godsent Ndoma speaking on a panel at the Africa Digital Health Summit" /><figcaption><b>{FOUNDER.name}</b>Speaking at the Africa Digital Health Summit</figcaption></figure>
      <div className="prose"><h2>What we do</h2><p>We run live training and mentorship in data analytics, data engineering, data science, AI and cybersecurity. We also train company teams and advise organisations on how to use their data.</p>
        <p>We have trained more than 2,000 data professionals from over 31 countries.</p>
        <h2>Our mission</h2><ul className="ticks"><li>Equip people across Africa with practical, current technology skills, and make room for everyone who wants to learn.</li><li>Help businesses of every size grow with decisions based on data.</li><li>Connect trained people with opportunities at home and abroad.</li></ul>
        <h2>Our vision</h2><p>An Africa transformed by technology and recognised around the world as a centre of creativity and progress.</p></div></div></section>
    <section className="section tint" id="company-facts"><div className="wrap"><div className="head"><h2>Company facts</h2></div>
      <dl className="contact five">
        <div><dt>Registered company</dt><dd>{COMPANY.legalName}, {COMPANY.rc}. Registered in Nigeria on {COMPANY.registered}.</dd></div>
        <div><dt>Started in {COMPANY.started}</dt><dd>Founded by {FOUNDER.name} and based in Port Harcourt, Rivers State.</dd></div>
        <div><dt>{SITE.google.rating} stars on Google</dt><dd><a href={SITE.google.url}>Read what students say</a></dd></div>
        <div><dt>100% refund</dt><dd>{COMPANY.refund}</dd></div>
        <div><dt>Certificates you can check</dt><dd>Every certificate has its own ID. <a href="/certificates">Verify a certificate</a></dd></div>
      </dl>
      <h3 className="newshead">In the news</h3>
      <ul className="news">{NEWS.map(([who, what, url]) => <li key={url}><a href={url} rel="noopener">{who}</a><span>{what}</span></li>)}</ul></div></section>
    <section className="section"><div className="wrap"><div className="head"><h2>Meet the team</h2></div>
      <ul className="team">{TEAM.map((t) => <li key={t.name}><img src={`/img/${t.img}.webp`} width="360" height="360" loading="lazy" alt={`Portrait of ${t.name}`} /><b>{t.name}</b><span>{t.role}</span>{t.linkedin && <a href={t.linkedin} rel="me noopener">LinkedIn</a>}</li>)}</ul></div></section>
    <Cta title="Work with us" text="Join a program, train your team or partner with us on an event." to="/contact-us" label="Contact us" />
  </>
);

export const Contact = () => (
  <>
    <PageHead crumbs={[["Contact us", "/contact-us"]]} title="Contact us" hl="us" lead={`We're available ${SITE.hours}.`} />
    <section className="section"><div className="wrap"><dl className="contact">
      <div><dt>Call or WhatsApp</dt><dd><a href={"tel:" + SITE.phone.replace(/ /g, "")}>{SITE.phone}</a><p><a href={waLink("Hi, I have a question about Zion Tech Hub.")}>Message us on WhatsApp</a></p></dd></div>
      <div><dt>Email</dt><dd><a href={"mailto:" + SITE.email}>{SITE.email}</a><p>For general enquiries, partnerships and certificates.</p></dd></div>
      <div><dt>Company training</dt><dd><a href={"mailto:" + SITE.salesEmail}>{SITE.salesEmail}</a><p>For team training and consulting projects.</p></dd></div>
      <div><dt>Location</dt><dd>Port Harcourt, Rivers State, Nigeria<p>All our training is live and online, so you can join from anywhere.</p></dd></div>
      <div><dt>Community</dt><dd><a href={SITE.community}>Join our WhatsApp community</a><p>Meet learners and working data professionals.</p></dd></div>
    </dl></div></section>
    <Faq items={GENERAL_FAQS.slice(1, 6)} />
  </>
);

export const PartnerWithUs = () => (
  <>
    <PageHead crumbs={[["Partner with us", "/partner-with-us"]]} title="Partner with Zion Tech Hub" hl="Zion Tech Hub" lead="Train your team, sponsor learners or build a program with us.">
      <p className="actions"><a className="btn" href={`mailto:${SITE.email}?subject=Partnership%20with%20Zion%20Tech%20Hub`}>Email us about a partnership</a></p></PageHead>
    <section className="section"><div className="wrap tiles three">
      <div className="t-blue"><h2>Companies</h2><p>Upskill your staff in data analysis, dashboards, AI or security awareness, with examples drawn from your own operations.</p></div>
      <div className="t-green"><h2>Schools and NGOs</h2><p>Give students and communities practical technology training, delivered live online.</p></div>
      <div className="t-amber"><h2>Sponsors and employers</h2><p>Support a hackathon, fund places for learners, or meet people who have finished our programs.</p></div>
    </div></section>
    <Cta title="Want to refer learners instead?" text="Our partnership program pays 10% cash back on each successful enrollment." to="/zth-partnership-program" label="See the partnership program" />
  </>
);

export const NotFound = () => (
  <PageHead crumbs={[["Page not found", ""]]} title="We can't find that page" lead="It may have moved when we rebuilt the site.">
    <p className="actions"><Link className="btn" to="/programs">See all programs</Link><Link className="quiet" to="/">Go to the home page</Link></p>
  </PageHead>
);
