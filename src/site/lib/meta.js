import { SITE, FOUNDER, COMPANY } from "../data/site";
import { PROGRAMS, programBySlug } from "../data/programs";
import { PACKAGES } from "../data/packages";
import { ARTICLES, articleBySlug } from "../data/articles";
import { GENERAL_FAQS, FAQ_GROUPS } from "../data/faqs";
import { PACKAGE_FAQS } from "../data/packages";

const abs = (p) => SITE.url + (p === "/" ? "/" : p);
const ORG = { "@id": SITE.url + "/#organization" };

export const organization = {
  "@type": ["EducationalOrganization", "Organization"],
  "@id": SITE.url + "/#organization",
  name: SITE.name,
  alternateName: "ZTH",
  legalName: COMPANY.legalName,
  foundingDate: COMPANY.started,
  identifier: { "@type": "PropertyValue", propertyID: "CAC registration number (Nigeria)", value: COMPANY.rc },
  url: SITE.url + "/",
  logo: SITE.url + "/icon-512.png",
  image: SITE.url + "/og.jpg",
  description: "Technology training company and data consultancy based in Port Harcourt, Nigeria, offering live 3-month programs in data analytics, data engineering, data science, AI and cybersecurity.",
  email: SITE.email,
  telephone: SITE.phone.replace(/ /g, ""),
  address: { "@type": "PostalAddress", addressLocality: "Port Harcourt", addressRegion: "Rivers State", addressCountry: "NG" },
  founder: { "@type": "Person", name: FOUNDER.name, jobTitle: FOUNDER.role, image: SITE.url + "/img/founder.webp", sameAs: [FOUNDER.linkedin] },
  sameAs: [SITE.social.LinkedIn, SITE.social.Instagram, SITE.social.Facebook, SITE.google.url],
  knowsAbout: PROGRAMS.map((p) => p.name),
};
const faqPage = (list) => ({ "@type": "FAQPage", mainEntity: list.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const crumbs = (items) => ({ "@type": "BreadcrumbList", itemListElement: [["Home", "/"], ...items].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(p) })) });
const offers = () => PACKAGES.flatMap((k) => [["USD", k.usd], ["NGN", k.ngn]].map(([c, v]) => ({ "@type": "Offer", name: k.name, category: "Paid", price: v, priceCurrency: c, url: abs("/enroll") })));
const course = (p) => ({
  "@type": "Course", "@id": abs("/" + p.slug) + "#course", name: p.name, description: p.desc, url: abs("/" + p.slug), provider: ORG, inLanguage: "en",
  teaches: p.modules.map((m) => m[0]), offers: offers(),
  hasCourseInstance: [{ "@type": "CourseInstance", courseMode: "Online", courseSchedule: { "@type": "Schedule", duration: "P3M", repeatFrequency: "Weekly", repeatCount: 12 } }],
});

const video = (id, name, description, duration) => ({ "@type": "VideoObject", name, description, thumbnailUrl: `${SITE.url}/video/${id}.jpg`, contentUrl: `${SITE.url}/video/${id}.mp4`, uploadDate: "2026-12-28T00:00:00+01:00", duration, publisher: ORG });
const VIDEOS = [
  video("onyinye", "Onyinye's Zion Tech Hub story", "Data analyst Onyinye explains how she went from feeling stuck to learning financial data analytics at Zion Tech Hub.", "PT1M30S"),
  video("summit", "Godsent Ndoma at the Africa Digital Health Summit", "Zion Tech Hub founder Godsent Ndoma speaks on a panel at the Africa Digital Health Summit.", "PT28S"),
];

