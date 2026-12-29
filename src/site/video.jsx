import React, { useEffect, useRef, useState } from "react";

const Play = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6a.6.6 0 0 0 .9.5l11-6.8a.6.6 0 0 0 0-1l-11-6.8a.6.6 0 0 0-.9.5z" fill="currentColor" /></svg>;

// Loops silently while it is on screen. The button restarts it with sound.
export function ClassVideo() {
  const ref = useRef(null), [sound, setSound] = useState(false), [ready, setReady] = useState(false);
  useEffect(() => {
    const v = ref.current;
    setReady(true);
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const toggle = () => {
    const v = ref.current, on = !sound;
    v.muted = !on;
    if (on) { document.querySelectorAll("video").forEach((o) => { if (o !== v) o.pause(); }); v.currentTime = 0; v.play().catch(() => {}); }
    setSound(on);
  };
  return (
    <div className="classvid">
      <video ref={ref} src="/video/class.mp4" poster="/video/class.jpg" width="1188" height="450" loop playsInline preload="none" aria-label="A live Zion Tech Hub Data Science and AI class, with Python code shared on screen" />
      {ready && <button type="button" onClick={toggle} aria-pressed={sound}><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9.5v5h3.5L12 18.5V5.5L7.5 9.5z" fill="currentColor" />{sound ? <path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7.5 7.5 0 0 1 0 10" /> : <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" />}</svg>{sound ? "Sound on" : "Tap for sound"}</button>}
    </div>
  );
}
// Shows a still picture until someone presses play, so the video file is only downloaded when wanted.
export function VideoCard({ name, w, h, label }) {
  const ref = useRef(null), [on, setOn] = useState(false);
  const play = () => { document.querySelectorAll("video").forEach((o) => { if (o !== ref.current) o.pause(); }); setOn(true); ref.current.play().catch(() => {}); ref.current.focus(); };
  return (
    <div className="vid">
      <video ref={ref} src={`/video/${name}.mp4`} poster={`/video/${name}.jpg`} width={w} height={h} controls={on} playsInline preload="none" aria-label={label} tabIndex={on ? 0 : -1} />
      {!on && <button type="button" onClick={play} aria-label={"Play video: " + label}><span><Play /></span></button>}
    </div>
  );
}
