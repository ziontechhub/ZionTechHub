import React from "react";
import { Route, Navigate } from "react-router-dom";
import Layout from "./Layout";
import { PROGRAMS } from "./data/programs";
import Home from "./pages/Home";
import Program from "./pages/Program";
import { Programs, Packages, ForYou, Stories, FaqPage, About, Contact, PartnerWithUs, NotFound } from "./pages/Info";
import { Blog, Article } from "./pages/Blog";
import { Enroll, Consulting, PartnerProgram, Workshop, Hackathon, Certificates, CertificatePage } from "./pages/Forms";

const PAGES = { programs: Programs, packages: Packages, "for-you": ForYou, "success-stories": Stories, faq: FaqPage, "about-us": About, "contact-us": Contact, "partner-with-us": PartnerWithUs, enroll: Enroll, "data-consultation": Consulting, "zth-partnership-program": PartnerProgram, "zion-tech-hub-workshop-webinar": Workshop, "zion-tech-hub-hackathon": Hackathon, blog: Blog, certificates: Certificates };
export const OLD_PATHS = { "/consult": "/data-consultation", "/partnerwithus": "/partner-with-us", "/advanced-data-analytics": "/data-analytics", "/data-science-course": "/data-science-and-ai", "/machine-learning-course": "/ai-ml-engineering", "/data-analystics-training": "/data-analytics", "/cloud-computing-course": "/programs", "/web-development-training": "/programs", "/ai-automation": "/ai-ml-engineering", "/courses": "/programs", "/certificate": "/certificates", "/partnership-program": "/zth-partnership-program", "/zion-tech-hub-weekend-webinar": "/zion-tech-hub-workshop-webinar" };

export const publicRoutes = (
  <Route path="/" element={<Layout />}>
    <Route index element={<Home />} />
    {Object.entries(PAGES).map(([p, C]) => <Route key={p} path={p} element={<C />} />)}
    {PROGRAMS.map((p) => <Route key={p.slug} path={p.slug} element={<Program key={p.slug} slug={p.slug} />} />)}
    <Route path="blog/:slug" element={<Article />} />
    <Route path="certificates/:slug" element={<CertificatePage />} />
    {Object.entries(OLD_PATHS).map(([a, b]) => <Route key={a} path={a.slice(1)} element={<Navigate to={b} replace />} />)}
    <Route path="*" element={<NotFound />} />
  </Route>
);