const STATIC = {
  "/": { title: "Online Data, AI and Cybersecurity Training", desc: "Train here, work globally. Live online programs in data analytics, AI, data engineering and cybersecurity for global tech careers. From $110 (₦159,000).", ld: () => [{ "@type": "WebSite", "@id": SITE.url + "/#website", url: SITE.url + "/", name: SITE.name, publisher: ORG, inLanguage: "en" }, ...VIDEOS, faqPage(GENERAL_FAQS.slice(0, 6))] },
  "/programs": { title: "Tech Programs: Data, AI and Cybersecurity", desc: "Compare nine live 3-month programs in data analytics, healthcare, finance, sales, supply chain, data engineering, cybersecurity, data science and AI.", ld: () => [{ "@type": "ItemList", itemListElement: PROGRAMS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs("/" + p.slug), name: p.name })) }, crumbs([["Programs", "/programs"]])] },
  "/packages": { title: "Packages and Prices: Basic, Global Talent, For You", desc: "Compare Zion Tech Hub packages: Basic at $110 (₦159,000), Global Talent at $500 (₦727,000) and one-to-one For You training at $799 (₦1,100,000).", ld: () => [faqPage(PACKAGE_FAQS), crumbs([["Packages", "/packages"]])] },
  "/for-you": { title: "For You: One-to-One Data and Tech Training", desc: "Private data, AI or cybersecurity training planned around your schedule. One-to-one sessions at your pace for $799 (₦1,100,000).", ld: () => [{ "@type": "Service", name: "For You one-to-one training", provider: ORG, serviceType: "Private technology training", offers: offers().filter((o) => o.name === "For You"), description: "One-to-one training planned around the student's schedule." }, crumbs([["For You", "/for-you"]])] },
  "/success-stories": { title: "Student Stories and Reviews", desc: "Read what Zion Tech Hub students in healthcare, finance, sales and data science say about their training, in their own words.", ld: () => [crumbs([["Student stories", "/success-stories"]])] },
  "/faq": { title: "Frequently Asked Questions", desc: "Answers about Zion Tech Hub programs: prices, class times, how online classes work, certificates, requirements and how to choose a program.", ld: () => [faqPage(FAQ_GROUPS.flatMap((g) => g[1])), crumbs([["FAQ", "/faq"]])] },
  "/about-us": { title: "About Us: Mission, Team and Story", desc: "Zion Tech Hub is a Port Harcourt technology training company and data consultancy founded by Godsent Ndoma. Meet the team and see what we stand for.", ld: () => [{ "@type": "AboutPage", url: abs("/about-us"), mainEntity: ORG }, crumbs([["About us", "/about-us"]])] },
  "/data-consultation": { title: "Data Consulting Services in Nigeria", desc: "Data strategy, reporting, governance, warehousing and machine learning support for organisations in Nigeria and beyond. Book a consultation.", ld: () => [{ "@type": "Service", name: "Data consulting", provider: ORG, areaServed: "Nigeria", serviceType: "Data consulting", description: "Data strategy, governance, quality, integration, warehousing, business intelligence and machine learning support." }, crumbs([["Data consulting", "/data-consultation"]])] },
  "/contact-us": { title: "Contact Us by Phone, WhatsApp or Email", desc: "Talk to Zion Tech Hub about training or data consulting. Call +234 805 509 4738, message us on WhatsApp or email info@ziontechub.com.", ld: () => [{ "@type": "ContactPage", url: abs("/contact-us"), mainEntity: ORG }, crumbs([["Contact us", "/contact-us"]])] },
  "/enroll": { title: "Enroll in a Program", desc: "Choose a program and package, then register for the next Zion Tech Hub cohort. Packages start at $110 (₦159,000).", ld: () => [crumbs([["Enroll", "/enroll"]])] },
  "/blog": { title: "Guides on Data, AI and Cybersecurity Careers", desc: "Practical guides on becoming a data analyst, healthcare analytics, cybersecurity careers, portfolio projects and applying for global data jobs.", ld: () => [{ "@type": "Blog", url: abs("/blog"), name: "Zion Tech Hub guides", publisher: ORG }, crumbs([["Guides", "/blog"]])] },
  "/zion-tech-hub-hackathon": { title: "Data Hackathon for Analysts and Data Scientists", desc: "Join the Zion Tech Hub hackathon: small teams, a real-world data problem, cash prizes and work worth adding to your portfolio.", ld: () => [crumbs([["Hackathon", "/zion-tech-hub-hackathon"]])] },
  "/zion-tech-hub-workshop-webinar": { title: "Workshops and Webinars on Data and Tech", desc: "Register for the next Zion Tech Hub workshop or webinar and learn practical data and technology skills from working professionals.", ld: () => [crumbs([["Workshops", "/zion-tech-hub-workshop-webinar"]])] },
  "/zth-partnership-program": { title: "Partnership Program: Refer Learners, Earn 10%", desc: "Refer learners to Zion Tech Hub and earn 10% cash back on every successful enrollment. Your referrals get 10% off their course fee.", ld: () => [crumbs([["Partnership program", "/zth-partnership-program"]])] },
  "/partner-with-us": { title: "Partner With Us: Corporate and Community Training", desc: "Work with Zion Tech Hub on corporate training, talent development, events and community programs in Nigeria and across Africa.", ld: () => [crumbs([["Partner with us", "/partner-with-us"]])] },
  "/certificates": { title: "Verify a Zion Tech Hub Certificate", desc: "Employers and students can check a Zion Tech Hub certificate by name or certificate ID.", ld: () => [crumbs([["Verify a certificate", "/certificates"]])] },
};
export const STATIC_PATHS = Object.keys(STATIC);
export const PUBLIC_PATHS = [...STATIC_PATHS, ...PROGRAMS.map((p) => "/" + p.slug), ...ARTICLES.map((a) => "/blog/" + a.slug)];

