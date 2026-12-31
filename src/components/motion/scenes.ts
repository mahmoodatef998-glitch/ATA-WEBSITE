/**
 * Scroll scenes that CSS cannot do the same way in every browser (scrubbed timelines, velocity).
 * Loaded by MotionRoot with a dynamic import on idle, and only on pages that carry [data-scene],
 * so GSAP never weighs on first-load JS or LCP. While it runs, html.gsap tells motion.css to stand
 * its own scroll-linked fallbacks down. Everything is reverted on route change and under reduced motion.
 * An element may carry several scene names (data-scene="read depth").
 *
 *   hero     every page hero: copy drifts up, the drawing card lifts and tilts, light and grid move at
 *            different depths as the hero scrolls away ([data-part] copy/visual/light/grid; any may be absent)
 *   process  (home) connector fills with scroll, each step lights up as the line reaches it,
 *            and the drawing in the sticky column ([data-scrub-draw]) is drawn by the scroll
 *   marquee  (home) brand names speed up and lean with scroll velocity, then settle
 *   depth    [data-depth] children drift at a slower depth; the value is the travel in px (default 22),
 *            768 px and up
 *   read     long pages: the bar under the header (.read-progress > span) fills as [data-part="body"] is read,
 *            and the "On this page" list ([data-part="toc"]) follows the section in view
 *   cta      closing band: its circuit trace ([data-scrub-draw]) is drawn by the scroll, then current runs
 *   cine     (home hero, src/components/home/CineHero.tsx) on every screen at least 520 px tall, phones included
 *            (html.story, set before the first paint): the CSS pins the stage and this turns a drum of five photos,
 *            one face per scene, with word-by-word headlines, a counter, a progress line, a scene index (wide
 *            screens) and settling on each scene. On small screens it also loads the sharp scene-1 photo at the
 *            visitor's first scroll or tap (until then a blurred preview, so the copy stays the LCP element).
 *            Reduced motion and very short windows get stacked scenes (no script needed).
 *   genset   (home "Generator solutions", src/components/home/GensetHero.tsx) on screens ≥ 1024 × 640: the CSS pins the stage
 *            (sticky) and this scrubs the part captions and the model card across the hero's scroll track, and
 *            loads the 3D set (src/components/three/genset-hero.ts, its own chunk) which it drives with the same
 *            scroll. Smaller screens get the plain hero drift (and a button that plays the 3D assembly).
 */
import { STAGES, webglAvailable } from "../three/stages";

type Cleanup = () => void;

const SHAPES = ":is(path, rect, circle, line, polyline, ellipse):not(.flow *)";

