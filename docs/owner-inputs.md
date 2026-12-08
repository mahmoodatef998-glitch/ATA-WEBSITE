# Owner inputs needed before launch

`npm run check:launch` fails until each is resolved in `src/lib/site.ts` (or env).

1. Logo as SVG + exact brand colours (current logo is a placeholder).
2. Panels: designed/assembled in-house, via a partner workshop, or traded only? (decides "manufacturing" wording; default is "design, supply and integration").
3. MV switchgear / RMU in scope? (MV page is not built until yes.) Which GCC/Africa export markets?
4. Distributor / authorisation letters for any brand (until then: "Brands we supply" only).
5. Working hours, confirm +971 50 940 3180 is on WhatsApp, TRN, Arabic tagline, www vs apex domain.
6. Real photos/videos of panels, cable deliveries and projects; project list with permission to name clients.
7. Owner names on About: yes/no (default no).
8. Cross-link with the sister company's site: yes/no (default no).
9. Email provider for notifications (Resend/SMTP) and new Supabase + Vercel projects, separate from the sister site.
10. Reply-time wording for form success screens (currently none promised).
11. Google Business Profile for ATA.
12. GA4: create a property (or give access) so `NEXT_PUBLIC_GA4_ID` can be set; or decide to launch with Vercel Analytics only.
13. Old website URLs on ataswg.com, if there was one, so each gets a redirect (see docs/launch.md §9).
