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
 *   build    (home hero, src/components/home/BuildHero.tsx) on screens ≥ 1024 × 640: the CSS pins the stage
 *            (sticky) and this scrubs five steps across the hero's scroll track: blueprint + kVA range,
 *            canopy lifts and the inside draws, controller comes forward, canopy closes over the noise,
 *            ATS panel and cable draw and current flows. Smaller screens get the plain hero drift.
 */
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

  /** Strokes that GSAP draws: dash = own length, offset from full to zero. Dashed and current paths are left alone. */
  const drawable = (root: Element) => {
    const shapes = all<SVGGeometryElement>(`${SHAPES}:not(.b-dash, .b-fill)`, root);
    for (const s of shapes) {
      const len = Math.ceil(typeof s.getTotalLength === "function" ? s.getTotalLength() : 1400) + 2;
      gsap.set(s, { strokeDasharray: len, strokeDashoffset: len });
    }
    return shapes;
  };

  /** Home hero story (BuildHero.tsx): one scrubbed timeline of 10 units, 2 per step, over the hero's scroll track. */
  const buildScene = (build: HTMLElement): Cleanup => {
    const q = <T extends Element = HTMLElement>(sel: string) => build.querySelector<T>(sel);
    const steps = all(".build-step", build);
    const dots = all(".build-rail-dot", build);
    const gen = q(".build-gen");
    const canopy = q(".build-canopy");
    const inside = q<SVGSVGElement>(".build-inside");
    const zoom = q(".build-zoom");
    if (!gen || !canopy || !inside || steps.length < 5) return () => {};
    const photos = all(".build-photo", build);
    const lines = all(".build-lines", build);
    const group = (name: string) => q<SVGGElement>(`.b-${name}`);
    const [dims, waves, ats, link] = ["dims", "waves", "ats", "link"].map(group);
    const tags = (n: string) => all(`.build-tag[data-tag="${n}"]`, build);
    const kva = q("[data-part='kva']");
    const kvaN = q("[data-kva-n]");
    const from = Number(kva?.dataset.from ?? 0);
    const to = Number(kva?.dataset.to ?? 0);
    const n = (v: number) => Math.round(v).toLocaleString("en-US");

    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut", duration: 0.8 },
      scrollTrigger: {
        trigger: build,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.7,
        onUpdate: (self) => dots.forEach((d, i) => d.toggleAttribute("data-on", self.progress >= i / 5 - 0.001 && self.progress > 0.02)),
      },
    });
    tl.set({}, {}, 10); // the track is 10 units long whatever the tweens add up to

    // Step captions: 1 replaces the intro, then each hands over to the next at 2, 4, 6, 8.
    tl.to([q("[data-part='intro']"), q(".build-hint")], { autoAlpha: 0, y: -18, duration: 0.5, ease: "power2.in" }, 0.05);
    tl.fromTo(steps[0], { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.45);
    for (let i = 1; i < 5; i++) {
      tl.to(steps[i - 1], { autoAlpha: 0, y: -14, duration: 0.35, ease: "power2.in" }, i * 2 - 0.2);
      tl.fromTo(steps[i], { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" }, i * 2 + 0.15);
    }
    const fill = q(".build-rail-fill");
    if (fill) tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 8 }, 0.5);

    // 1. Sized to your load: the set turns into its own blueprint, the dimensions draw, the kVA range runs.
    tl.to(photos, { opacity: 0.1, duration: 1.1 }, 0.35);
    tl.to(lines, { opacity: 1, duration: 1.1 }, 0.35);
    if (dims) {
      tl.set(dims, { opacity: 1 }, 0.5);
      tl.to(drawable(dims), { strokeDashoffset: 0, duration: 0.9, stagger: 0.1, ease: "power2.out" }, 0.55);
      tl.to(dims, { opacity: 0, duration: 0.4 }, 2.05);
    }
    if (kva && kvaN) {
      const v = { v: from };
      tl.to(kva, { opacity: 1, duration: 0.4 }, 0.5);
      tl.to(v, { v: to, duration: 1.2, ease: "power1.inOut", onUpdate: () => void (kvaN.textContent = `${n(from)}–${n(v.v)}`) }, 0.6);
      tl.to(kva, { opacity: 0, duration: 0.4 }, 2.05);
    }

    // 2. Engine and alternator: the canopy lifts (a ghost of its lines) and the inside draws.
    tl.to(canopy, { yPercent: -21, opacity: 0.16, duration: 1.1 }, 2.1);
    tl.set(inside, { opacity: 1 }, 2.3);
    tl.to(drawable(inside), { strokeDashoffset: 0, duration: 1.1, stagger: { amount: 0.9 }, ease: "power1.out" }, 2.35);
    tl.fromTo(all(".b-dash, .b-fill", inside), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 3);
    tl.fromTo(tags("2"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.15, ease: "power2.out" }, 2.6);
    tl.to(tags("2"), { opacity: 0, duration: 0.3 }, 3.95);

    // 3. Control and protection: the controller comes out of the lifted canopy, enlarged.
    if (zoom) {
      tl.set(zoom, { yPercent: -22 / 0.172 }, 4);
      tl.to(inside, { opacity: 0.3, duration: 0.5 }, 4.1);
      tl.to(zoom, { opacity: 1, duration: 0.3 }, 4.15);
      tl.to(zoom, { scale: 2.3, xPercent: -150, yPercent: -22 / 0.172 + 40, duration: 0.9, ease: "power3.out" }, 4.2);
      tl.fromTo(tags("3"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 4.7);
      tl.to(tags("3"), { opacity: 0, duration: 0.3 }, 5.7);
      tl.to(zoom, { scale: 1, xPercent: 0, yPercent: -22 / 0.172, duration: 0.6, ease: "power2.in" }, 5.75);
      tl.to(zoom, { opacity: 0, duration: 0.2 }, 6.3);
    }

    // 4. Canopy or container: the engine's noise rings spread, then die away as the canopy closes.
    if (waves) {
      const rings = drawable(waves);
      tl.set(waves, { opacity: 1, transformOrigin: "44% 56%" }, 6);
      tl.to(rings, { strokeDashoffset: 0, duration: 0.6, stagger: 0.12, ease: "power2.out" }, 6.05);
      tl.to(waves, { opacity: 0, scale: 0.8, duration: 0.8, ease: "power2.in" }, 7.1);
    }
    tl.to(inside, { opacity: 0, duration: 0.5 }, 6.6);
    tl.to(canopy, { yPercent: 0, opacity: 1, duration: 1, ease: "power2.inOut" }, 6.6);
    tl.to(lines, { opacity: 0, duration: 0.8 }, 7.1);
    tl.to(photos, { opacity: 1, duration: 0.8 }, 7.1);

    // 5. Tied into your panels: the set steps back, the ATS panel and the cable draw, current flows.
    tl.to(gen, { scale: 0.7, transformOrigin: "0% 100%", duration: 0.8 }, 8);
    if (ats) {
      tl.set(ats, { opacity: 1 }, 8.35);
      tl.to(drawable(ats), { strokeDashoffset: 0, duration: 0.8, stagger: { amount: 0.4 }, ease: "power2.out" }, 8.4);
    }
    if (link) {
      tl.set(link, { opacity: 1 }, 8.9);
      tl.to(drawable(link), { strokeDashoffset: 0, duration: 0.5, ease: "none" }, 8.9);
      const flow = link.querySelector(".flow");
      if (flow) tl.fromTo(flow, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 9.4);
    }
    tl.fromTo(tags("5"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 9.1);

    return () => {
      dots.forEach((d) => d.removeAttribute("data-on"));
    };
  };

  const mm = gsap.matchMedia();
  mm.add(
    { motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 768px)", stage: "(min-width: 1024px) and (min-height: 640px)" },
    (ctx) => {
    const { motion, wide, stage } = ctx.conditions as { motion: boolean; wide: boolean; stage: boolean };
    if (!motion) return;
    html.classList.add("gsap");
    const undo: Cleanup[] = [() => html.classList.remove("gsap")];

    // The home hero runs its own story where the CSS pins it; elsewhere it drifts like any other hero.
    if (stage) for (const build of scenes("build")) undo.push(buildScene(build));
    for (const hero of [...scenes("hero"), ...(stage ? [] : scenes("build"))]) {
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
