/**
 * The home hero as a film: the blueprint story (story.ts) rendered frame by frame (scripts/hero-film.ts) into a short
 * video that the scroll plays forward and back (scenes.ts, scene "spark"). This module is the one timeline both sides
 * share: where each scene holds, how the camera moves between them, and the last beat, when the real site wipes in.
 *
 * The scroll runs in units: each scene holds for `hold`, the camera takes `move` to reach the next, and after the
 * last scene the photo of the finished site wipes in (`wipe`) and settles (`push`). Only the moves are in the film
 * (`frames` frames each): a hold is one frame, held. Phones get the same story in the drawing's own box (VIEW, 6:5),
 * each scene's subject fitted to it (fit.ts); wide screens get story.ts FRAME (16:9), as drawn. No imports: the page's
 * scene script loads this alone.
 */
export const FILM = { fps: 30, frames: 36, hold: 0.45, move: 1, wipe: 1.1, push: 0.7 } as const;
/** Scenes in the story (p runs 0 → SCENES − 1). */
export const SCENES = 5;
/** Frames in the film: every move, and the last scene's frame. */
export const FILM_FRAMES = (SCENES - 1) * FILM.frames + 1;
const UNITS = SCENES * FILM.hold + (SCENES - 1) * FILM.move + FILM.wipe + FILM.push;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Where the story is at scroll fraction f (0 → 1): p, the story position (0 → 4, whole on a held scene); t, the
 * film's time in seconds; wipe and push, the last beat (0 → 1 each).
 */
export function filmAt(f: number) {
  if (f >= 1) return { p: SCENES - 1, t: timeOf(SCENES - 1), wipe: 1, push: 1 }; // exactly, past the sums' rounding
  let u = clamp01(f) * UNITS;
  for (let i = 0; i < SCENES; i++) {
    if (u <= FILM.hold) return { p: i, t: timeOf(i), wipe: 0, push: 0 };
    u -= FILM.hold;
    if (i === SCENES - 1) break;
    if (u <= FILM.move) {
      const p = i + u / FILM.move;
      return { p, t: timeOf(p), wipe: 0, push: 0 };
    }
    u -= FILM.move;
  }
  const wipe = clamp01(u / FILM.wipe);
  const push = clamp01((u - FILM.wipe) / FILM.push);
  return { p: SCENES - 1, t: timeOf(SCENES - 1), wipe, push };
}

/** The film's time at story position p (the middle of its frame, so a seek always lands on it). */
export function timeOf(p: number) {
  const frame = Math.round(Math.min(SCENES - 1, Math.max(0, p)) * FILM.frames);
  return (frame + 0.5) / FILM.fps;
}

/** The scroll fraction at the middle of scene i's hold (the rail's links and the arrow keys go there). */
export function sceneAt(i: number) {
  return (i * (FILM.hold + FILM.move) + FILM.hold / 2) / UNITS;
}

/** The scroll fraction where the last beat starts. */
export const REAL_AT = (SCENES * FILM.hold + (SCENES - 1) * FILM.move) / UNITS;

/** The films (scripts/hero-film.ts): phones or wide screens, the page's language, light or dark paper. */
export const filmSrc = (wide: boolean, ar: boolean, dark: boolean) => `/images/hero/film-${wide ? "wide" : "phone"}-${ar ? "ar" : "en"}${dark ? "-dark" : ""}.mp4`;
/** Phones: the photo of the finished site, framed as the film's last frame (wide screens show the whole photo). */
export const realSrc = (ar: boolean) => `/images/hero/real-phone-${ar ? "ar" : "en"}.webp`;
