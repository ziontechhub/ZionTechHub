import React, { useEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { SITE } from "./data/site";
import { PROGRAMS } from "./data/programs";
import { getMeta } from "./lib/meta";
import WhatsApp from "./WhatsApp";

const NAV = [["Programs", "/programs"], ["Packages", "/packages"], ["Students", "/success-stories"], ["Consulting", "/data-consultation"], ["About", "/about-us"]];

function useHead() {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; if (document.querySelector('link[rel="canonical"]')) return; }
    const m = getMeta(pathname);
    document.title = m.title;
    const set = (sel, make, attr, val) => {
      let el = document.head.querySelector(sel);
      if (!el) { el = document.createElement(make[0]); el.setAttribute(make[1], make[2]); document.head.appendChild(el); }
      el.setAttribute(attr, val);
    };
    set('meta[name="description"]', ["meta", "name", "description"], "content", m.desc);
    set('meta[name="robots"]', ["meta", "name", "robots"], "content", m.noindex && !pathname.startsWith("/blog/") ? "noindex" : "index, follow, max-image-preview:large");
    set('link[rel="canonical"]', ["link", "rel", "canonical"], "href", m.canonical);
    window.scrollTo(0, 0);
  }, [pathname]);
}
const Logo = () => <Link to="/" className="logo" aria-label="Zion Tech Hub home"><img src="/logo.svg" width="38" height="38" alt="" /><span>Zion Tech Hub</span></Link>;

export default function Layout() {
  useHead();
  const { pathname } = useLocation();
  const menu = useRef(null);
  useEffect(() => { if (menu.current) menu.current.open = false; }, [pathname]);
  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>
      <p className="bar">Refer a friend and earn 10%. <Link to="/zth-partnership-program">Join the partnership program</Link></p>
      <div className="site-head"><div className="wrap">
        <Logo />
        <nav className="nav" aria-label="Main">{NAV.map(([n, p]) => <NavLink key={p} to={p}>{n}</NavLink>)}</nav>
        <Link className="btn btn-small" to="/enroll">Enroll</Link>
        <details className="menu" ref={menu}><summary>Menu</summary><nav aria-label="Mobile">{NAV.map(([n, p]) => <NavLink key={p} to={p}>{n}</NavLink>)}<NavLink to="/blog">Guides</NavLink><NavLink to="/faq">FAQ</NavLink><NavLink to="/contact-us">Contact</NavLink></nav></details>
      </div></div>
      <main id="main"><Outlet /></main>
      <footer className="site-foot"><div className="wrap">
        <div className="foot-about"><Logo />
          <p>Live online training and data consulting from Port Harcourt, Nigeria.</p>
          <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a><br /><a href={"tel:" + SITE.phone.replace(/ /g, "")}>{SITE.phone}</a></p>
          <p className="social">{Object.entries(SITE.social).map(([n, u]) => <a key={n} href={u} rel="me noopener">{n}</a>)}</p>
        </div>
        <nav aria-label="Programs"><h2>Programs</h2><ul>{PROGRAMS.map((p) => <li key={p.slug}><Link to={"/" + p.slug}>{p.name}</Link></li>)}</ul></nav>
        <nav aria-label="Learn with us"><h2>Learn with us</h2><ul>
          {[["Packages and prices", "/packages"], ["For You one-to-one", "/for-you"], ["Student stories", "/success-stories"], ["Guides", "/blog"], ["FAQ", "/faq"], ["Workshops", "/zion-tech-hub-workshop-webinar"], ["Hackathon", "/zion-tech-hub-hackathon"]].map(([n, p]) => <li key={p}><Link to={p}>{n}</Link></li>)}</ul></nav>
        <nav aria-label="Company"><h2>Company</h2><ul>
          {[["About us", "/about-us"], ["Data consulting", "/data-consultation"], ["Partner with us", "/partner-with-us"], ["Partnership program", "/zth-partnership-program"], ["Verify a certificate", "/certificates"], ["Contact us", "/contact-us"]].map(([n, p]) => <li key={p}><Link to={p}>{n}</Link></li>)}</ul></nav>
        <p className="legal">© 2026 Zion Tech Hub</p>
      </div></footer>
      <WhatsApp />
    </div>
  );
}