export function getMeta(path, post) {
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  let m, type = "website", image = "/og.jpg", ld = [];
  const p = programBySlug(clean.slice(1));
  const a = clean.startsWith("/blog/") && articleBySlug(clean.slice(6));
  if (STATIC[clean]) { m = STATIC[clean]; ld = m.ld(); }
  else if (p) { m = p; ld = [course(p), faqPage(p.faqs), crumbs([["Programs", "/programs"], [p.name, "/" + p.slug]])]; }
  else if (a) {
    type = "article"; m = { title: a.metaTitle, desc: a.desc, date: a.date };
    ld = [{ "@type": "BlogPosting", headline: a.title, description: a.desc, datePublished: a.date, dateModified: a.date, author: ORG, publisher: ORG, mainEntityOfPage: abs(clean), image: abs(image), articleSection: a.category, citation: a.sources.map((s) => s[1]) }, crumbs([["Guides", "/blog"], [a.title, clean]])];
  } else if (post && clean === "/blog/" + post.slug) {
    type = "article"; m = { title: post.title, desc: post.metadescription || post.title, date: post.date };
    if (/^https:/.test(post.imageUrl || "")) image = post.imageUrl;
    ld = [{ "@type": "BlogPosting", headline: post.title, description: m.desc, datePublished: post.date, author: post.creator ? { "@type": "Person", name: post.creator } : ORG, publisher: ORG, mainEntityOfPage: abs(clean), image: image.startsWith("http") ? image : abs(image) }, crumbs([["Guides", "/blog"], [post.title, clean]])];
  } else if (clean.startsWith("/certificates/")) m = { title: "Certificate Details", desc: "Zion Tech Hub certificate verification.", noindex: true };
  else m = { title: "Page Not Found", desc: "This page doesn't exist or has moved.", noindex: true };
  return {
    title: `${m.title} | ${SITE.name}`, desc: m.desc, canonical: abs(clean), type, date: m.date, noindex: !!m.noindex,
    image: image.startsWith("http") ? image : abs(image),
    jsonld: m.noindex ? null : { "@context": "https://schema.org", "@graph": [organization, ...ld] },
  };
}
