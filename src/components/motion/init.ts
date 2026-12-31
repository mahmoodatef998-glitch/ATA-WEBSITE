/**
 * Runs in <head> before the first paint (nonce'd inline script, src/app/[locale]/layout.tsx).
 * - html.motion turns on the hidden "before" states of scroll reveals (src/app/motion.css),
 *   only when JS runs and the visitor has not asked for reduced motion.
 * - html.story (same condition) lays the home hero out as its pinned storyline (SparkHero, scene "spark").
 * - html[data-at-top] keeps the header transparent over the hero until MotionRoot takes over.
 * If MotionRoot has not started within 3 s (slow or failed script), motion and data-at-top are removed, so no
 * content stays hidden and the header falls back to its solid style. html.story stays: the pinned hero shows its
 * first scene complete without script, and switching it back to stacked bands late would move the page.
 */
export const motionInitScript = `try{var h=document.documentElement;if(!matchMedia("(prefers-reduced-motion: reduce)").matches)h.classList.add("motion","story");if(scrollY<48)h.setAttribute("data-at-top","");setTimeout(function(){if(!h.classList.contains("motion-ready")){h.classList.remove("motion");h.removeAttribute("data-at-top")}},3000)}catch(e){}`;
