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
 *   spark    (home hero, src/components/home/SparkHero.tsx) on every screen at least 520 px tall, phones included
 *            (html.story, set before the first paint): the CSS pins the stage and this runs the power story: a 3D
 *            blueprint drawing (src/components/spark/) re-projected every frame, a spark running down the rail with a
 *            speed-stretched tail, the stations lighting up, word-by-word headlines, settling on each scene and ↓ / ↑
 *            stepping. Reduced motion and very short windows get stacked scenes (no script needed).
 *   genset   (home "Generator solutions", src/components/home/GensetHero.tsx) on screens ≥ 1024 × 640: the CSS pins the stage
 *            (sticky) and this scrubs the part captions and the model card across the hero's scroll track, and
 *            loads the 3D set (src/components/three/genset-hero.ts, its own chunk) which it drives with the same
 *            scroll. Smaller screens get the plain hero drift (and a button that plays the 3D assembly).
 */
import { STAGES, webglAvailable } from "../three/stages";
import { buildWorld } from "../spark/world";
import { frameAt, FRAME, VIEW } from "../spark/story";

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
   * Home hero (SparkHero.tsx), where the CSS pins it: one scrubbed timeline 0 → scenes over the section's scroll
   * track drives the power story (src/components/spark/story.ts) and, after the last scene, the real site. Each step
   * arrives from above: a beam of current runs down the stage; above it the drawing is re-projected every frame (a
   * pool of paths, reused), below it the scene it leaves stays as it was (a second pool, drawn once per step), and the
   * copy drops out and in behind it. The spark runs down the rail with a tail that stretches with the scroll speed and
   * lights the stations it has passed. The scroll settles on each scene; a station on the rail, the scroll cue, ↓ / ↑
   * (and Page Down / Up) or focus inside a scene's copy go to that scene.
   */
  const sparkScene = (root: HTMLElement): Cleanup => {
    const stage = root.querySelector<HTMLElement>(".sk-stage");
    const art = root.querySelector<HTMLElement>(".sk-art");
    const svg = art?.querySelector<SVGSVGElement>("svg");
    const now = svg?.querySelector<SVGGElement>(".sk-now .sk-shift");
    const was = svg?.querySelector<SVGGElement>(".sk-was");
    const items = all(".sk-scene", root);
    const n = items.length;
    if (!stage || !art || !svg || !now || !was || !now.querySelector(".sk-g") || n < 2) return () => {};
    const [l, w, h] = (root.dataset.dims ?? "3894 1355 2207").split(" ").map(Number);
    const world = buildWorld({ l, w, h });
    const rtl = document.documentElement.dir === "rtl";
    const narrow = window.matchMedia("(max-width: 1023.98px)");
    const NS = "http://www.w3.org/2000/svg";

    type Frame = ReturnType<typeof frameAt>;
    type Layer = { g: SVGGElement; pool: SVGPathElement[]; cls: string[]; logo: SVGImageElement | null; dims: SVGGElement | null; labels: SVGTextElement[] };
    const layerOf = (el: SVGGElement): Layer => {
      const g = el.querySelector<SVGGElement>(".sk-g") as SVGGElement;
      const pool = [...g.children] as SVGPathElement[];
      const dims = el.querySelector<SVGGElement>(".sk-dims");
      return { g, pool, cls: pool.map((x) => x.getAttribute("class") ?? ""), logo: el.querySelector(".sk-logo"), dims, labels: dims ? all<SVGTextElement>("text", dims) : [] };
    };
    const live = layerOf(now);
    // The scene the beam leaves: a copy of the drawing's layer (ids stay out of it), without the cable spark.
    const past = now.cloneNode(true) as SVGGElement;
    past.querySelector(".sk-spark")?.remove();
    was.replaceChildren(past);
    const left = layerOf(past);
    const paint = (L: Layer, fr: Frame) => {
      fr.items.forEach((it, i) => {
        let el = L.pool[i];
        if (!el) {
          el = document.createElementNS(NS, "path") as SVGPathElement;
          L.g.appendChild(el);
          L.pool.push(el);
          L.cls.push("");
        }
        el.setAttribute("d", it.d);
        if (L.cls[i] !== it.c) el.setAttribute("class", (L.cls[i] = it.c));
      });
      for (let i = fr.items.length; i < L.pool.length; i++) {
        if (L.cls[i] === "") continue;
        L.pool[i].setAttribute("d", "");
        L.cls[i] = "";
      }
      if (L.logo) {
        if (fr.logo) L.logo.setAttribute("transform", fr.logo);
        L.logo.style.display = fr.logo ? "" : "none";
      }
      L.dims?.style.setProperty("--sk-dims", fr.st.dims.toFixed(3));
      L.labels.forEach((t, i) => {
        const m = fr.marks[i];
        if (!m) return;
        t.setAttribute("x", String(m[0]));
        t.setAttribute("y", String(m[1]));
      });
    };

    const spark = now.querySelector<SVGGElement>(".sk-spark");
    const cu = svg.querySelector<SVGRectElement>("#sk-cu rect");
    const cd = svg.querySelector<SVGRectElement>("#sk-cd rect");
    const beam = svg.querySelector<SVGGElement>(".sk-beam");
    const head = beam?.querySelector<SVGGElement>(".sk-beam-head");
    const haze = beam?.querySelector<SVGRectElement>(".sk-beam-haze");
    const glow = beam?.querySelector<SVGRectElement>(".sk-beam-glow");
    const lines = beam ? all<SVGLineElement>("line", beam) : [];
    const model = root.querySelector<HTMLElement>(".sk-model");
    const rail = root.querySelector<HTMLElement>(".sk-rail");
    const fill = root.querySelector<HTMLElement>(".sk-wire > span");
    const flare = root.querySelector<HTMLElement>(".sk-flare");
    const go = all<HTMLAnchorElement>("[data-sk-go]", root);
    const next = root.querySelector<HTMLAnchorElement>("[data-sk-next]");
    // The last beat, after the last scene: the drawing turns into the working site (a photo made from that frame).
    const photo = svg.querySelector<SVGImageElement>(".sk-real image");
    const feather = svg.querySelector<SVGGElement>(".sk-feather");
    const fade = root.querySelector<HTMLElement>(".sk-fade");
    const note = root.querySelector<HTMLElement>(".sk-note");
    const wipe = svg.querySelector<SVGLinearGradientElement>("#sk-rv");
    let fetched = false; // the photo is fetched once the story nears its end, never for a visitor who leaves early
    const segs = n; // scenes 1 … n at 0 … n − 1, the real site at n
    const SOFT = 140; // the real site's soft edge, in the drawing's units
    const DROP = 34; // px: the scene the beam brings drops into place, the one it leaves sinks
    /** The stage in the drawing's units (measure): its top and foot (small screens: the drawing's foot), its sides. */
    const geo: Record<"y0" | "y1" | "x0" | "x1" | "px", number> = { y0: 0, y1: VIEW.h, x0: 0, x1: VIEW.w, px: 1 };
    const state = { p: 0 };
    // Small screens (phones first): each scene's drawing is scaled and moved, in its own units, so its subject fills
    // the room between the header and that scene's copy; the fade under it starts at that copy. Wide screens: none.
    type Fit = { f: number; x: number; y: number };
    const ID: Fit = { f: 1, x: 0, y: 0 };
    let fits: Fit[] = [];
    let foots: number[] = [];
    let fadeAt = 0; // where the fade turns solid before the script moves it (stage px)
    // 0 → 1 as the script takes over the first frame: the framing eases in from where the first frame was drawn.
    const intro = { k: 0 };
    let start: Fit = ID;
    let measured = false;
    let railH = 0;
    let drawn = -1;
    let leftAt = -1;
    let small = narrow.matches;
    let shown = -1;
    let lit = -1;
    let raf = 0;
    const smooth = (v: number) => v * v * (3 - 2 * v);
    const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
    const fitMix = (a: Fit, b: Fit, k: number): Fit => ({ f: lerp(a.f, b.f, k), x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) });
    const fitOf = (i: number) => fitMix(start, fits[i] ?? ID, intro.k);
    const tf = (t: Fit, dy = 0) => `translate(${t.x.toFixed(1)} ${(t.y + dy).toFixed(1)}) scale(${t.f.toFixed(4)})`;
    /** The subject of a frame, in the drawing's units: its solids and dimensions in view (no grid, no cables). */
    const SOLID = /^(?:[bckms]\d|dim\b)/;
    const M = 120; // what may stand a little past the frame (an open door, a lifted roof)
    const subject = (fr: Frame) => {
      let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
      for (const it of fr.items) {
        if (!SOLID.test(it.c)) continue;
        const v = it.d.match(/-?\d+(?:\.\d+)?/g);
        if (!v) continue;
        let [a, b, c, d] = [Infinity, Infinity, -Infinity, -Infinity];
        for (let j = 0; j + 1 < v.length; j += 2) {
          const x = +v[j];
          const y = +v[j + 1];
          a = Math.min(a, x);
          c = Math.max(c, x);
          b = Math.min(b, y);
          d = Math.max(d, y);
        }
        const cx = (a + c) / 2;
        const cy = (b + d) / 2;
        if (cx < -M || cx > VIEW.w + M || cy < -M || cy > VIEW.h + M) continue; // out of the picture
        [x0, y0, x1, y1] = [Math.min(x0, a), Math.min(y0, b), Math.max(x1, c), Math.max(y1, d)];
      }
      // The dimension labels (30 units tall, about 150 wide on small screens): the first is centred on its mark, the
      // others run right of theirs (left to right on both pages).
      if (fr.st.dims > 0.5)
        fr.marks.forEach((m, i) => {
          if (!m) return;
          const [a, c] = i === 0 ? [m[0] - 80, m[0] + 80] : [m[0], m[0] + 150];
          [x0, y0, x1, y1] = [Math.min(x0, a), Math.min(y0, m[1] - 28), Math.max(x1, c), Math.max(y1, m[1] + 8)];
        });
      if (!Number.isFinite(x0)) return null;
      return { x0: Math.max(-M, x0), y0: Math.max(-M, y0), x1: Math.min(VIEW.w + M, x1), y1: Math.min(VIEW.h + M, y1) };
    };

    const draw = () => {
      raf = 0;
      const p = state.p;
      if (p === drawn) return;
      drawn = p;
      const i = Math.min(n - 1, Math.floor(p + 1e-6));
      const fr = frameAt(world, p, small, rtl);
      paint(live, fr);
      if (i !== leftAt) {
        paint(left, frameAt(world, i, small, rtl));
        leftAt = i;
      }
      if (spark) {
        spark.classList.toggle("on", !!fr.spark);
        if (fr.spark) spark.setAttribute("transform", `translate(${fr.spark[0]} ${fr.spark[1]})`);
      }
      if (model) model.style.opacity = String(1 - gsap.utils.clamp(0, 1, (p - 1.2) / 0.3));

      // The beam runs down the stage: the next scene above it, the last one below. In the last beat it leads the real
      // site in, a soft edge behind it.
      const { y0, y1, x0, x1, px } = geo;
      const r = gsap.utils.clamp(0, 1, (p - (n - 1)) / 0.75);
      let k = 0;
      let by = y0;
      let t = 0;
      if (i < n - 1) {
        k = smooth(gsap.utils.clamp(0, 1, (p - i - 0.04) / 0.88));
        by = y0 + k * (y1 - y0);
        t = k;
      } else {
        const front = y0 - SOFT + r * (y1 - y0 + 2 * SOFT);
        wipe?.setAttribute("y1", (front - SOFT).toFixed(1));
        wipe?.setAttribute("y2", front.toFixed(1));
        by = front - SOFT / 2;
        t = r;
      }
      if (!fetched && p > n - 2.5 && photo?.dataset.href) {
        photo.setAttribute("href", photo.dataset.href);
        fetched = true;
      }
      const cut = i < n - 1 ? by : y0;
      cu?.setAttribute("height", (cut + 20000).toFixed(1));
      cd?.setAttribute("y", cut.toFixed(1));
      cd?.setAttribute("height", "40000");
      // The fit follows the camera from one scene's to the next (the same ease as camAt).
      const j = Math.min(n - 2, Math.max(0, Math.floor(p)));
      const fit = p >= n - 1 ? fitOf(n - 1) : fitMix(fitOf(j), fitOf(j + 1), smooth(gsap.utils.clamp(0, 1, p - j)));
      now.setAttribute("transform", tf(fit, -(1 - k) * DROP * px * (i < n - 1 ? 1 : 0)));
      past.setAttribute("transform", tf(fitOf(i), k * DROP * px));
      // The photo keeps to the last frame: the same fit (in the mirrored space on right-to-left pages).
      if (feather) {
        const last = fitOf(n - 1);
        feather.setAttribute("transform", tf(rtl ? { ...last, x: VIEW.w * (1 - last.f) - last.x } : last));
      }
      if (fade && foots.length) {
        const a = foots[j] ?? 0;
        const b = foots[Math.min(n - 1, j + 1)] ?? a;
        const y = p >= n - 1 ? (foots[n - 1] ?? a) : lerp(a, b, smooth(gsap.utils.clamp(0, 1, p - j)));
        fade.style.transform = `translate3d(0,${(intro.k * (y - fadeAt)).toFixed(1)}px,0)`;
      }
      if (beam) {
        const a = t > 0 && t < 1 ? Math.min(1, t * 9, (1 - t) * 9) : 0;
        beam.style.opacity = a.toFixed(3);
        beam.setAttribute("transform", `translate(0 ${by.toFixed(1)})`);
        const e = 0.12 + 0.76 * t;
        head?.setAttribute("transform", `translate(${(x0 + (x1 - x0) * (rtl ? 1 - e : e)).toFixed(1)} 0) scale(${(px * 0.8).toFixed(3)})`);
      }
      root.toggleAttribute("data-real", r >= 1);
      svg.removeAttribute("data-ssr");
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const render = () => {
      const p = state.p;
      queue();
      const k01 = Math.min(1, p / (n - 1));
      if (fill) fill.style.transform = `scaleY(${k01.toFixed(4)})`;
      if (flare) flare.style.transform = `translate3d(0,${(k01 * railH).toFixed(1)}px,0)`;
      if (p > 0.02) root.setAttribute("data-moved", "");
      const reach = Math.floor(p + 0.04);
      if (reach !== lit) {
        lit = reach;
        go.forEach((a, i) => a.toggleAttribute("data-lit", i <= reach));
      }
      const k = Math.round(gsap.utils.clamp(0, n - 1, p));
      if (k === shown) return;
      shown = k;
      items.forEach((s, i) => {
        s.toggleAttribute("data-on", i === k);
        s.toggleAttribute("data-off", i !== k);
      });
      go.forEach((a, i) => (i === k ? a.setAttribute("aria-current", "step") : a.removeAttribute("aria-current")));
    };

    // Where the scroll settles: on a scene it stays; a little past one it returns; further on, the next scene in
    // the direction of travel. From the current position, not GSAP's projected end (that overshoots after a fling).
    const settle = (v: number, dir: number) => {
      const f = v * segs;
      const base = Math.floor(f + 1e-6);
      const frac = f - base;
      if (frac < 0.02 || frac > 0.98) return Math.round(f) / segs;
      const k = dir > 0 ? (frac < 0.18 ? base : base + 1) : frac > 0.82 ? base + 1 : base;
      return gsap.utils.clamp(0, segs, k) / segs;
    };

    const measure = () => {
      railH = rail?.clientHeight ?? 0;
      if (small !== narrow.matches) {
        small = narrow.matches;
        drawn = -1;
        leftAt = -1;
      }
      // Small screens: the drawing's box ends above the tallest scene's copy (the rail runs beside it), so no copy ever
      // sits on it; each scene's own fit (below) may use the room down to its own copy.
      const tops = items.map((s) => s.querySelector<HTMLElement>(".sk-copy")?.offsetTop ?? 0);
      // The box the first frame was drawn in, before the first measure: its scale and offsets (the drawing sits centred
      // in it, at the size that fits).
      const [aw0, ah0] = [art.offsetWidth, art.offsetHeight];
      const s0 = Math.min(aw0 / VIEW.w, ah0 / VIEW.h);
      if (small) root.style.setProperty("--sk-art-h", `${Math.max(150, Math.round(Math.min(...tops) - art.offsetTop - 14))}px`);
      else root.style.removeProperty("--sk-art-h");
      // Layout boxes only (offsets, not rects): the first frame's scale on small screens is not the drawing's.
      const aw = art.offsetWidth;
      const ah = art.offsetHeight;
      if (!aw || !ah) return;
      const s = Math.min(aw / VIEW.w, ah / VIEW.h);
      const ox = art.offsetLeft + (aw - VIEW.w * s) / 2;
      const oy = art.offsetTop + (ah - VIEW.h * s) / 2;
      geo.px = 1 / s;
      geo.x0 = -ox / s;
      geo.x1 = (stage.clientWidth - ox) / s;
      geo.y0 = -oy / s;
      geo.y1 = ((small ? Math.max(...tops) : stage.clientHeight) - oy) / s;
      fits = [];
      foots = [];
      if (small) {
        fadeAt = fade ? fade.offsetTop + 32 : 0;
        // The first frame sat centred in the default box, at its scale: start from there so the switch does not jump.
        if (!measured && s0 > 0)
          start = { f: s0 / s, x: (aw0 - VIEW.w * s0 - (aw - VIEW.w * s)) / 2 / s, y: (ah0 - VIEW.h * s0 - (ah - VIEW.h * s)) / 2 / s };
        // The room for each scene, in the drawing's units: under the note, beside the rail, above that scene's copy.
        const rx0 = (art.offsetLeft + 12 - ox) / s;
        const rx1 = (art.offsetLeft + aw - 8 - ox) / s;
        const ry0 = ((note ? note.offsetTop + note.offsetHeight + 10 : art.offsetTop + 24) - oy) / s;
        for (let i = 0; i < n; i++) {
          const foot = tops[i] - 16;
          foots.push(foot);
          const b = subject(frameAt(world, i, true, rtl));
          const ry1 = (foot - 10 - oy) / s;
          if (!b || ry1 - ry0 < 40) {
            fits.push(ID);
            continue;
          }
          const f = gsap.utils.clamp(0.8, 1.75, Math.min((rx1 - rx0) / (b.x1 - b.x0), (ry1 - ry0) / (b.y1 - b.y0)));
          fits.push({ f, x: (rx0 + rx1) / 2 - (f * (b.x0 + b.x1)) / 2, y: (ry0 + ry1) / 2 - (f * (b.y0 + b.y1)) / 2 });
        }
      }
      const x = geo.x0.toFixed(1);
      const wd = (geo.x1 - geo.x0).toFixed(1);
      for (const [el, hpx, top] of [
        [haze, 120, 1],
        [glow, 22, 0.5],
      ] as const) {
        if (!el) continue;
        el.setAttribute("x", x);
        el.setAttribute("width", wd);
        el.setAttribute("y", (-hpx * top * geo.px).toFixed(1));
        el.setAttribute("height", (hpx * geo.px).toFixed(1));
      }
      lines.forEach((ln) => {
        ln.setAttribute("x1", x);
        ln.setAttribute("x2", geo.x1.toFixed(1));
      });
      measured = true;
    };
    // The playhead follows the scroll at a pace a step can be seen at: one scene takes about 0.45 s however fast the
    // scroll got there (a fling across several runs faster), and it eases out as it arrives.
    const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
    let target = 0;
    let cur = 0;
    let chase = 0;
    let then = 0;
    const follow = (t: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (t - then) / 1000));
      then = t;
      const d = (target - cur) * segs; // scenes still to go
      const a = Math.abs(d);
      const step = Math.min(a * 11, Math.max(2.6, a * 3)) * dt;
      cur = a < 1e-4 || a <= step ? target : cur + (Math.sign(d) * step) / segs;
      tl.progress(cur);
      chase = cur === target ? 0 : requestAnimationFrame(follow);
    };
    const kick = () => {
      if (chase) return;
      then = performance.now();
      chase = requestAnimationFrame(follow);
    };
    const st = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      snap: { snapTo: (v, self) => settle(self ? self.progress : v, self?.direction ?? 1), duration: { min: 0.25, max: 0.6 }, delay: 0.06, ease: "power2.inOut" },
      onUpdate: (self) => {
        // Past the point where the scroll would settle on the next scene (settle), the playhead heads there at
        // once instead of trailing the fling; short of it, it follows the finger or the wheel.
        const f = self.progress;
        const to = settle(f, self.direction);
        target = self.direction > 0 ? Math.max(f, to) : Math.min(f, to);
        kick();
        // The spark's tail stretches with the scroll speed.
        if (flare) flare.style.setProperty("--tail", `${Math.round(gsap.utils.clamp(44, 200, 44 + Math.abs(self.getVelocity()) * 0.05))}px`);
      },
      onRefresh: (self) => {
        measure();
        drawn = -1;
        target = self.progress;
        kick();
        render();
      },
    });
    for (let i = 0; i < n; i++) tl.addLabel(`scene-${i + 1}`, i);
    tl.addLabel("real", segs);
    tl.to(state, { p: segs, duration: segs, onUpdate: render }, 0);
    items.forEach((s, i) => {
      const copy = s.querySelector<HTMLElement>(".sk-copy");
      if (!copy) return;
      // Down with the beam: the copy sinks away as it arrives and the next drops into place once it has passed.
      if (i > 0) {
        tl.fromTo(copy, { opacity: 0 }, { opacity: 1, duration: 0.12 }, i - 0.5);
        tl.fromTo(copy, { y: -32 }, { y: 0, duration: 0.36, ease: "power3.out" }, i - 0.5);
        tl.fromTo(all(".sk-w > span", copy), { yPercent: -112 }, { yPercent: 0, duration: 0.34, stagger: 0.035, ease: "power3.out" }, i - 0.5);
        tl.fromTo(all(":scope > :not(.sk-title)", copy), { opacity: 0 }, { opacity: 1, duration: 0.24, stagger: 0.05, ease: "power1.out" }, i - 0.42);
      }
      if (i < n - 1) tl.to(copy, { y: 44, opacity: 0, filter: "blur(5px)", duration: 0.3, ease: "power2.in" }, i + 0.1);
    });
    measure();
    if (small) gsap.to(intro, { k: 1, duration: 0.9, delay: 0.15, ease: "power2.inOut", onUpdate: () => ((drawn = -1), (leftAt = -1), queue()) });
    else intro.k = 1;
    // A page opened part-way down the story starts where it is.
    cur = target = st.progress;
    tl.progress(cur);
    render();
    if (raf) {
      cancelAnimationFrame(raf);
      draw(); // the new box and the framing that matches it land in the same frame
    }

    const toScene = (i: number) => {
      window.scrollTo({ top: Math.round(st.start + ((st.end - st.start) * i) / segs), behavior: "smooth" });
    };
    const onGo = (e: Event) => {
      e.preventDefault();
      toScene(Number((e.currentTarget as HTMLElement).dataset.skGo));
    };
    const onNext = (e: Event) => {
      e.preventDefault();
      const k = Math.round(state.p);
      if (k < segs) return toScene(k + 1);
      window.scrollTo({ top: Math.round(root.getBoundingClientRect().bottom + window.scrollY - 64), behavior: "smooth" });
    };
    const onFocus = (e: FocusEvent) => {
      const scene = (e.target as Element | null)?.closest?.(".sk-scene");
      const i = scene ? items.indexOf(scene as HTMLElement) : -1;
      if (i >= 0 && i !== Math.round(state.p)) toScene(i);
    };
    // ↓ / ↑ (Page Down / Up) step the story one scene while it is on screen; past either end the page scrolls on.
    const onKey = (e: KeyboardEvent) => {
      // On screen from its very top (isActive is false at progress 0, the page's first screen).
      const y = window.scrollY;
      if (y < st.start - 2 || y > st.end + 2 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const dir = e.key === "ArrowDown" || e.key === "PageDown" ? 1 : e.key === "ArrowUp" || e.key === "PageUp" ? -1 : 0;
      if (!dir) return;
      const k = Math.round(state.p) + dir;
      if (k < 0 || k > segs) return;
      e.preventDefault();
      toScene(k);
    };
    const onResize = () => {
      measure();
      drawn = -1;
      queue();
    };
    go.forEach((a) => a.addEventListener("click", onGo));
    next?.addEventListener("click", onNext);
    root.addEventListener("focusin", onFocus);
    window.addEventListener("keydown", onKey);
    narrow.addEventListener("change", onResize);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (chase) cancelAnimationFrame(chase);
      go.forEach((a) => a.removeEventListener("click", onGo));
      next?.removeEventListener("click", onNext);
      root.removeEventListener("focusin", onFocus);
      window.removeEventListener("keydown", onKey);
      narrow.removeEventListener("change", onResize);
      items.forEach((s) => {
        s.removeAttribute("data-on");
        s.removeAttribute("data-off");
      });
      go.forEach((a, i) => {
        a.removeAttribute("data-lit");
        if (i === 0) a.setAttribute("aria-current", "step");
        else a.removeAttribute("aria-current");
      });
      root.removeAttribute("data-moved");
      fill?.style.removeProperty("transform");
      flare?.style.removeProperty("transform");
      flare?.style.removeProperty("--tail");
      model?.style.removeProperty("opacity");
      root.style.removeProperty("--sk-art-h");
      root.removeAttribute("data-real");
      photo?.removeAttribute("href");
      // Back to the first frame, as the server drew it: one layer, no beam.
      state.p = 0;
      small = false;
      drawn = -1;
      draw();
      was.replaceChildren();
      now.removeAttribute("transform");
      cu?.setAttribute("height", "40000");
      cd?.setAttribute("y", "20000");
      cd?.setAttribute("height", "0");
      wipe?.setAttribute("y1", String(FRAME.y - 200));
      wipe?.setAttribute("y2", String(FRAME.y - 100));
      beam?.style.removeProperty("opacity");
      beam?.removeAttribute("transform");
      if (narrow.matches) svg.setAttribute("data-ssr", "");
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
    if (story && html.classList.contains("story")) for (const root of scenes("spark")) undo.push(sparkScene(root));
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
