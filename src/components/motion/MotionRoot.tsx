"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const PENDING = "[data-reveal]:not(.in),[data-stagger]:not(.in)";
const expoOut = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));
const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));

/** Counts a [data-count] element up from 0 to its server-rendered value. */
function countUp(el: HTMLElement) {
  const to = Number(el.dataset.count);
  if (!Number.isFinite(to) || to <= 0) return;
  const t0 = performance.now();
  const tick = (now: number) => {
    const p = Math.min(1, (now - t0) / 1400);
    el.textContent = String(Math.round(to * expoOut(p)));
    if (p < 1) requestAnimationFrame(tick);
  };
  el.textContent = "0";
  requestAnimationFrame(tick);
}

/**
 * The header lives in the layout, which is not re-rendered on client navigations: re-mark the
 * active section ([data-match]) and point the language switch at the new page.
 */
function syncHeader(pathname: string) {
  const inSection = (m: string) => pathname === m || pathname.startsWith(`${m}/`);
  document.querySelectorAll<HTMLElement>("[data-match]").forEach((el) => {
    el.toggleAttribute("data-active", (el.dataset.match ?? "").split(" ").some(inSection));
  });
  document.querySelectorAll<HTMLAnchorElement>("a[data-switch-locale]").forEach((a) => {
    const other = a.dataset.switchLocale;
    if (other) a.setAttribute("href", pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${other}`));
  });
}

/**
 * The site's one motion script. All movement lives in CSS (src/app/motion.css); this island only
 * flips state:
 * - scroll reveals: [data-reveal] / [data-stagger] get .in on entering the viewport, then .done
 *   (which hands transitions back to the element's own hover styles); [data-count] counts up
 * - [data-live] decoration gets [data-offscreen] (paused) while out of view
 * - html[data-at-top] drives the transparent → solid, full → compact header
 * - fine pointers only: pointer spotlight on .card-fx, 3D tilt on [data-tilt], magnetic [data-magnetic]
 * - the brand marquee's pause button, and a progress bar plus fade for client navigations
 */
export function MotionRoot() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const api = useRef<{ scan: () => void; finish: () => void } | null>(null);
  const prev = useRef(pathname);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("motion-ready");
    const motion = html.classList.contains("motion");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };

    // Reveals: once per element, a little before it is fully in view.
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          reveal.unobserve(el);
          el.classList.add("in");
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
          later(() => el.classList.add("done"), 1700);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    const live = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.toggleAttribute("data-offscreen", !e.isIntersecting);
    });
    const scan = () => {
      reveal.disconnect();
      live.disconnect();
      if (motion) document.querySelectorAll(PENDING).forEach((el) => reveal.observe(el));
      document.querySelectorAll("[data-live]").forEach((el) => live.observe(el));
    };
    scan();

    // Header: transparent and full height at the very top, solid and compact once scrolled.
    const sentinel = document.querySelector("[data-top-sentinel]");
    const top = new IntersectionObserver(([e]) => html.toggleAttribute("data-at-top", e.isIntersecting));
    if (sentinel) top.observe(sentinel);
    else html.removeAttribute("data-at-top");

    // Pointer effects, batched to one read/write pass per frame.
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let raf = 0;
    let last: PointerEvent | null = null;
    let card: HTMLElement | null = null;
    let mag: HTMLElement | null = null;
    const untilt = (el: HTMLElement) => {
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    };
    const unmag = (el: HTMLElement) => {
      el.style.removeProperty("--tx");
      el.style.removeProperty("--ty");
    };
    const frame = () => {
      raf = 0;
      const e = last;
      if (!e) return;
      const t = e.target instanceof Element ? e.target : null;
      const c = t?.closest<HTMLElement>(".card-fx") ?? null;
      if (c !== card) {
        if (card) untilt(card);
        card = c;
      }
      if (c) {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        c.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        if (c.hasAttribute("data-tilt") && !reduce.matches) {
          c.style.setProperty("--rx", `${((0.5 - y) * 6).toFixed(2)}deg`);
          c.style.setProperty("--ry", `${((x - 0.5) * 7).toFixed(2)}deg`);
        }
      }
      const m = t?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (m !== mag) {
        if (mag) unmag(mag);
        mag = m;
      }
      if (m && !reduce.matches) {
        const r = m.getBoundingClientRect();
        m.style.setProperty("--tx", `${clamp((e.clientX - r.left - r.width / 2) * 0.2, 6).toFixed(1)}px`);
        m.style.setProperty("--ty", `${clamp((e.clientY - r.top - r.height / 2) * 0.3, 4).toFixed(1)}px`);
      }
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => {
      if (card) untilt(card);
      if (mag) unmag(mag);
      card = mag = null;
    };
    if (fine) {
      document.addEventListener("pointermove", onMove, { passive: true });
      html.addEventListener("pointerleave", onLeave);
    }

    // Navigation progress: starts on an internal link click, finishes when the route changes.
    const el = bar.current;
    let failsafe = 0;
    const finish = () => {
      if (!el || el.dataset.state !== "loading") return;
      window.clearTimeout(failsafe);
      el.dataset.state = "done";
      later(() => {
        if (el.dataset.state === "done") el.dataset.state = "idle";
      }, 700);
    };
    const start = () => {
      if (!el) return;
      el.dataset.state = "idle";
      void el.offsetWidth; // restart the bar from zero
      el.dataset.state = "loading";
      window.clearTimeout(failsafe);
      failsafe = window.setTimeout(finish, 10000);
    };
    // Capture phase: runs before next/link handles (and prevents) the click.
    const onClick = (e: MouseEvent) => {
      const t = e.target instanceof Element ? e.target : null;
      const toggle = t?.closest<HTMLElement>("[data-marquee-toggle]");
      if (toggle) {
        const wrap = toggle.closest("[data-marquee]");
        const paused = !wrap?.hasAttribute("data-paused");
        wrap?.toggleAttribute("data-paused", paused);
        toggle.textContent = (paused ? toggle.dataset.play : toggle.dataset.pause) ?? "";
        return;
      }
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = t?.closest("a");
      if (!a?.href || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return; // files: sitemap, llms.txt, PDFs
      start();
    };
    document.addEventListener("click", onClick, true);

    api.current = { scan, finish };
    return () => {
      reveal.disconnect();
      live.disconnect();
      top.disconnect();
      document.removeEventListener("pointermove", onMove);
      html.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("click", onClick, true);
      cancelAnimationFrame(raf);
      window.clearTimeout(failsafe);
      timers.forEach((id) => window.clearTimeout(id));
      api.current = null;
    };
  }, []);

  // GSAP scroll scenes (scenes.ts): fetched on idle, only for pages that declare [data-scene],
  // so GSAP is never part of first-load JS; rebuilt for each page, reverted when it leaves.
  useEffect(() => {
    // html.story outlives the 3 s failsafe (init.ts), so a slow page still gets its storyline.
    const html = document.documentElement;
    if (!(html.classList.contains("motion") || html.classList.contains("story")) || !document.querySelector("[data-scene]")) return;
    let undo: (() => void) | undefined;
    let gone = false;
    const start = () => {
      import("./scenes")
        .then((m) => m.mountScenes())
        .then((u) => (gone ? u() : (undo = u)))
        .catch(() => html.classList.remove("story")); // the CSS fallbacks take over: the hero stacks
    };
    const idle = "requestIdleCallback" in window;
    const id = idle ? window.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 1500);
    return () => {
      gone = true;
      if (idle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
      undo?.();
    };
  }, [pathname]);

  // Client navigation: finish the bar, watch the new page's reveals, fade the new content in.
  useLayoutEffect(() => {
    if (prev.current === pathname) return;
    prev.current = pathname;
    syncHeader(pathname);
    document.querySelectorAll("details.menu[open]").forEach((d) => d.removeAttribute("open"));
    api.current?.finish();
    api.current?.scan();
    const main = document.getElementById("main");
    if (main && document.documentElement.classList.contains("motion")) {
      main.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
    }
  }, [pathname]);

  return <div ref={bar} className="nav-progress" data-state="idle" aria-hidden="true" />;
}
