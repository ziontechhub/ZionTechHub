import React, { Suspense, lazy, useEffect } from "react";
import { Routes, useLocation } from "react-router-dom";
import { publicRoutes } from "./site/routes";

// Staff pages load separately so visitors never download them.
const AdminApp = lazy(() => import("./AdminApp"));
const STAFF = /^\/(dashboard(\/|$)|signin\/?$|signup\/?$|create-admin\/?$)/;

export default function App() {
  const location = useLocation();
  useEffect(() => {
    window.gtag?.("config", "G-WWQH0C6XKG", { page_path: location.pathname + location.search });
  }, [location]);
  if (STAFF.test(location.pathname)) return <Suspense fallback={null}><AdminApp /></Suspense>;
  return <Routes>{publicRoutes}</Routes>;
}
