/**
 * Runs before paint (nonce'd inline script, src/app/[locale]/layout.tsx) so the theme never flashes.
 * Kept out of ThemeToggle.tsx: a string exported from a "use client" module reaches the server as
 * a client reference, which rendered as a function body (a syntax error) instead of this script.
 */
export const themeInitScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;
