import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { PROGRAMS, programBySlug } from "../data/programs";
import { PACKAGES, packageById, fmtNgn } from "../data/packages";
import { SITE, waLink } from "../data/site";
import { PageHead, Field, Notice, Faq, Cta } from "../ui";
import { PACKAGE_FAQS } from "../data/packages";

const loadDb = () => import("../lib/db");
const HEARD = ["LinkedIn", "Instagram", "Facebook", "X", "Google", "Friend or Referral", "WhatsApp", "Other"];

export function Enroll() {
  const { search } = useLocation();
  const [f, setF] = useState({ name: "", email: "", mobile: "", country: "", program: "", pack: "global", heard: "", referral: "", schedule: "" });
  const [state, setState] = useState({ busy: false });
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  useEffect(() => {
    const q = new URLSearchParams(search), pr = q.get("program"), pk = q.get("package"), ref = q.get("ref");
    setF((v) => ({ ...v, program: programBySlug(pr) ? pr : v.program, pack: packageById(pk) ? pk : v.pack, referral: ref || v.referral }));
  }, [search]);
  useEffect(() => {
    // Meta Pixel, enrollment page only
    /* eslint-disable */
    !(function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = true; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = true; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */
    window.fbq("init", "1600642552096095");
    window.fbq("track", "PageView");
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (state.busy) return;
    setState({ busy: true });
    const pk = packageById(f.pack), course = programBySlug(f.program)?.formName;
    if (!course) return setState({ busy: false, error: "Choose a program to continue." });
    const rec = { name: f.name.trim(), email: f.email.trim().toLowerCase(), mobile: f.mobile.trim(), country: f.country.trim(), course, enrollmentPackage: pk.formName, heardAboutUs: f.heard };
    const referralId = f.referral.trim();
    try {
      const { db, fs } = await loadDb();
      let refDoc = null;
      if (referralId) {
        const snap = await fs.getDocs(fs.query(fs.collection(db, "partnership-registrants"), fs.where("referralCode", "==", referralId)));
        if (snap.empty) return setState({ busy: false, error: "We don't recognise that referral code. Check it, or leave the box empty." });
        refDoc = snap.docs[0];
      }
      await fs.addDoc(fs.collection(db, "course-registrants"), { ...rec, referralId: referralId || null, registeredAt: fs.serverTimestamp() });
      // The registration is saved from here on, so later problems must not ask the student to register again.
      const body = new FormData();
      Object.entries({ ...rec, referralId }).forEach(([k, v]) => body.append(k, v));
      await fetch("https://hooks.zapier.com/hooks/catch/28045596/421gzed/", { method: "POST", body }).catch((err) => console.error("Notification failed", err));
      if (refDoc) await fs.updateDoc(fs.doc(db, "partnership-registrants", refDoc.id), { referrals: fs.arrayUnion({ ...rec, referralId, registeredAt: Date.now() }) }).catch((err) => console.error("Referral update failed", err));
      const wa = waLink(`Hi, my name is ${rec.name} and I just registered for ${course} (${pk.name}).${f.pack === "foryou" && f.schedule ? " My free times: " + f.schedule : ""}`);
      setState({ busy: false, done: wa, name: rec.name });
      window.scrollTo(0, 0);
      setTimeout(() => { window.location.href = wa; }, 4000);
    } catch (err) {
      console.error("Registration error:", err);
      setState({ busy: false, error: `Your registration wasn't saved. Check your connection and try again, or message us on WhatsApp at ${SITE.whatsapp}.` });
    }
  };
  if (state.done) return (
    <PageHead crumbs={[["Enroll", "/enroll"]]} title="You're registered" lead={`Thank you, ${state.name}. We're opening WhatsApp so our team can confirm your place.`}>
      <p className="actions"><a className="btn" href={state.done}>Open WhatsApp now</a></p></PageHead>
  );
  const pk = packageById(f.pack);
  return (
    <>
      <PageHead crumbs={[["Enroll", "/enroll"]]} title="Enroll in a program" hl="Enroll" lead="Register here, then confirm your start date and payment with our team on WhatsApp. You don't pay on this page." />
      <section className="section"><div className="wrap formgrid">
        <form className="form" onSubmit={submit}>
          <Field as="select" label="Program" name="program" value={f.program} onChange={set("program")} required><option value="" disabled>Choose a program</option>{PROGRAMS.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}</Field>
          <fieldset className="radios"><legend>Package</legend>{PACKAGES.map((p) => (
            <label key={p.id}><input type="radio" name="pack" value={p.id} checked={f.pack === p.id} onChange={set("pack")} /><span><b>{p.name}</b>${p.usd} or {fmtNgn(p.ngn)}</span></label>))}</fieldset>
          {f.pack === "foryou" && <Field label="When are you usually free?" name="schedule" value={f.schedule} onChange={set("schedule")} hint="We'll add this to your WhatsApp message. For example: weekdays after 8pm, Saturday mornings." />}
          <Field label="Full name" name="name" autoComplete="name" value={f.name} onChange={set("name")} required />
          <Field label="Email" name="email" type="email" autoComplete="email" value={f.email} onChange={set("email")} required />
          <Field label="Phone number, with country code" name="mobile" type="tel" autoComplete="tel" value={f.mobile} onChange={set("mobile")} required />
          <Field label="Country" name="country" autoComplete="country-name" value={f.country} onChange={set("country")} required />
          <Field as="select" label="How did you hear about us?" name="heard" value={f.heard} onChange={set("heard")} required><option value="" disabled>Choose one</option>{HEARD.map((h) => <option key={h}>{h}</option>)}</Field>
          <Field label="Referral code" name="referral" value={f.referral} onChange={set("referral")} />
          <Notice kind="error">{state.error}</Notice>
          <button className="btn" disabled={state.busy}>{state.busy ? "Registering" : "Register"}</button>
        </form>
        <aside className="summary"><h2>{pk.name}</h2><p className="price"><strong>${pk.usd}</strong> <span>{fmtNgn(pk.ngn)}</span></p><ul className="ticks">{pk.includes.map((x) => <li key={x}>{x}</li>)}</ul><p><Link to="/packages">Compare packages</Link></p></aside>
      </div></section>
      <Faq items={PACKAGE_FAQS} title="Before you register" />
    </>
  );
}

const SERVICES = [
  ["Strategy and planning", "Decide which questions matter, what data you need and what to do first."],
  ["Governance and compliance", "Set clear rules for access, retention and privacy, in line with Nigeria's data protection law."],
  ["Data quality", "Find and fix the duplicates, gaps and conflicting records that make reports unreliable."],
  ["Integration and warehousing", "Bring sales, finance and operations data into one dependable place."],
  ["Reporting and dashboards", "Give managers a small number of reports they trust and use."],
  ["Advanced analytics and AI", "Forecast, segment and automate where it earns its cost."],
];
const INDUSTRIES = ["Healthcare", "Finance", "Retail", "Manufacturing", "Telecommunications", "Education", "Marketing and Advertising", "Transportation and Logistics", "Energy and Utilities", "Government", "Real Estate", "Information Technology", "Sports and Entertainment", "Research and Development", "Non-Profit Organizations"];
export function Consulting() {
  const [s, setS] = useState({});
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget, d = Object.fromEntries(new FormData(form));
    setS({ busy: true });
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send("service_iwidouq", "template_gk6r6pn", { ...d, date: new Date(d.date + "T00:00").toLocaleDateString() }, { publicKey: "QYyx2zmQ0wVh2EUZw" });
      form.reset(); setS({ ok: "Your request is on its way. We'll reply by email to confirm a time." });
    } catch { setS({ error: `Your request wasn't sent. Try again, or email ${SITE.email}.` }); }
  };
  return (
    <>
      <PageHead crumbs={[["Data consulting", "/data-consultation"]]} title="Data consulting for organisations" hl="Data consulting" lead="We help teams in Nigeria and beyond turn scattered records into decisions they can defend.">
        <p className="actions"><a className="btn" href="#book">Book a consultation</a></p></PageHead>
      <section className="section"><div className="wrap"><div className="head"><h2>What we can help with</h2></div><dl className="services">{SERVICES.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></div></section>
      <section className="section tint"><div className="wrap split"><h2>How a project runs</h2><ol className="steps">
        <li><h3>Listen</h3><p>We learn how your organisation works and which decisions are hard today.</p></li><li><h3>Assess</h3><p>We review your data, tools and skills, and tell you what is realistic.</p></li>
        <li><h3>Build</h3><p>We deliver in small stages so you can use the first result early.</p></li><li><h3>Hand over</h3><p>We train your team to run it without us.</p></li></ol></div></section>
      <section className="section" id="book"><div className="wrap split"><h2>Book a consultation</h2><form className="form" onSubmit={submit}>
        <Field label="First name" name="firstname" autoComplete="given-name" required /><Field label="Last name" name="lastname" autoComplete="family-name" required /><Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field as="select" label="Industry" name="service" defaultValue="" required><option value="" disabled>Choose one</option>{INDUSTRIES.map((i) => <option key={i}>{i}</option>)}</Field>
        <Field label="Preferred date" name="date" type="date" required /><Field as="textarea" label="What do you need help with?" name="message" rows="5" required />
        <Notice kind="error">{s.error}</Notice><Notice>{s.ok}</Notice><button className="btn" disabled={s.busy}>{s.busy ? "Sending" : "Send request"}</button></form></div></section>
    </>
  );
}

export function PartnerProgram() {
  const [s, setS] = useState({});
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget, d = Object.fromEntries(new FormData(form));
    setS({ busy: true });
    const code = `ZTH-${d.name.replace(/\s/g, "").toUpperCase().slice(0, 4)}-${Date.now().toString().slice(-6)}`;
    try {
      const { db, fs } = await loadDb();
      await fs.addDoc(fs.collection(db, "partnership-registrants"), { name: d.name, email: d.email.toLowerCase().trim(), phone: d.phone, country: d.country, role: "partner", approved: null, referralCode: code, referrals: [], createdAt: fs.serverTimestamp() });
      form.reset(); setS({ code });
    } catch (err) { console.error(err); setS({ error: "Your application wasn't saved. Check your connection and try again." }); }
  };
  return (
    <>
      <PageHead crumbs={[["Partnership program", "/zth-partnership-program"]]} title="Refer a learner and earn 10%" hl="earn 10%" lead="Alumni and professionals in our network earn 10% cash back on each successful enrollment. The person you refer gets 10% off their course fee." />
      <section className="section"><div className="wrap split"><h2>How it works</h2><ol className="steps"><li><h3>Apply</h3><p>Complete the form below. You'll see your referral code straight away.</p></li><li><h3>Get approved</h3><p>We review your application and email you.</p></li><li><h3>Share your code</h3><p>Give it to anyone who would benefit from our programs.</p></li><li><h3>Earn on every enrollment</h3><p>There is no limit on how many people you can refer.</p></li></ol></div></section>
      <section className="section tint" id="apply"><div className="wrap split"><h2>Apply to join</h2>
        {s.code ? <div className="prose"><h3>Your application is in</h3><p>Your referral code is <strong className="code">{s.code}</strong>. Save it now. It becomes active once we approve you.</p><p><a className="btn" href="https://chat.whatsapp.com/DnsEcvW3w3NDD13DmQnKmr">Join the partners' WhatsApp group</a></p></div> :
          <form className="form" onSubmit={submit}><Field label="Full name" name="name" autoComplete="name" required /><Field label="Email" name="email" type="email" autoComplete="email" required /><Field label="Phone number" name="phone" type="tel" autoComplete="tel" required /><Field label="Country" name="country" autoComplete="country-name" required /><Notice kind="error">{s.error}</Notice><button className="btn" disabled={s.busy}>{s.busy ? "Sending" : "Apply"}</button></form>}
      </div></section>
    </>
  );
}

