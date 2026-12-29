import React from "react";
// One small chart per program, drawn from the kind of data that program works with.
const S = { fill: "none", stroke: "currentColor", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" };
const A = "var(--sun)";
const M = {
  bars: <><path {...S} d="M8 56h48" /><rect x="12" y="34" width="9" height="18" fill="currentColor" /><rect x="27" y="22" width="9" height="30" fill="currentColor" /><rect x="42" y="10" width="9" height="42" fill={A} /></>,
  pulse: <><path {...S} d="M6 34h12l6-16 10 32 8-22 4 6h12" /><circle cx="34" cy="50" r="5" fill={A} /></>,
  line: <><path {...S} d="M8 8v48h48" /><path {...S} d="M16 44l11-12 9 7 17-22" /><circle cx="53" cy="17" r="6" fill={A} /></>,
  funnel: <><rect x="6" y="10" width="52" height="11" fill="currentColor" /><rect x="15" y="27" width="34" height="11" fill="currentColor" /><rect x="24" y="44" width="16" height="11" fill={A} /></>,
  route: <><path {...S} d="M14 50h22a10 10 0 0 0 0-20H26a10 10 0 0 1 0-20h22" /><circle cx="13" cy="50" r="6" fill="currentColor" /><circle cx="50" cy="10" r="6" fill={A} /></>,
  pipes: <><path {...S} d="M8 16h14l14 16h20M8 48h14l14-16" /><rect x="4" y="10" width="12" height="12" fill="currentColor" /><rect x="4" y="42" width="12" height="12" fill="currentColor" /><rect x="47" y="25" width="14" height="14" fill={A} /></>,
  shield: <><path {...S} d="M32 6l22 8v16c0 14-9 23-22 28C19 53 10 44 10 30V14z" /><path d="M22 31l8 8 13-15" fill="none" stroke={A} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></>,
  scatter: <><path {...S} d="M8 8v48h48" /><g fill="currentColor"><circle cx="19" cy="45" r="4" /><circle cx="27" cy="36" r="4" /><circle cx="31" cy="46" r="4" /><circle cx="38" cy="30" r="4" /></g><circle cx="49" cy="17" r="6" fill={A} /></>,
  nodes: <><path {...S} strokeWidth="3" d="M12 16l20 0M12 16l20 32M12 48l20-32M12 48h20M32 16l20 16M32 48l20-16" /><g fill="currentColor"><circle cx="12" cy="16" r="6" /><circle cx="12" cy="48" r="6" /><circle cx="32" cy="16" r="6" /><circle cx="32" cy="48" r="6" /></g><circle cx="53" cy="32" r="7" fill={A} /></>,
};
export default function Mark({ name }) {
  return <svg className="mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">{M[name]}</svg>;
}
