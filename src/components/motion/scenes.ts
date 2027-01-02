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
 *            (html.story, set before the first paint): the CSS pins the stage and the scroll plays the power story,
 *            a film of the 3D blueprint drawing (src/components/spark/film.ts), forward and back: native scroll, no
 *            snap; the copy of the scene in view, a spark running down the rail with a speed-stretched tail, the
 *            stations lighting up, ↓ / ↑ stepping. Reduced motion and very short windows get stacked scenes.
 *   genset   (home "Generator solutions", src/components/home/GensetHero.tsx) on screens ≥ 1024 × 640: the CSS pins the stage
 *            (sticky) and this scrubs the part captions and the model card across the hero's scroll track, and
 *            loads the 3D set (src/components/three/genset-hero.ts, its own chunk) which it drives with the same
 *            scroll. Smaller screens get the plain hero drift (and a button that plays the 3D assembly).
 */
import { STAGES, webglAvailable } from "../three/stages";
import { filmAt, filmSrc, FILM, realSrc, sceneAt } from "../spark/film";

/** Wide screens: the photo of the finished site, made from the film's last frame (phones: film.ts realSrc). */
const REAL = "/images/hero/site-real.webp";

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
   * Home hero (SparkHero.tsx), where the CSS pins it: the power story as a film (src/components/spark/film.ts, drawn
   * from the blueprint story by scripts/hero-film.ts) that the scroll plays forward and back. Native scroll, no snap:
   * the film follows the scroll (lightly smoothed), the copy of the scene in view fades in (CSS), the spark runs down
   * the rail with a tail that stretches with the scroll speed, and after the last scene the photo of the finished site
   * wipes in from the top. The film is fetched whole once the page is idle (never in the first load) and takes over
   * from the server-drawn first frame at the visitor's first scroll or touch, so the copy stays the LCP element. A
   * station on the rail, the scroll cue, ↓ / ↑ (Page Down / Up) or focus inside a scene's copy go to that scene.
   */
  const sparkScene = (root: HTMLElement): Cleanup => {
    const art = root.querySelector<HTMLElement>(".sk-art");
    const reel = root.querySelector<HTMLElement>(".sk-reel");
    const items = all(".sk-scene", root);
    const n = items.length;
    if (!art || !reel || n < 2) return () => {};
    const ar = html.dir === "rtl";
    const narrow = window.matchMedia("(max-width: 1023.98px)");
    const model = root.querySelector<HTMLElement>(".sk-model");
    const rail = root.querySelector<HTMLElement>(".sk-rail");
    const fill = root.querySelector<HTMLElement>(".sk-wire > span");
    const flare = root.querySelector<HTMLElement>(".sk-flare");
    const go = all<HTMLAnchorElement>("[data-sk-go]", root);
    const next = root.querySelector<HTMLAnchorElement>("[data-sk-next]");

    // The film and the photo: made here, so neither is in the first load.
    const video = document.createElement("video");
    video.className = "sk-film";
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.disablePictureInPicture = true;
    for (const a of ["muted", "playsinline", "disableremoteplayback"]) video.setAttribute(a, "");
    video.setAttribute("aria-hidden", "true");
    video.tabIndex = -1;
    const real = document.createElement("div");
    real.className = "sk-real";
    const photo = document.createElement("img");
    photo.className = "sk-photo";
    photo.alt = "";
    photo.decoding = "async";
    real.append(photo);
    reel.append(video, real);

    let dead = false;
    let want = ""; // the film asked for
    let blob = ""; // its object URL
    let ready = false; // a frame of it is decoded
    let seeking = false;
    let at = 0; // the film time the scroll asks for (s)
    let started = false; // the visitor has scrolled, touched or pressed a key: the film may show
    let photoAt = ""; // the photo asked for
    let railH = 0;
    let shown = -1;
    let lit = -1;
    let f = 0;

    /** The visitor has moved (or the page opened part-way down): the film may take the stage. */
    const live = () => started || f > 0.001;
    const reveal = () => {
      if (ready && !seeking && live() && Math.abs(video.currentTime - at) < 1 / FILM.fps) root.setAttribute("data-film", "");
    };
    // The film goes into the video only once the visitor moves: a video with a frame counts as the page's largest
    // paint even while hidden, and the copy must stay that.
    const attach = () => {
      if (blob && live() && video.getAttribute("src") !== blob) video.src = blob;
    };
    const seek = () => {
      if (!ready || seeking || Math.abs(video.currentTime - at) < 0.5 / FILM.fps) return reveal();
      seeking = true;
      video.currentTime = at;
    };
    const onSeeked = () => {
      seeking = false;
      seek();
    };
    const onLoaded = () => {
      ready = true;
      // Some phones paint no frame of a video until it has played once.
      const p = video.play();
      if (p) p.then(() => video.pause()).catch(() => {}).finally(seek);
      else seek();
    };
    video.addEventListener("loadeddata", onLoaded);
    video.addEventListener("seeked", onSeeked);
    // Visitors saving data (or on 2G) keep the drawing's first frame: the copy, the rail and the photo still follow.
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const lean = !!conn && (conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType ?? ""));
    /** The film for this screen, language and paper, fetched whole (once the page is idle) so no seek ever waits on the network. */
    const load = () => {
      if (lean) return;
      const src = filmSrc(!narrow.matches, ar, html.classList.contains("dark"));
      if (src === want) return;
      want = src;
      ready = false;
      seeking = false;
      root.removeAttribute("data-film"); // the drawing holds the stage until the new film has a frame
      fetch(src)
        .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
        .then((b) => {
          if (dead || want !== src) return;
          if (blob) URL.revokeObjectURL(blob);
          blob = URL.createObjectURL(b);
          attach();
        })
        .catch(() => {}); // no film: the first frame stays, the copy and the rail still follow the scroll
    };
    const start = () => {
      if (started) return;
      started = true;
      for (const t of STARTS) window.removeEventListener(t, start);
      attach();
      reveal();
    };
    const STARTS = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;
    for (const t of STARTS) window.addEventListener(t, start, { passive: true });

    const apply = () => {
      const s = filmAt(f);
      at = s.t;
      attach();
      seek();
      const k01 = Math.min(1, s.p / (n - 1));
      if (fill) fill.style.transform = `scaleY(${k01.toFixed(4)})`;
      if (flare) flare.style.transform = `translate3d(0,${(k01 * railH).toFixed(1)}px,0)`;
      if (f > 0.002) root.setAttribute("data-moved", "");
      if (model) model.style.opacity = String(1 - gsap.utils.clamp(0, 1, (s.p - 1.2) / 0.3));
      const reach = Math.floor(s.p + 0.04);
      if (reach !== lit) {
        lit = reach;
        go.forEach((a, i) => a.toggleAttribute("data-lit", i <= reach));
      }
      const k = Math.round(s.p);
      if (k !== shown) {
        shown = k;
        // The copy leaves upwards and the next arrives from below (the other way when scrolling back).
        items.forEach((el, i) => {
          el.toggleAttribute("data-on", i === k);
          if (i === k) el.removeAttribute("data-off");
          else el.setAttribute("data-off", i < k ? "up" : "down");
        });
        go.forEach((a, i) => (i === k ? a.setAttribute("aria-current", "step") : a.removeAttribute("aria-current")));
      }
      // The last beat: the photo, asked for once the story nears its end (never for a visitor who leaves early).
      if (s.p > n - 2.5) {
        const src = narrow.matches ? realSrc(ar) : REAL;
        if (src !== photoAt) photo.src = photoAt = src;
      }
      reel.style.setProperty("--sk-wipe", s.wipe.toFixed(4));
      reel.style.setProperty("--sk-push", s.push.toFixed(4));
      root.toggleAttribute("data-real", s.wipe >= 1);
    };

    // Small screens: the drawing's box (and the film's) ends above the tallest scene's copy, so no copy ever sits on it.
    const measure = () => {
      railH = rail?.clientHeight ?? 0;
      if (!narrow.matches) return root.style.removeProperty("--sk-art-h");
      const tops = items.map((s) => s.querySelector<HTMLElement>(".sk-copy")?.offsetTop ?? 0);
      root.style.setProperty("--sk-art-h", `${Math.max(150, Math.round(Math.min(...tops) - art.offsetTop - 14))}px`);
      railH = rail?.clientHeight ?? 0;
    };

    const state = { f: 0 };
    const tween = gsap.to(state, {
      f: 1,
      ease: "none",
      onUpdate: () => {
        f = state.f;
        apply();
      },
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
        onUpdate: (self) => {
          // The spark's tail stretches with the scroll speed.
          if (flare) flare.style.setProperty("--tail", `${Math.round(gsap.utils.clamp(44, 200, 44 + Math.abs(self.getVelocity()) * 0.05))}px`);
        },
        onRefresh: () => {
          measure();
          apply();
        },
      },
    });
    const st = tween.scrollTrigger as ScrollTrigger;
    measure();
    // A page opened part-way down the story starts where it is.
    state.f = f = st.progress;
    apply();
    load();

    /** The rail's steps: the story's top, the scenes, then the real site (the end of the story). */
    const stepAt = (i: number) => (i <= 0 ? 0 : i >= n ? 1 : sceneAt(i));
    const toStep = (i: number) => window.scrollTo({ top: Math.round(st.start + (st.end - st.start) * stepAt(i)), behavior: "smooth" });
    /** The next step down (dir 1) or up (−1) from where the scroll is, or −1 past either end. */
    const stepFrom = (dir: number) => {
      const p = st.progress;
      if (dir > 0) {
        for (let i = 0; i <= n; i++) if (stepAt(i) > p + 0.004) return i;
      } else {
        for (let i = n; i >= 0; i--) if (stepAt(i) < p - 0.004) return i;
      }
      return -1;
    };
    const onGo = (e: Event) => {
      e.preventDefault();
      toStep(Number((e.currentTarget as HTMLElement).dataset.skGo));
    };
    const onNext = (e: Event) => {
      e.preventDefault();
      const i = stepFrom(1);
      if (i >= 0) return toStep(i);
      window.scrollTo({ top: Math.round(root.getBoundingClientRect().bottom + window.scrollY - 64), behavior: "smooth" });
    };
    const onFocus = (e: FocusEvent) => {
      const scene = (e.target as Element | null)?.closest?.(".sk-scene");
      const i = scene ? items.indexOf(scene as HTMLElement) : -1;
      if (i >= 0 && i !== shown) toStep(i);
    };
    // ↓ / ↑ (Page Down / Up) step the story while it is on screen; past either end the page scrolls on.
    const onKey = (e: KeyboardEvent) => {
      const y = window.scrollY;
      if (y < st.start - 2 || y > st.end + 2 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const dir = e.key === "ArrowDown" || e.key === "PageDown" ? 1 : e.key === "ArrowUp" || e.key === "PageUp" ? -1 : 0;
      const i = dir ? stepFrom(dir) : -1;
      if (i < 0) return;
      e.preventDefault();
      toStep(i);
    };
    // Another screen size or paper: that film (the drawing holds the stage meanwhile).
    const onResize = () => {
      measure();
      load();
      apply();
    };
    const theme = new MutationObserver(() => load());
    theme.observe(html, { attributes: true, attributeFilter: ["class"] });
    go.forEach((a) => a.addEventListener("click", onGo));
    next?.addEventListener("click", onNext);
    root.addEventListener("focusin", onFocus);
    window.addEventListener("keydown", onKey);
    narrow.addEventListener("change", onResize);

    return () => {
      dead = true;
      theme.disconnect();
      tween.scrollTrigger?.kill();
      tween.kill();
      for (const t of STARTS) window.removeEventListener(t, start);
      go.forEach((a) => a.removeEventListener("click", onGo));
      next?.removeEventListener("click", onNext);
      root.removeEventListener("focusin", onFocus);
      window.removeEventListener("keydown", onKey);
      narrow.removeEventListener("change", onResize);
      video.removeEventListener("loadeddata", onLoaded);
      video.removeEventListener("seeked", onSeeked);
      video.removeAttribute("src");
      video.load();
      if (blob) URL.revokeObjectURL(blob);
      video.remove();
      real.remove();
      items.forEach((s) => {
        s.removeAttribute("data-on");
        s.removeAttribute("data-off");
      });
      go.forEach((a, i) => {
        a.removeAttribute("data-lit");
        if (i === 0) a.setAttribute("aria-current", "step");
        else a.removeAttribute("aria-current");
      });
      for (const a of ["data-moved", "data-film", "data-real"]) root.removeAttribute(a);
      fill?.style.removeProperty("transform");
      flare?.style.removeProperty("transform");
      flare?.style.removeProperty("--tail");
      model?.style.removeProperty("opacity");
      root.style.removeProperty("--sk-art-h");
      reel.style.removeProperty("--sk-wipe");
      reel.style.removeProperty("--sk-push");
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