export function Workshop() {
  const [w, setW] = useState(null), [s, setS] = useState({});
  useEffect(() => { let on = true; Promise.all([loadDb(), import("dompurify")]).then(async ([{ db, fs }, { default: clean }]) => { const d = await fs.getDoc(fs.doc(db, "workshopinfo", "main")); if (on && d.exists()) { const v = d.data(); setW({ ...v, details: clean.sanitize(v.details || "") }); } }).catch(() => {}); return () => { on = false; }; }, []);
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget, d = Object.fromEntries(new FormData(form));
    setS({ busy: true });
    try {
      const { db, fs } = await loadDb(), col = fs.collection(db, "workshopattendees");
      const dup = await fs.getDocs(fs.query(col, fs.where("Email", "==", d.Email)));
      if (!dup.empty) return setS({ ok: "This email is already registered. See you there." });
      await fs.addDoc(col, { ...d, createdAt: fs.serverTimestamp() });
      form.reset(); setS({ ok: "You're registered. We'll send the details to your email." });
    } catch (err) { console.error(err); setS({ error: "Your registration wasn't saved. Check your connection and try again." }); }
  };
  return (
    <>
      <PageHead crumbs={[["Workshops", "/zion-tech-hub-workshop-webinar"]]} title="Workshops and webinars" hl="Workshops" lead="Short sessions on data and technology with people who do the work." />
      <section className="section"><div className="wrap formgrid"><div className="prose">
        <h2>{w?.title || "The next session"}</h2><p className="big">{w?.subtitle || "Register and we'll let you know the topic, speaker and time."}</p>
        {w?.event && <p><b>When:</b> {w.event}</p>}
        {w?.speaker && <><h3>Your speaker: {w.speaker}</h3>{w.imageUrl && <img className="speaker" src={w.imageUrl} alt={`Portrait of ${w.speaker}`} />}<div dangerouslySetInnerHTML={{ __html: w.details }} /></>}
        <h3>What you'll learn</h3><ul className="ticks">{(Array.isArray(w?.aim) && w.aim.length ? w.aim : ["How professionals approach a real data problem", "Which tools they use and why", "Where to go next if you want to learn more"]).map((a) => <li key={a}>{a}</li>)}</ul>
      </div><form className="form summary" onSubmit={submit}><h2>Register</h2><Field label="Full name" name="Name" autoComplete="name" required /><Field label="Email" name="Email" type="email" autoComplete="email" required /><Field label="Country" name="Country" autoComplete="country-name" required />
        <Notice kind="error">{s.error}</Notice><Notice>{s.ok}</Notice><button className="btn" disabled={s.busy}>{s.busy ? "Registering" : "Register"}</button>{/^https?:/.test(w?.link || "") && <p>Already registered? <a href={w.link}>Join here</a></p>}</form></div></section>
    </>
  );
}

