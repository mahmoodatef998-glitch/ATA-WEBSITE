import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Container, buttonClass } from "@/components/ui/primitives";
import { ChevronIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { cableLinks, switchgearLinks, type NavLink } from "@/lib/nav";
import { site, waLink } from "@/lib/site";

/** Hamburger whose three bars fold into a cross while the menu is open (motion.css: .menu-icon). */
function MenuToggleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="menu-icon h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path className="l1" d="M4 6h16" />
      <path className="l2" d="M4 12h16" />
      <path className="l3" d="M4 18h16" />
    </svg>
  );
}

/**
 * Sticky header. Motion (motion.css): slides in on load; transparent at the top of the page and
 * solid, blurred and (desktop) compact once scrolled (html[data-at-top], set by MotionRoot); nav
 * links underline from the reading start; dropdowns fade and lift with their items in a cascade.
 */
export async function Header({ locale, pathname }: { locale: Locale; pathname: string }) {
  const t = await getTranslations({ locale, namespace: "nav" });
  const tc = await getTranslations({ locale, namespace: "cta" });
  const other: Locale = locale === "en" ? "ar" : "en";
  const inSection = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  // `short` labels keep the desktop bar on one line at 1024 px; the mobile menu uses the full ones.
  const groups: { label: string; short: string; hub: NavLink; links: NavLink[] }[] = [
    { label: t("switchgear"), short: t("switchgearShort"), hub: { href: "/switchgear", label: t("allSwitchgear") }, links: switchgearLinks(locale) },
    { label: t("cables"), short: t("cablesShort"), hub: { href: "/cables", label: t("allCables") }, links: cableLinks(locale) },
  ];
  const tools: NavLink[] = [
    { href: "/tools/cable-size-calculator", label: t("cableCalc") },
    { href: "/tools/panel-rfq-builder", label: t("panelBuilder") },
  ];
  // "More" menu: breadth pages, About, then tools after a divider (keeps the desktop bar on one line).
  const pages: NavLink[] = [
    { href: "/components", label: t("components") },
    { href: "/brands", label: t("brands") },
    { href: "/industries", label: t("industries") },
    { href: "/locations", label: t("locations") },
    { href: "/news", label: t("news") },
    { href: "/about", label: t("about") },
  ];
  const more: NavLink[] = [...pages, ...tools];
  const navItem = "nav-link inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 text-sm font-semibold transition-colors hover:text-primary xl:px-3";
  // data-match: MotionRoot re-marks the active section after client navigations (the layout,
  // and so this header, is not re-rendered when only the page changes).
  const active = (hrefs: string[]) => ({
    "data-match": hrefs.map((h) => `/${locale}${h}`).join(" "),
    ...(hrefs.some(inSection) ? { "data-active": "" } : {}),
  });
  const dd = "dd absolute start-0 top-full rounded-xl border border-border bg-elevated p-2 shadow-xl";

  return (
    <header className="site-header sticky top-0 z-40">
      <span className="hdr-bg" aria-hidden="true" />
      {/* Reading progress for long pages, driven by the GSAP "read" scene (scenes.ts). */}
      <span className="read-progress" aria-hidden="true">
        <span />
      </span>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus:rounded focus:bg-elevated focus:px-3 focus:py-2">
        {t("skip")}
      </a>
      <Container className="hdr-inner flex h-16 items-center justify-between gap-4">
        <Link href="/" className="hdr-logo shrink-0">
          <Logo tagline={site.tagline.en} />
          <span className="sr-only"> – {t("home")}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {groups.map((g) => (
            <div key={g.hub.href} className="group relative">
              <Link href={g.hub.href} className={`${navItem} text-fg`} {...active([g.hub.href])}>
                {g.short}
                <ChevronIcon className="h-4 w-4 opacity-60 transition-transform duration-300 group-hover:rotate-180" />
              </Link>
              <div className={`${dd} w-72`}>
                {g.links.map((l) => (
                  <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-2 text-sm hover:bg-surface hover:text-primary">
                    {l.label}
                  </Link>
                ))}
                <Link href={g.hub.href} className="mt-1 block rounded-lg border-t border-border px-3 pt-2 pb-1 text-sm font-semibold text-primary">
                  {g.hub.label}
                </Link>
              </div>
            </div>
          ))}
          <Link href="/generators" className={navItem} {...active(["/generators"])}>
            {t("generators")}
          </Link>
          <div className="group relative">
            <span tabIndex={0} className={`${navItem} cursor-default`} {...active(more.map((l) => l.href))}>
              {t("more")}
              <ChevronIcon className="h-4 w-4 opacity-60 transition-transform duration-300 group-hover:rotate-180" />
            </span>
            <div className={`${dd} w-64`}>
              {more.map((l, i) => (
                <Link key={l.href} href={l.href} className={`block rounded-lg px-3 py-2 text-sm hover:bg-surface hover:text-primary${i === pages.length ? " mt-1 border-t border-border pt-3" : ""}`}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/contact" className={navItem} {...active(["/contact"])}>
            {t("contact")}
          </Link>
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={`/${other}${pathname === "/" ? "" : pathname}`}
            hrefLang={other}
            lang={other}
            data-switch-locale={other}
            title={t("languageLabel")}
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-3 text-sm font-semibold transition-colors hover:text-primary"
          >
            {t("language")}
          </a>
          <ThemeToggle label={t("theme")} />
          <a href={waLink()} data-track="whatsapp" data-label="header" rel="nofollow noopener" target="_blank" className={buttonClass("whatsapp", "hidden sm:inline-flex lg:hidden xl:inline-flex")}>
            <WhatsAppIcon className="h-4 w-4" />
            {tc("whatsapp")}
          </a>
          <Link href="/request-quote" data-magnetic className={buttonClass("primary", "hidden md:inline-flex")}>
            {t("rfq")}
          </Link>

          <details className="menu group/menu relative lg:hidden">
            <summary className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-lg [&::-webkit-details-marker]:hidden" aria-label={t("menu")}>
              <MenuToggleIcon />
            </summary>
            <div className="menu-panel fixed inset-x-0 top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-bg p-4 shadow-xl">
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {groups.map((g) => (
                  <div key={g.hub.href} className="py-2">
                    <Link href={g.hub.href} className="block py-2 text-base font-bold text-heading">
                      {g.label}
                    </Link>
                    <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
                      {g.links.map((l) => (
                        <Link key={l.href} href={l.href} className="block rounded-lg px-2 py-2.5 text-sm text-muted hover:bg-surface hover:text-fg">
                          {l.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
                {[{ href: "/generators", label: t("generators") }, ...more, { href: "/contact", label: t("contact") }].map((l) => (
                  <Link key={l.href} href={l.href} className="block border-t border-border py-3 text-base font-semibold">
                    {l.label}
                  </Link>
                ))}
                <Link href="/request-quote" className={buttonClass("primary", "mt-3 w-full")}>
                  {t("rfq")}
                </Link>
              </nav>
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
