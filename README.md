# NORATUN

[![CI](https://github.com/yv993/noraTun-/actions/workflows/ci.yml/badge.svg)](https://github.com/yv993/noraTun-/actions/workflows/ci.yml)
· **Live:** [noratun.vercel.app](https://noratun.vercel.app)
· **59 Vitest tests** run in GitHub Actions with a typecheck and a production build on every push

Residences across Armenia — a one-page site for apartments in Yerevan and
houses in Dilijan, Sevan and Tsaghkadzor, plus a `/homes` catalogue.

> A concept build with an original brand and no client. The phone, email and
> address are placeholders, and the photographs are CGI.

![Home page, desktop](docs/screens/home-desktop.jpg)

| `/homes` catalogue: filters by place, typology and bedrooms, sorted by area | Home page on a phone (390 px) |
| --- | --- |
| ![Catalogue](docs/screens/catalogue-desktop.jpg) | ![Phone](docs/screens/home-phone.jpg) |

## Lighthouse (live site, 16 Dec 2026)

One Lighthouse 13.4 run per page, so expect a few points of noise.

| Page | Device | Performance | Accessibility | Best practices | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | desktop | 84 | 92 | 100 | 1.0 s | 0 |
| `/` | mobile | 67 | 100 | 100 | 3.3 s | 0.001 |
| `/homes` | desktop | 98 | 92 | 100 | 0.7 s | 0 |
| `/homes` | mobile | 69 | 92 | 100 | 3.4 s | 0 |

SEO scores 69 everywhere on purpose: the site is a concept, so it tells search
engines not to index it (`NEXT_PUBLIC_SITE_URL` under Configuration below).

**After week 2 (local production build, 17 Dec 2026, not the live site).**
Measured with `next start` on this machine, one Lighthouse 13.4 run per page.
Accessibility is now 100 on all four: the three ARIA findings and the
`/homes` colour-contrast finding above are fixed. Performance on a local
server is not comparable with the live numbers above, and mobile blocking
time is not fixed.

| Page | Device | Performance | Accessibility | Best practices | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | desktop | 96 | 100 | 100 | 1.1 s | 0 |
| `/` | mobile | 62 | 100 | 100 | 4.2 s | 0 |
| `/homes` | desktop | 98 | 100 | 100 | 0.9 s | 0 |
| `/homes` | mobile | 67 | 100 | 100 | 3.4 s | 0 |

Still to fix: mobile blocking time (about 1.1 s in these runs, mostly the
scroll choreography).

## What this project shows

- **Scroll choreography with a fallback.** GSAP ScrollTrigger and Lenis run
  only at `(min-width: 861px) and (prefers-reduced-motion: no-preference)`.
  Phones, reduced motion and no-JS get static stacks, and no content depends
  on JavaScript to be seen.
- **Images with no layout shift.** Every photograph is a self-hosted static
  import with real dimensions and a blur placeholder. CLS is 0 on desktop.
- **Tests where a failure would be silent.** These cover the enquiry form's bot
  traps and rate limit, the "delivered" flag, the indexing gate, and a
  round trip of all 17 listings through the admin's JSON.
- **Component tests and shareable filters.** React Testing Library tests
  drive the `/homes` filters the way a visitor does, and the filters live in
  the URL (`/homes?place=dilijan&type=duplex&beds=3&sort=area-asc`), so a
  filtered list can be linked, reloaded and returned to with Back.
- **Security headers** on every response: X-Frame-Options, nosniff,
  Referrer-Policy and Permissions-Policy.

## Stack

- **Next.js 15** (App Router) and **React 19**, TypeScript throughout
- **GSAP** with ScrollTrigger for the scroll choreography
- **Lenis** for site-wide smooth scrolling
- Plain CSS in `app/globals.css` — no utility framework
- Photography self-hosted from `assets/photos` as static imports, so every
  image ships with real dimensions and an automatic blur placeholder

## Running it

```bash
npm install
npm run dev     # http://localhost:3800
```

```bash
npm run build   # production build
npm start       # serve the build on :3800
npm run typecheck
npm test        # vitest, 59 tests — run before every push
npm run test:watch
```

CI (`.github/workflows/ci.yml`) runs typecheck, tests and a build on every push
and pull request to `main`, with an advisory (non-blocking) dependency audit
alongside. Mark **verify** as a required check on the branch so a red build
cannot reach Vercel.

The tests cover the paths that fail silently: the enquiry route's two bot traps
and its rate limit, the delivery flag the dialog reads before it promises a call
back, the origin/indexing gate that once shipped `index: true` alongside
`Disallow: /`, and a round trip of every listing through the admin's JSON so an
edit cannot quietly drop a floor plan.

## Layout

| Path | What lives there |
| --- | --- |
| `app/` | routes, metadata, global stylesheet, the contact endpoint |
| `components/` | the page views and the interactive bands |
| `components/ui/` | the botanical crest and the map hotspot |
| `lib/content.ts` | every string and photograph on the site, in one file |
| `lib/eases.ts` | the five scroll easing curves, sampled numerically |
| `assets/photos/` | source photography (imported, optimised at build) |
| `public/` | icons, manifest, the cloud strip and the flora cut-outs |

Editing copy or swapping a photograph is almost always a change to
`lib/content.ts` alone.

## Motion

The scroll work is gated to wide screens with motion enabled. Phones, visitors
with reduced motion, and anyone without JavaScript get a static composition of
the same content — the animated layers are never the only way to reach a fact.

## Configuration

Copy `.env.example` to `.env.local`. Until `NEXT_PUBLIC_SITE_URL` is a real
https origin, `robots.txt` blocks indexing. The call-back form works with
either a Resend key or a webhook; with neither it validates, logs server-side
and offers the phone number instead of silently failing.

Everything optional is **off until an env var turns it on, and off means absent
rather than disabled** — an unconfigured site ships no analytics script, no
third-party request and no extra bytes:

| Set | Gives you |
|---|---|
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` / `NEXT_PUBLIC_UMAMI_ID` / `NEXT_PUBLIC_GA_ID` | Page views plus six named events: `home_view`, `filter_use`, `ask_open`, `ask_sent`, `ask_undelivered`, `phone_click` |
| `ERROR_WEBHOOK_URL` | Client and server crashes pushed to Slack/Discord/Zapier |
| `ADMIN_PASSWORD` | `/admin`. Unset means closed, not open |
| `RESEND_API_KEY` + `CONTACT_TO`, or `CONTACT_WEBHOOK_URL` | Enquiries actually delivered |

Crashes are **always** written to the runtime log as `[noratun/error] {…}`
whether or not a webhook is set — that string is what to alert on in Vercel.
`ask_undelivered` firing at all means leads are only reaching that log, which is
the one failure that is otherwise invisible from the outside.

Plausible and Umami are cookieless and need no consent banner. GA4 sets cookies
and does — switching it on is a legal change, not just a config one.
