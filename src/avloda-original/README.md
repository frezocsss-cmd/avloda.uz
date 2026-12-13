# AVLODA — demo v1.0

    npm install
    npm run dev      # development
    npm run build    # dist/index.html (one file, opens in any browser)

Demo account: demo@avloda.demo / demo1234

## Structure
- src/lib/store.jsx   state, demo auth, localStorage (swap for API calls)
- src/data/           sample stories, ideas, mentors, lessons
- src/pages/          routes
- src/components/     layout, cards, logo, shared UI
- brand/              SVG logos (light/dark, icon and wordmark; convert text to outlines before print)
- tests/e2e.cjs       browser test (needs Playwright)

## Works (in the browser)
Routing, UZ/RU/EN interface, search, filters, likes, bookmarks, comments, publishing, profile editing, lesson progress.

## Simulated
Auth (local only), mentor requests (not sent), AI (rules and templates), all people and content, social links.
Likes and comments are visible only in the same browser. Sample content is Uzbek only.

## For production
1. Backend: Node/Express + PostgreSQL.
2. Server-side auth (hashed passwords, sessions, email verification, reset).
3. Real LLM API called from the server, with rate limits.
4. Moderation and reporting.
5. Mentor verification and a consent-based request flow with notifications.
6. Protections for minors.
7. Lawyer-reviewed Privacy Policy and Terms, compliant with Uzbekistan personal data law (including data localisation).
8. Professional translation of content; licensed photography.
9. Hosting, domain, backups, monitoring, analytics.