export async function mountScenes(): Promise<Cleanup> {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const html = document.documentElement;
  const all = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)] as T[];
  const scenes = (name: string) => all(`[data-scene~="${name}"]`);

  /** Strokes inside [data-scrub-draw] are drawn by the scroll; the current (.flow) switches on at the end. */
  const scrubDraw = (root: Element, trigger: Element, start: string, end: string) => {
    for (const art of all("[data-scrub-draw]", root)) {
      const shapes = all<SVGGeometryElement>(SHAPES, art);
      if (!shapes.length) continue;
      const tl = gsap.timeline({ scrollTrigger: { trigger, start, end, scrub: 0.6 } });
      tl.fromTo(shapes, { strokeDashoffset: 1400 }, { strokeDashoffset: 0, ease: "none", stagger: 0.03 });
      const flow = art.querySelector(".flow");
      if (flow) tl.fromTo(flow, { opacity: 0 }, { opacity: 1, duration: 0.15 });
    }
  };

  /**
   * Home "Generator solutions" (GensetHero.tsx): one scrubbed timeline 0–1 over the section's scroll track. A short lead-in, then the
   * part captions follow the 3D stages (src/components/three/stages.ts) and the model card closes the story.
   * The 3D set itself loads on top (src/components/three/genset-hero.ts) where WebGL works; without it the
   * captions still run over the poster.
   */
  const gensetScene = (root: HTMLElement): Cleanup => {
    const q = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel);
    const steps = new Map(all("[data-step]", root).map((el) => [el.dataset.step ?? "", el] as const));
    const dots = all("[data-dot]", root);
    const LEAD = 0.07;
    const END = 0.97;
    const sOf = (p: number) => LEAD + p * (END - LEAD); // scene progress → scroll progress
    const pOf = (s: number) => gsap.utils.clamp(0, 1, (s - LEAD) / (END - LEAD));
    const at = STAGES.map((st) => sOf(st.a));
    const state = { s: 0 };
    let hero: { setProgress: (p: number) => void; dispose: () => void } | null = null;
    let dead = false;

    const tl = gsap.timeline({
      defaults: { ease: "power2.out", duration: 0.016 },
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.7,
        onUpdate: (self) => dots.forEach((d, i) => d.toggleAttribute("data-on", self.progress >= at[i] - 0.002)),
      },
    });
    tl.to(state, { s: 1, duration: 1, ease: "none", onUpdate: () => hero?.setProgress(pOf(state.s)) }, 0);
    tl.to([q("[data-part='intro']"), q(".g3d-hint")], { autoAlpha: 0, y: -18, duration: 0.03, ease: "power2.in" }, 0.025);
    STAGES.forEach((st, i) => {
      const el = steps.get(st.key);
      if (!el) return;
      tl.fromTo(el, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0 }, at[i] + 0.004);
      if (i < STAGES.length - 1) tl.to(el, { autoAlpha: 0, y: -14, duration: 0.012, ease: "power2.in" }, at[i + 1] - 0.014);
    });
    const fill = q(".g3d-rail-fill");
    if (fill) tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: at[at.length - 1] - at[0] }, at[0]);
    // The card takes the whole slot: the rail under it steps aside.
    tl.to(q(".g3d-rail"), { autoAlpha: 0, duration: 0.012 }, at[at.length - 1]);

    if (webglAvailable()) {
      import("../three/genset-hero")
        .then((m) => (dead ? null : m.mountGensetHero(root, "scroll")))
        .then((h) => {
          if (dead) return void h?.dispose();
          hero = h;
          hero?.setProgress(pOf(state.s));
        })
        .catch(() => {}); // the poster stays
    }

    return () => {
      dead = true;
      hero?.dispose();
      hero = null;
      dots.forEach((d) => d.removeAttribute("data-on"));
    };
  };

  /**
   * Home hero (CineHero.tsx), where the CSS pins it: one scrubbed timeline 0 → (scenes − 1) over the section's
   * scroll track. The photos are the faces of a drum (five faces, 72° apart) that the scroll turns one face per
   * scene: the face in front tips up and away while the next rolls up from below, darkening as they turn and
   * drifting inside their frames. Each headline rises word by word as its face arrives; the counter, the progress
   * line and the index follow; the scroll settles on each scene. A click in the index, the scroll cue or focus
   * inside a scene's copy brings that scene to the front.
   */
  const cineScene = (root: HTMLElement): Cleanup => {
    const stage = root.querySelector<HTMLElement>(".cine-stage");
    const items = all(".cine-scene", root);
    const n = items.length;
    if (!stage || n < 2) return () => {};
    const faces = items.map((s) => s.querySelector<HTMLElement>(".cine-face"));
    const imgs = items.map((s) => all(".cine-img", s));
    const cur = root.querySelector<HTMLElement>("[data-cine-cur]");
    const bar = root.querySelector<HTMLElement>(".cine-progress > span");
    const go = all<HTMLAnchorElement>("[data-cine-go]", root);
    const next = root.querySelector<HTMLAnchorElement>("[data-cine-next]");
    const STEP = 360 / n;
    let r = 0; // the drum's apothem: each face sits r in front of the axis
    const measure = () => void (r = stage.clientHeight / (2 * Math.tan(Math.PI / n)));
    const state = { p: 0 };
    let shown = -1;

    const render = () => {
      const p = state.p;
      faces.forEach((f, i) => {
        if (!f) return;
        const d = p - i; // 0 in front, +1 turned away above, −1 waiting below
        const on = Math.abs(d) < 1;
        f.style.visibility = on ? "visible" : "hidden";
        if (!on) return;
        f.style.transform = `translate3d(0,0,${-r}px) rotateX(${(d * STEP).toFixed(3)}deg) translate3d(0,0,${r}px)`;
        f.style.setProperty("--tilt", Math.abs(d).toFixed(3));
        const move = `translate3d(0,${(d * 7).toFixed(2)}%,0) scale(${(1.04 + Math.abs(d) * 0.1).toFixed(3)})`;
        for (const img of imgs[i] ?? []) img.style.transform = move;
      });
      if (bar) bar.style.transform = `scaleX(${(p / (n - 1)).toFixed(4)})`;
      const k = Math.round(gsap.utils.clamp(0, n - 1, p));
      if (k === shown) return;
      shown = k;
      if (cur) cur.textContent = String(k + 1).padStart(2, "0");
      items.forEach((s, i) => {
        s.toggleAttribute("data-on", i === k);
        s.toggleAttribute("data-off", i !== k);
      });
      go.forEach((a, i) => (i === k ? a.setAttribute("aria-current", "step") : a.removeAttribute("aria-current")));
    };

    // Where the scroll settles: on a scene it stays; a little past one it returns; further on, the next scene in
    // the direction of travel. From the current position, not GSAP's projected end (that overshoots after a fling).
    const settle = (v: number, dir: number) => {
      const f = v * (n - 1);
      const base = Math.floor(f + 1e-6);
      const frac = f - base;
      if (frac < 0.02 || frac > 0.98) return Math.round(f) / (n - 1);
      const k = dir > 0 ? (frac < 0.18 ? base : base + 1) : frac > 0.82 ? base + 1 : base;
      return gsap.utils.clamp(0, n - 1, k) / (n - 1);
    };

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        snap: { snapTo: (v, self) => settle(self ? self.progress : v, self?.direction ?? 1), duration: { min: 0.35, max: 0.9 }, delay: 0.12, ease: "power2.inOut" },
        onRefresh: () => {
          measure();
          render();
        },
      },
    });
    for (let i = 0; i < n; i++) tl.addLabel(`scene-${i + 1}`, i);
    tl.to(state, { p: n - 1, duration: n - 1, onUpdate: render }, 0);
    items.forEach((s, i) => {
      const copy = s.querySelector<HTMLElement>(".cine-copy");
      if (!copy) return;
      if (i > 0) {
        tl.fromTo(copy, { opacity: 0 }, { opacity: 1, duration: 0.1 }, i - 0.5);
        tl.fromTo(all(".cine-w > span", copy), { yPercent: 112 }, { yPercent: 0, duration: 0.32, stagger: 0.04, ease: "power3.out" }, i - 0.5);
        tl.fromTo(all(":scope > :not(.cine-title)", copy), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.26, stagger: 0.05, ease: "power2.out" }, i - 0.4);
      }
      if (i < n - 1) tl.to(copy, { y: -48, opacity: 0, filter: "blur(6px)", duration: 0.3, ease: "power2.in" }, i + 0.08);
    });
    measure();
    render();

    const st = tl.scrollTrigger;
    const toScene = (i: number) => {
      if (!st) return;
      window.scrollTo({ top: Math.round(st.start + ((st.end - st.start) * i) / (n - 1)), behavior: "smooth" });
    };
    const onGo = (e: Event) => {
      e.preventDefault();
      toScene(Number((e.currentTarget as HTMLElement).dataset.cineGo));
    };
    const onNext = (e: Event) => {
      e.preventDefault();
      const k = Math.round(state.p);
      if (k < n - 1) return toScene(k + 1);
      window.scrollTo({ top: Math.round(root.getBoundingClientRect().bottom + window.scrollY - 64), behavior: "smooth" });
    };
    const onFocus = (e: FocusEvent) => {
      const scene = (e.target as Element | null)?.closest?.(".cine-scene");
      const i = scene ? items.indexOf(scene as HTMLElement) : -1;
      if (i >= 0 && i !== Math.round(state.p)) toScene(i);
    };
    go.forEach((a) => a.addEventListener("click", onGo));
    next?.addEventListener("click", onNext);
    root.addEventListener("focusin", onFocus);

    // Small screens: the sharp scene-1 photo fades in over its blurred preview once the visitor scrolls or taps
    // (LCP is settled by then); wide screens already load it through the <picture> source.
    const hd = root.querySelector<HTMLImageElement>("img[data-cine-hd]");
    const narrow = window.matchMedia("(max-width: 1023.98px)");
    const wakeOn = ["scroll", "pointerdown", "keydown", "touchstart"] as const;
    const quiet = () => wakeOn.forEach((t) => window.removeEventListener(t, wake));
    function wake() {
      if (!hd || !narrow.matches) return;
      quiet();
      if (hd.dataset.loaded) return;
      hd.dataset.loaded = "";
      hd.addEventListener("load", () => hd.classList.add("on"), { once: true });
      hd.sizes = hd.dataset.sizes ?? "100vw";
      hd.srcset = hd.dataset.srcset ?? "";
    }
    if (hd) {
      if (window.scrollY > 8) wake();
      else wakeOn.forEach((t) => window.addEventListener(t, wake, { passive: true }));
    }

    return () => {
      quiet();
      go.forEach((a) => a.removeEventListener("click", onGo));
      next?.removeEventListener("click", onNext);
      root.removeEventListener("focusin", onFocus);
      faces.forEach((f) => {
        if (!f) return;
        f.style.removeProperty("visibility");
        f.style.removeProperty("transform");
        f.style.removeProperty("--tilt");
      });
      imgs.flat().forEach((img) => img.style.removeProperty("transform"));
      items.forEach((s) => {
        s.removeAttribute("data-on");
        s.removeAttribute("data-off");
      });
      go.forEach((a, i) => (i === 0 ? a.setAttribute("aria-current", "step") : a.removeAttribute("aria-current")));
      bar?.style.removeProperty("transform");
      if (cur) cur.textContent = "01";
    };
  };

  const mm = gsap.matchMedia();
  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      wide: "(min-width: 768px)",
      stage: "(min-width: 1024px) and (min-height: 640px)",
      story: "(min-height: 520px)",
    },
    (ctx) => {
    const { motion, wide, stage, story } = ctx.conditions as { motion: boolean; wide: boolean; stage: boolean; story: boolean };
    if (!motion) return;
    html.classList.add("gsap");
    const undo: Cleanup[] = [() => html.classList.remove("gsap")];

    // The pinned home scenes run their own stories where the CSS pins them; the 3D set drifts elsewhere.
    if (story && html.classList.contains("story")) for (const root of scenes("cine")) undo.push(cineScene(root));
    if (stage) for (const root of scenes("genset")) undo.push(gensetScene(root));
    for (const hero of [...scenes("hero"), ...(stage ? [] : scenes("genset"))]) {
      const part = (name: string) => hero.querySelector<HTMLElement>(`[data-part="${name}"]`);
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 } });
      const copy = part("copy");
      const visual = part("visual");
      const light = part("light");
      const grid = part("grid");
      if (copy) tl.to(copy, { yPercent: wide ? -12 : -6 }, 0);
      if (visual) tl.to(visual, { y: wide ? -96 : -40, scale: 0.95, rotation: wide ? -1.5 : 0 }, 0);
      if (light) tl.to(light, { y: -140 }, 0);
      if (grid) tl.to(grid, { y: 140 }, 0);
    }

    for (const scene of scenes("process")) {
      const list = scene.querySelector("ol");
      if (!list) continue;
      const fill = scene.querySelector(".process-fill");
      if (fill) {
        gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: "none", transformOrigin: "top", scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 62%", scrub: 0.4 } });
      }
      for (const step of all(".process-step", scene)) {
        ScrollTrigger.create({
          trigger: step,
          start: "top 66%",
          onEnter: () => step.setAttribute("data-on", ""),
          onLeaveBack: () => step.removeAttribute("data-on"),
        });
      }
      scrubDraw(scene, list, "top 78%", "bottom 58%");
      undo.push(() => all(".process-step", scene).forEach((s) => s.removeAttribute("data-on")));
    }

    for (const wrap of scenes("marquee")) {
      const band = wrap.querySelector<HTMLElement>(".marquee");
      if (!band) continue;
      const tracks = all(".marquee-track", wrap);
      const skew = gsap.quickTo(band, "skewX", { duration: 0.5, ease: "power3.out" });
      const speed = { rate: 1 };
      const apply = () => tracks.forEach((t) => t.getAnimations().forEach((a) => (a.playbackRate = speed.rate)));
      ScrollTrigger.create({
        trigger: wrap,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          if (wrap.hasAttribute("data-paused")) return; // the visitor stopped it
          const v = self.getVelocity();
          skew(gsap.utils.clamp(-6, 6, v / -300));
          gsap.to(speed, {
            rate: 1 + Math.min(Math.abs(v) / 500, 4),
            duration: 0.3,
            overwrite: true,
            onUpdate: apply,
            onComplete: () => void gsap.to(speed, { rate: 1, duration: 1.2, delay: 0.1, ease: "power2.out", onUpdate: apply }),
          });
        },
      });
      const settle = () => skew(0);
      ScrollTrigger.addEventListener("scrollEnd", settle);
      undo.push(() => {
        ScrollTrigger.removeEventListener("scrollEnd", settle);
        gsap.killTweensOf(speed);
        speed.rate = 1;
        apply();
      });
    }

    if (wide) {
      for (const el of scenes("depth").flatMap((s) => all("[data-depth]", s))) {
        const travel = Number(el.dataset.depth) || 22;
        gsap.fromTo(el, { y: travel }, { y: -travel, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      }
    }

    const bar = document.querySelector<HTMLElement>(".read-progress > span");
    for (const page of scenes("read")) {
      const body = page.querySelector("[data-part='body']") ?? page;
      if (bar) {
        gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: body, start: "top 64px", end: "bottom bottom", scrub: 0.3 } });
      }
      const toc = page.querySelector<HTMLElement>("[data-part='toc']");
      if (!toc) continue;
      const marker = toc.querySelector<HTMLElement>(".toc-marker");
      const links = all<HTMLAnchorElement>('a[href^="#"]', toc);
      const show = (i: number) => {
        links.forEach((l, j) => (j === i ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current")));
        if (!marker) return;
        const item = links[i]?.closest("li");
        if (!item) return void gsap.to(marker, { opacity: 0, duration: 0.3, overwrite: true });
        gsap.to(marker, { opacity: 1, y: item.offsetTop, height: item.offsetHeight, duration: 0.45, ease: "power3.out", overwrite: true });
      };
      // Each section takes over when its top passes 35% of the viewport; scrolling back hands it to the one before.
      links.forEach((link, i) => {
        const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
        if (!target) return;
        ScrollTrigger.create({ trigger: target.closest("section") ?? target, start: "top 35%", onEnter: () => show(i), onLeaveBack: () => show(i - 1) });
      });
      undo.push(() => links.forEach((l) => l.removeAttribute("aria-current")));
    }

    for (const band of scenes("cta")) scrubDraw(band, band, "top 92%", "center 50%");

    return () => undo.forEach((f) => f());
  });

  // Content that changes height (showcase slides, FAQ answers, late fonts) moves every trigger below it.
  let timer = 0;
  const ro = new ResizeObserver(() => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  });
  ro.observe(document.body);

  return () => {
    ro.disconnect();
    window.clearTimeout(timer);
    mm.revert();
  };
}