export const Hackathon = () => (
  <>
    <PageHead crumbs={[["Hackathon", "/zion-tech-hub-hackathon"]]} title="The Zion Tech Hub hackathon" hl="hackathon" lead="Small teams, one real-world data problem and cash prizes. We run a new hackathon every quarter.">
      <p className="actions"><a className="btn" href={waLink("Hi, I'd like to register a team for the next hackathon.")}>Register your team on WhatsApp</a></p></PageHead>
    <section className="section"><div className="wrap split"><h2>How it works</h2><ul className="ticks big-ticks"><li>You register as a team, so find a partner you trust.</li><li>We accept 20 teams: 10 in data science and 10 in data analysis.</li><li>Every team works on a real-world data project during the event.</li><li>The strongest teams win cash prizes.</li></ul></div></section>
    <section className="section tint"><div className="wrap split"><h2>Why take part?</h2><div className="prose"><p>You leave with a finished project, new contacts and a story to tell in interviews. Recruiters and industry professionals see your work.</p>
      <p>At one of our national hackathons, business intelligence analyst Emmanuel Fagbenle won the Data Analytics category with a healthcare project. More than 20 teams from across Nigeria took part. <a href={SITE.press}>Read the report in The Guardian Nigeria</a>.</p></div></div></section>
    <Cta title="Want to build your skills first?" text="Join a live 3-month program and enter the next one ready." to="/programs" label="See the programs" />
  </>
);

