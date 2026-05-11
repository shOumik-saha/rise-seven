import React, { useCallback, useEffect, useRef, useState } from "react";

const COPY = "Ready to Rise at Seven?";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

/** Completes fade-in over this fraction of section progress (horizontal slide unchanged). */
const FADE_END = 0.32;

export default function ReadyRiseSection() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const titleRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [metrics, setMetrics] = useState({ viewportW: 0, textW: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  const readMetrics = useCallback(() => {
    const viewport = viewportRef.current;
    const title = titleRef.current;
    if (!viewport || !title) return;

    const viewportW = viewport.clientWidth;
    const textW = title.offsetWidth;

    setMetrics((prev) => {
      if (Math.abs(prev.viewportW - viewportW) < 1 && Math.abs(prev.textW - textW) < 1) {
        return prev;
      }
      return { viewportW, textW };
    });
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(mq.matches);
    onChange();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  useEffect(() => {
    readMetrics();

    const viewport = viewportRef.current;
    if (!viewport || typeof ResizeObserver === "undefined") return undefined;

    const ro = new ResizeObserver(readMetrics);
    ro.observe(viewport);
    const title = titleRef.current;
    if (title) ro.observe(title);

    window.addEventListener("resize", readMetrics);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", readMetrics);
    };
  }, [readMetrics]);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      return undefined;
    }

    let frameId = 0;
    let prev = -1;

    const tick = () => {
      frameId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollable = Math.max(section.offsetHeight - vh, 1);
      const next = clamp((vh - rect.top) / (vh + scrollable), 0, 1);

      if (Math.abs(next - prev) > 0.001) {
        prev = next;
        setProgress(next);
      }
    };

    const queue = () => {
      if (!frameId) frameId = window.requestAnimationFrame(tick);
    };

    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [reducedMotion]);

  const { viewportW, textW } = metrics;
  const pad = 24;
  const vw = viewportW > 0 ? viewportW : typeof window !== "undefined" ? window.innerWidth : 0;
  const tw = textW > 0 ? textW : vw * 0.9;
  const xOffRight = vw + pad;
  const xOffLeft = -(tw + pad);
  const translateX = reducedMotion
    ? (xOffRight + xOffLeft) / 2
    : xOffRight + (xOffLeft - xOffRight) * progress;

  const fadeRaw = clamp(progress / Math.max(FADE_END, 1e-4), 0, 1);
  const fadeT = reducedMotion ? 1 : easeOutCubic(fadeRaw);
  const fadeDy = reducedMotion ? 0 : (1 - fadeT) * 22;
  const blurPx = reducedMotion ? 0 : (1 - fadeT) * 7;

  const trackStyle = {
    transform: `translate3d(${translateX}px, ${fadeDy}px, 0)`,
    opacity: fadeT,
    filter: blurPx > 0.05 ? `blur(${blurPx}px)` : "none",
  };

  return (
    <section className="ready-rise-section" ref={sectionRef} aria-labelledby="ready-rise-heading">
      <div className="ready-rise-section__sticky">
        <div className="ready-rise-section__viewport" ref={viewportRef}>
          <h2 id="ready-rise-heading" className="ready-rise-section__title" ref={titleRef}>
            <span className="ready-rise-section__track" style={trackStyle}>
              {COPY}
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
}
