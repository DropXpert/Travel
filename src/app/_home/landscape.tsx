"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "../landing.module.css";

/** Wraps the hero; exposes scroll and pointer position as CSS vars for gentle parallax. */
export function HeroParallax({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let px = 0;
    let py = 0;
    const paint = () => {
      frame = 0;
      el.style.setProperty("--sy", String(Math.min(scrollY, innerHeight)));
      el.style.setProperty("--px", px.toFixed(3));
      el.style.setProperty("--py", py.toFixed(3));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const move = (e: PointerEvent) => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; queue(); };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("scroll", queue); removeEventListener("pointermove", move); cancelAnimationFrame(frame); };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}

/** Frosts the header after scrolling and fades sections in as they enter. */
export function LandingEffects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-landing]");
    const onScroll = () => root?.toggleAttribute("data-scrolled", scrollY > 40);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.setAttribute("data-shown", ""); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    const watch = () => document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => io.observe(el));
    watch();
    // Content can change after mount (navigation, hot reload); keep watching new sections.
    const mo = new MutationObserver(watch);
    if (root) mo.observe(root, { childList: true, subtree: true });
    root?.setAttribute("data-reveal-ready", "");
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}

/** Hamburger and dropdown for small screens; same links as the desktop bar. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  return (
    <>
      <button
        type="button"
        className={styles.menuButton}
        aria-expanded={open}
        aria-controls="landing-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={22} strokeWidth={1.8} aria-hidden="true" /> : <Menu size={22} strokeWidth={1.8} aria-hidden="true" />}
      </button>
      <div id="landing-menu" className={styles.menuPanel} data-open={open || undefined} inert={!open}>
        <a href="#how-it-works" onClick={close}>How it works</a>
        <a href="#destinations" onClick={close}>Destinations</a>
        <Link href="/app" className={styles.open} onClick={close}>Open app <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </>
  );
}

type Segment = { d: string; pin: [number, number]; top: number; height: number };

/** Neat dashed route between consecutive steps, drawn in as each gap scrolls into view. */
export function HowTrail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number; segs: Segment[] }>({ w: 0, h: 0, segs: [] });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const base = el.getBoundingClientRect();
      const items = [...el.querySelectorAll("li")];
      const w = base.width;
      const segs: Segment[] = [];
      for (let i = 0; i < items.length - 1; i++) {
        const a = items[i].getBoundingClientRect();
        const b = items[i + 1].getBoundingClientRect();
        const top = a.bottom - base.top - 40;
        const bottom = b.top - base.top + 30;
        const mid = (top + bottom) / 2;
        const ltr = i % 2 === 0;
        const x1 = w * (ltr ? 0.2 : 0.8);
        const x2 = w * (ltr ? 0.62 : 0.38);
        const bend = w * 0.08 * (ltr ? 1 : -1);
        const d = `M${x1} ${top} C${x1} ${mid - 10} ${x1 + bend * 2} ${mid + 6} ${(x1 + x2) / 2} ${mid} S${x2} ${mid - 14} ${x2 + bend * .6} ${bottom}`;
        segs.push({ d, pin: [x1, top], top, height: bottom - top });
      }
      setBox({ w, h: base.height, segs });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !box.segs.length) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      box.segs.forEach((_, i) => el.style.setProperty(`--p${i}`, "1"));
      return;
    }
    let frame = 0;
    const paint = () => {
      frame = 0;
      const top = el.getBoundingClientRect().top;
      box.segs.forEach((seg, i) => {
        const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - (top + seg.top)) / (seg.height + 160)));
        el.style.setProperty(`--p${i}`, p.toFixed(4));
      });
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    addEventListener("scroll", queue, { passive: true });
    return () => { removeEventListener("scroll", queue); cancelAnimationFrame(frame); };
  }, [box]);

  return (
    <div ref={ref} className={styles.howTrailWrap}>
      {box.w > 0 && (
        <svg className={styles.howTrail} viewBox={`0 0 ${box.w} ${box.h}`} width={box.w} height={box.h} aria-hidden="true">
          <defs>
            {box.segs.map((seg, i) => (
              <mask key={i} id={`how-seg-${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width={box.w} height={box.h}>
                <path d={seg.d} pathLength={1} className={styles.howTrailMask} style={{ strokeDashoffset: `calc(1 - var(--p${i}, 0))` }} />
              </mask>
            ))}
          </defs>
          {box.segs.map((seg, i) => (
            <g key={i}>
              <path d={seg.d} className={styles.howTrailDots} mask={`url(#how-seg-${i})`} />
              <g className={styles.howTrailPinG} transform={`translate(${seg.pin[0]} ${seg.pin[1]})`} style={{ opacity: `min(1, calc(var(--p${i}, 0) * 8))` }}>
                <path d="M0 0 C-3 -5 -10 -11 -10 -18 A10 10 0 1 1 10 -18 C10 -11 3 -5 0 0 Z" />
                <circle cx="0" cy="-18" r="3.6" />
              </g>
            </g>
          ))}
        </svg>
      )}
      {children}
    </div>
  );
}
