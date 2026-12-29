// Turns every public page into complete HTML so search engines and AI tools can read it without running JavaScript.
import fs from "node:fs/promises";
import path from "node:path";
import sanitize from "sanitize-html";
import { firebaseConfig as cfg } from "../src/lib/Config/firebaseConfig.js";
import { render, getMeta, PUBLIC_PATHS, ARTICLES, PROGRAMS, PACKAGES, SITE, FAQ_GROUPS, fmtNgn } from "../dist-ssr/entry-server.js";

const template = await fs.readFile("dist/index.html", "utf8");
const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

function head(m) {
  return [
    `<title>${esc(m.title)}</title>`, `<meta name="description" content="${esc(m.desc)}" />`,
    `<meta name="robots" content="${m.noindex ? "noindex" : "index, follow, max-image-preview:large"}" />`,
    m.noindex ? "" : `<link rel="canonical" href="${esc(m.canonical)}" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`, `<meta property="og:type" content="${m.type}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`, `<meta property="og:description" content="${esc(m.desc)}" />`,
    `<meta property="og:url" content="${esc(m.canonical)}" />`, `<meta property="og:image" content="${esc(m.image)}" />`,
    m.date ? `<meta property="article:published_time" content="${m.date}" />` : "",
    `<meta name="twitter:card" content="summary_large_image" />`,
    m.jsonld ? `<script type="application/ld+json">${json(m.jsonld)}</script>` : "",
  ].filter(Boolean).join("\n  ");
}
const page = (m, app, data) => template
  .replace(/<!--head-->[\s\S]*?<!--\/head-->/, () => head(m))
  .replace("<!--app-->", () => app)
  .replace("<!--data-->", () => (data ? `<script type="application/json" id="zth-data">${json(data)}</script>` : ""));
async function write(p, html) {
  const file = path.join("dist", p === "/" ? "index.html" : p.slice(1) + ".html");
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html);
}

// Articles written in the dashboard. If the database can't be reached the build still succeeds and the pages load in the browser.
async function dashboardPosts() {
  const out = [];
  const val = (v) => v?.stringValue ?? v?.timestampValue ?? "";
  try {
    let token = "";
    do {
      const r = await fetch(`https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/(default)/documents/blogs?pageSize=50&key=${cfg.apiKey}${token && "&pageToken=" + encodeURIComponent(token)}`, { signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const d = await r.json();
      for (const doc of d.documents || []) {
        const f = doc.fields || {}, slug = val(f.slug);
        if (!/^[a-z0-9][\w-]*$/i.test(slug) || !val(f.title)) continue;
        out.push({
          slug, title: val(f.title), metadescription: val(f.metadescription), category: val(f.category), creator: val(f.creator), alt: val(f.alt), imageUrl: val(f.imageUrl), date: val(f.createdAt).slice(0, 10),
          html: sanitize(val(f.details), { allowedTags: sanitize.defaults.allowedTags.concat(["img", "h1", "h2", "u"]), allowedAttributes: { a: ["href", "target", "rel"], img: ["src", "alt"], "*": ["id"] }, allowedSchemes: ["http", "https", "mailto", "tel"], transformTags: { h1: "h2" } }),
        });
      }
      token = d.nextPageToken || "";
    } while (token);
    console.log(`Dashboard articles: ${out.length}`);
  } catch (e) { console.warn("Dashboard articles skipped:", e.message); }
  const own = new Set(ARTICLES.map((a) => a.slug));
  return out.filter((p) => !own.has(p.slug)).sort((a, b) => b.date.localeCompare(a.date));
}
const posts = await dashboardPosts();
const list = posts.map(({ html, ...p }) => p);

for (const p of PUBLIC_PATHS) {
  const data = p === "/blog" ? { posts: list, post: null } : undefined;
  await write(p, page(getMeta(p), render(p, data), data));
}
for (const post of posts) {
  const p = "/blog/" + post.slug, data = { posts: [], post };
  await write(p, page(getMeta(p, post), render(p, data), data));
}
const nf = getMeta("/404");
await write("/404", page(nf, render("/404")));
// Empty shells for pages that only exist in the browser.
await write("/app", page({ ...getMeta("/blog"), title: SITE.name, noindex: false, canonical: "", jsonld: null }, "").replace(/\s*<link rel="canonical"[^>]*>|\s*<meta property="og:url"[^>]*>/g, ""));
await write("/staff", page({ ...nf, title: "Staff | " + SITE.name, desc: "" }, ""));

const urls = [...PUBLIC_PATHS.map((p) => [p, ARTICLES.find((a) => "/blog/" + a.slug === p)?.date || SITE.updated]), ...posts.map((p) => ["/blog/" + p.slug, p.date])];
await fs.writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([p, d]) => `  <url><loc>${SITE.url}${p}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`);

const link = (n, p, d) => `- [${n}](${SITE.url}${p}): ${d}`;
await fs.writeFile("dist/llms.txt", `# Zion Tech Hub

> Zion Tech Hub is a technology training company and data consultancy based in Port Harcourt, Nigeria. It runs live 3-month programs in data analytics, data engineering, data science, AI and cybersecurity, with analytics programs built around specific industries.

All classes are live and 100% online. Zion Tech Hub has trained more than 2,000 data professionals from over 31 countries. Every program is offered in three packages at the same price.

## Packages
${PACKAGES.map((k) => `- ${k.name}: $${k.usd} (${fmtNgn(k.ngn)}). ${k.line} Includes: ${k.includes.join("; ")}.`).join("\n")}

## Programs
${PROGRAMS.map((p) => link(p.name, "/" + p.slug, p.short)).join("\n")}

## Guides
${ARTICLES.map((a) => link(a.title, "/blog/" + a.slug, a.desc)).join("\n")}

## Company
${link("Packages and prices", "/packages", "Full comparison of the three packages.")}
${link("About", "/about-us", "Mission, vision and team.")}
${link("Student stories", "/success-stories", "Testimonials in students' own words.")}
${link("Data consulting", "/data-consultation", "Services for organisations.")}
${link("Contact", "/contact-us", `${SITE.email}, ${SITE.phone}, WhatsApp ${SITE.whatsapp}.`)}

## Common questions
${FAQ_GROUPS.flatMap((g) => g[1]).map(([q, a]) => `### ${q}\n${a}`).join("\n\n")}
`);
await fs.rm("dist-ssr", { recursive: true, force: true });
console.log(`Wrote ${urls.length} pages, sitemap.xml and llms.txt`);
