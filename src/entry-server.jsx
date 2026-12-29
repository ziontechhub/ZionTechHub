import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Routes } from "react-router-dom";
import { publicRoutes } from "./site/routes";
import { SiteData } from "./site/pages/Blog";

export function render(path, data = { posts: [], post: null }) {
  return renderToString(
    <SiteData.Provider value={data}><StaticRouter location={path}><Routes>{publicRoutes}</Routes></StaticRouter></SiteData.Provider>
  );
}
export { getMeta, PUBLIC_PATHS } from "./site/lib/meta";
export { ARTICLES } from "./site/data/articles";
export { PROGRAMS } from "./site/data/programs";
export { PACKAGES, fmtNgn } from "./site/data/packages";
export { SITE } from "./site/data/site";
export { FAQ_GROUPS } from "./site/data/faqs";
