import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { SiteData } from "./site/pages/Blog";
import "./site/site.css";

const root = document.getElementById("root");
const raw = document.getElementById("zth-data")?.textContent;
const data = raw ? JSON.parse(raw) : { posts: [], post: null };
const app = (
  <SiteData.Provider value={data}>
    <BrowserRouter><App /></BrowserRouter>
  </SiteData.Provider>
);
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
