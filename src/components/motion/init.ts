/**
 * Runs in <head> before the first paint (nonce'd inline script, src/app/[locale]/layout.tsx).
 * - html.motion turns on the hidden "before" states of scroll reveals (src/app/motion.css),
 *   only when JS runs and the visitor has not asked for reduced motion.
 * - html[data-at-top] keeps the header transparent over the hero until MotionRoot takes over.
 * If MotionRoot has not started within 3 s (slow or failed script), both are removed, so no
 * content stays hidden and the header falls back to its solid style.
 */
export const motionInitScript = `try{var h=document.documentElement;if(!matchMedia("(prefers-reduced-motion: reduce)").matches)h.classList.add("motion");if(scrollY<48)h.setAttribute("data-at-top","");setTimeout(function(){if(!h.classList.contains("motion-ready")){h.classList.remove("motion");h.removeAttribute("data-at-top")}},3000)}catch(e){}`;
