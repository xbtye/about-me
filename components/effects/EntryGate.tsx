"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

const HOLD_MS = 1400;

export default function EntryGate() {
  const [entered, setEntered] = useState(false);
  const [progress, setProgress] = useState(0);
  const frame = useRef<number | null>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    const release = () => window.dispatchEvent(new Event("site:hold-end"));
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, []);

  function stopHold() {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    if (!entered) setProgress(0);
  }

  function tick(now: number) {
    const next = Math.min((now - startedAt.current) / HOLD_MS, 1);
    setProgress(next);
    if (next >= 1) {
      setEntered(true);
      window.dispatchEvent(new Event("site:enter"));
      return;
    }
    frame.current = requestAnimationFrame(tick);
  }

  function startHold(event: PointerEvent<HTMLDivElement>) {
    if (entered || frame.current !== null) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.setPointerCapture(event.pointerId);
    startedAt.current = performance.now();
    window.dispatchEvent(new Event("site:hold-start"));
    frame.current = requestAnimationFrame(tick);
  }

  return <div className={`entry-gate ${entered ? "entry-gate-exit" : ""}`} aria-hidden={entered} onPointerDown={(event) => startHold(event)} onPointerUp={stopHold} onPointerCancel={stopHold}>
    <div className="entry-stars" aria-hidden="true" />
    <div className="entry-hold" role="button" tabIndex={0} onContextMenu={(event) => event.preventDefault()} aria-label="Press and hold to enter the website">
      <span className="entry-label">{progress >= 1 ? "welcome" : "hold to enter"}</span>
      <span className="entry-progress-track" aria-hidden="true"><span className="entry-progress-fill" style={{ transform: `scaleX(${progress})` }} /></span>
      <span className="entry-caption">sound on</span>
    </div>
  </div>;
}