const Cert = ({ c }) => <li><Link to={"/certificates/" + c.slug}><b>{c.studentName}</b><span>{c.program}</span><span>{c.certificateId}</span></Link></li>;
export function Certificates() {
  const [q, setQ] = useState(""), [s, setS] = useState({}), [list, setList] = useState(null);
  const submit = async (e) => {
    e.preventDefault(); setS({ busy: true });
    try {
      let all = list;
      if (!all) { const { db, fs } = await loadDb(); all = (await fs.getDocs(fs.collection(db, "certificates"))).docs.map((d) => ({ id: d.id, ...d.data() })); setList(all); }
      const t = q.trim().toLowerCase();
      setS({ found: all.filter((c) => c.studentName?.toLowerCase().includes(t) || c.certificateId?.toLowerCase().includes(t)).slice(0, 30) });
    } catch { setS({ error: "We couldn't check certificates just now. Check your connection and try again." }); }
  };
  return (
    <>
      <PageHead crumbs={[["Verify a certificate", "/certificates"]]} title="Verify a certificate" hl="certificate" lead="Search by the student's name or the certificate ID." />
      <section className="section"><div className="wrap narrow"><form className="form inline" onSubmit={submit}><Field label="Name or certificate ID" name="q" value={q} onChange={(e) => setQ(e.target.value)} minLength="3" required /><button className="btn" disabled={s.busy}>{s.busy ? "Searching" : "Search"}</button></form>
        <Notice kind="error">{s.error}</Notice>{s.found && (s.found.length ? <ul className="certs">{s.found.map((c) => <Cert key={c.id} c={c} />)}</ul> : <Notice>No certificate matches that search. Check the spelling, or email {SITE.email}.</Notice>)}
        <h2>What does a certificate show?</h2><p>A Zion Tech Hub certificate confirms that the named person completed the program shown. Each one has its own ID and a page you can share with an employer.</p></div></section>
    </>
  );
}
export function CertificatePage() {
  const { slug } = useParams();
  const [c, setC] = useState(undefined), [copied, setCopied] = useState(false);
  useEffect(() => { let on = true; loadDb().then(async ({ db, fs }) => { const r = await fs.getDocs(fs.query(fs.collection(db, "certificates"), fs.where("slug", "==", slug))); if (on) setC(r.empty ? null : r.docs[0].data()); }).catch(() => on && setC(null)); return () => { on = false; }; }, [slug]);
  if (c === undefined) return <div className="wrap loading" role="status">Checking the certificate</div>;
  if (!c) return <PageHead crumbs={[["Verify a certificate", "/certificates"]]} title="Certificate not found" lead="Check the link, or search by name or certificate ID."><p className="actions"><Link className="btn" to="/certificates">Search certificates</Link></p></PageHead>;
  return (
    <>
      <PageHead crumbs={[["Verify a certificate", "/certificates"], [c.studentName, ""]]} title={c.studentName} lead="This certificate was issued by Zion Tech Hub." />
      <section className="section"><div className="wrap formgrid"><img className="cover" src={c.image} alt={`Certificate issued to ${c.studentName}`} /><aside className="summary"><h2>Certificate details</h2><dl className="facts">{[["Status", c.status], ["Program", c.program], ["Instructor", c.instructor], ["Organization", c.organization], ["Issue date", c.issueDate], ["Certificate ID", c.certificateId]].filter((x) => x[1]).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{String(v)}</dd></div>)}</dl>
        <p className="actions"><a className="btn" href={c.image} target="_blank" rel="noopener noreferrer">Open certificate</a><button className="quiet" onClick={() => navigator.clipboard?.writeText(window.location.href).then(() => setCopied(true))}>{copied ? "Link copied" : "Copy link"}</button></p></aside></div></section>
    </>
  );
}
