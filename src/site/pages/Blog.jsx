import React, { useContext, useEffect, useState, createContext } from "react";
import { Link, useParams } from "react-router-dom";
import { ARTICLES, articleBySlug } from "../data/articles";
import { programBySlug } from "../data/programs";
import { PageHead, Cta, Crumbs } from "../ui";
import { Markdown, headings, slugify } from "../lib/md";
import { NotFound } from "./Info";

export const SiteData = createContext({ posts: [], post: null });
const fmt = (d) => { const x = new Date(d); return isNaN(x) ? "" : x.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }); };
const toPost = (d) => ({ slug: d.slug, title: d.title, metadescription: d.metadescription || "", category: d.category || "", creator: d.creator || "", alt: d.alt || "", imageUrl: d.imageUrl || "", date: d.createdAt?.toDate ? d.createdAt.toDate().toISOString().slice(0, 10) : "" });

export function Blog() {
  const { posts: initial } = useContext(SiteData);
  const [posts, setPosts] = useState(initial);
  useEffect(() => {
    let on = true;
    import("../lib/db").then(async ({ db, fs }) => {
      const s = await fs.getDocs(fs.collection(db, "blogs"));
      const list = s.docs.map((d) => toPost(d.data())).filter((p) => p.slug && p.title).sort((a, b) => b.date.localeCompare(a.date));
      if (on && list.length) setPosts(list);
    }).catch(() => {});
    return () => { on = false; };
  }, []);
  const own = new Set(ARTICLES.map((a) => a.slug));
  return (
    <>
      <PageHead crumbs={[["Guides", "/blog"]]} title="Guides to data, AI and cybersecurity careers" hl="Guides" lead="Practical advice you can use, whether or not you join a program." />
      <section className="section"><div className="wrap"><ul className="articles list">
        {ARTICLES.map((a) => <li key={a.slug}><Link to={"/blog/" + a.slug}><h2>{a.title}</h2><p>{a.desc}</p><span className="cat">{a.category}</span></Link></li>)}
        {posts.filter((p) => !own.has(p.slug)).map((p) => <li key={p.slug}><Link to={"/blog/" + p.slug}><h2>{p.title}</h2><p>{p.metadescription}</p><span className="cat">{p.category}{p.date && ", " + fmt(p.date)}</span></Link></li>)}
      </ul></div></section>
      <Cta title="Learn it with a class" text="Turn reading into practice in a live 3-month program." to="/programs" label="See the programs" />
    </>
  );
}
function StaticArticle({ a }) {
  const p = programBySlug(a.program);
  return (
    <article>
      <header className="arthead"><div className="wrap narrow"><Crumbs items={[["Guides", "/blog"], [a.title, ""]]} /><h1>{a.title}</h1><p className="byline">By Zion Tech Hub. Published <time dateTime={a.date}>{fmt(a.date)}</time>.</p></div></header>
      <div className="wrap artgrid">
        <nav className="toc" aria-label="On this page"><h2>On this page</h2><ul>{headings(a.body).map((h) => <li key={h}><a href={"#" + slugify(h)}>{h}</a></li>)}</ul></nav>
        <div className="prose">
          <aside className="takeaways"><h2>In short</h2><ul>{a.takeaways.map((t) => <li key={t}>{t}</li>)}</ul></aside>
          <Markdown body={a.body} />
          {a.sources.length > 0 && <><h2 id="sources">Sources</h2><ul>{a.sources.map(([n, u]) => <li key={u}><a href={u} rel="noopener">{n}</a></li>)}</ul></>}
        </div>
      </div>
      <Cta title={p.name + " at Zion Tech Hub"} text={p.short + " Live, 3 months, from $110 (₦159,000)."} to={"/" + p.slug} label="See the program" />
    </article>
  );
}
function RemoteArticle({ slug }) {
  const { post: initial } = useContext(SiteData);
  const [post, setPost] = useState(initial?.slug === slug ? initial : undefined);
  useEffect(() => {
    if (post) return;
    let on = true;
    Promise.all([import("../lib/db"), import("dompurify")]).then(async ([{ db, fs }, { default: clean }]) => {
      const s = await fs.getDocs(fs.query(fs.collection(db, "blogs"), fs.where("slug", "==", slug)));
      if (!on) return;
      if (s.empty) return setPost(null);
      const d = s.docs[0].data();
      setPost({ ...toPost(d), html: clean.sanitize(d.details || "") });
      document.title = d.title + " | Zion Tech Hub";
      if (d.metadescription) document.querySelector('meta[name="description"]')?.setAttribute("content", d.metadescription);
    }).catch(() => on && setPost(null));
    return () => { on = false; };
  }, [slug]);
  if (post === undefined) return <div className="wrap loading" role="status">Loading the article</div>;
  if (!post) return <NotFound />;
  return (
    <article>
      <header className="arthead"><div className="wrap narrow"><Crumbs items={[["Guides", "/blog"], [post.title, ""]]} /><h1>{post.title}</h1><p className="byline">{post.creator && `By ${post.creator}. `}{post.date && <>Published <time dateTime={post.date}>{fmt(post.date)}</time>.</>}</p></div></header>
      <div className="wrap narrow prose">{post.imageUrl && <img className="cover" src={post.imageUrl} alt={post.alt} />}<div className="remote" dangerouslySetInnerHTML={{ __html: post.html }} /></div>
      <Cta title="Learn it with a class" text="Turn reading into practice in a live 3-month program." to="/programs" label="See the programs" />
    </article>
  );
}
export function Article() {
  const { slug } = useParams();
  const a = articleBySlug(slug);
  return a ? <StaticArticle a={a} /> : <RemoteArticle key={slug} slug={slug} />;
}
