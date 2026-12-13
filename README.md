# AVLODA

A platform where every generation teaches and learns. Knowledge flows both ways:
younger people share tech and AI, experienced people share work and life — and
anyone can do both. Stories, ideas, mentors, tech lessons, a local AI demo,
profiles, a dashboard and video lessons, all in one place.

React 18 + Vite + Tailwind + React Router. No backend, no API keys: all state
lives in `localStorage` under `avloda-demo-v1`. The build is one self-contained
`dist/index.html`.

## Run

```bash
npm install
npm run dev
npm run build       # single-file dist/index.html
npm run test:e2e    # data, copy, routes and build checks
npx playwright install chromium   # once, for the browser check
npm run test:browser # 360 / 768 / 1440px, interactions, console errors
```

Demo account: `demo@avloda.demo` / `demo1234`. Guests can also publish.

## Product rules

- Home headline: **"Every generation has something to teach."**
- Two equal paths on Home: **I want to learn** and **I want to share**.
- Two lesson directions: **Digital skills** (computer, AI) and **Life and career
  skills** (money, interviews, business, communication).
- Never "for adults only" or "for the elderly". Roles are never fixed by age.
- Simple view is an optional setting (bigger text, fewer animations), default off.
- Every string is written in UZ / RU / EN at the call site: `t(uz, ru, en)`.
- No invented video links: the player shows "Video coming soon" until a source
  is added to `src/data/videos.js`.
- Large readable text, 48px+ touch targets, scroll reveal with depth; all motion
  respects the OS preference, the in-app switch and Simple view.

## Structure

- `src/lib/store.jsx` — demo state, auth, social actions, settings, lesson progress.
- `src/lib/i18n.js` — language list and the `pick()` helper behind `useT()`.
- `src/data/` — stories, ideas, people, categories, text lessons, video lessons.
- `src/components/` — `Logo.jsx` (the two-stroke mark), layout, settings, cards,
  reveal animation and the video lesson player.
- `src/pages/` — Home, Stories, Ideas, Mentors, Tech, AI, Video lessons,
  Learning paths, profiles, dashboard, create, login/register, about and legal.

## Checks

`npm run test:e2e` verifies the two directions, 24 fully translated lessons
split equally between them, no invented video links, required balanced copy in
all three languages, all routes, HashRouter and the single-file build.

`npm run test:browser` opens the built `dist/index.html` in Chromium, visits every
route at 360, 768 and 1440px, checks for horizontal overflow, switches UZ/RU/EN,
toggles Simple view, selects a life-career lesson, publishes as a guest, and
asserts there are no application console errors. Font CDN failures offline are
ignored by that check.
