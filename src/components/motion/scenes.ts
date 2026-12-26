/**
 * Scroll scenes that CSS cannot do the same way in every browser (scrubbed timelines, velocity).
 * Loaded by MotionRoot with a dynamic import on idle, and only on pages that carry [data-scene],
 * so GSAP never weighs on first-load JS or LCP. While it runs, html.gsap tells motion.css to stand
 * its own scroll-linked fallbacks down. Everything is reverted on route change and under reduced motion.
 *
 *   [data-scene="hero"]     copy drifts up, drawing card lifts and tilts, light and grid move at
 *                           different depths as the hero scrolls away ([data-part] copy/visual/light/grid)
 *   [data-scene="process"]  connector fills with scroll, each step lights up as the line reaches it,
 *                           and the drawing in the sticky column ([data-scrub-draw]) is drawn by the scroll
 *   [data-scene="marquee"]  brand names speed up and lean with scroll velocity, then settle
 *   [data-scene="depth"]    [data-depth] children drift at a slower depth (768 px and up)
 */
type Cleanup = () => void;

const SHAPES = ":is(path, rect, circle, line, polyline, ellipse)";

export async function mountScenes(): Promise<Cleanup> {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const html = document.documentElement;
  const all = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)] as T[];

  const mm = gsap.matchMedia();
  mm.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 768px)" }, (ctx) => {
    const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
    if (!motion) return;
    html.classList.add("gsap");
    const undo: Cleanup[] = [() => html.classList.remove("gsap")];

    for (const hero of all('[data-scene="hero"]')) {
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

    for (const scene of all('[data-scene="process"]')) {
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
      const shapes = all<SVGGeometryElement>(`[data-scrub-draw] ${SHAPES}`, scene);
      if (shapes.length) {
        gsap.fromTo(
          shapes,
          { strokeDashoffset: 1400 },
          { strokeDashoffset: 0, ease: "none", stagger: 0.03, scrollTrigger: { trigger: list, start: "top 78%", end: "bottom 58%", scrub: 0.6 } },
        );
      }
      undo.push(() => all(".process-step", scene).forEach((s) => s.removeAttribute("data-on")));
    }

    for (const wrap of all('[data-scene="marquee"]')) {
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
      for (const el of all('[data-scene="depth"] [data-depth]')) {
        gsap.fromTo(el, { y: 22 }, { y: -22, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      }
    }

    return () => undo.forEach((f) => f());
  });

  // Content that changes height (showcase slides, late fonts) moves every trigger below it.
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
