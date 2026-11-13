# Asaxiy Invest — Birga o‘sadigan kelajak

A private Uzbek marketing website concept, redesigned around Revolut-inspired full-bleed photography, large headlines, transparent UI frames and clear pill buttons. Buildless static HTML, CSS and JavaScript, 16 pages.

## Source

- `build.py` generates all HTML pages, shared navigation, footer, content and metadata.
- `revolut_home.py` holds the new home page.
- `dist/assets/revolut.css` provides the new visual system across all pages.
- `dist/assets/revolut.js` handles accessible goal image tabs and hero scroll movement.
- `dist/assets/style.css` holds the responsive design and motion.
- `dist/assets/app.js` handles scroll storytelling, tabs, mobile navigation, FAQ and demo contact forms.
- `.openai/hosting.json` stores the Site identity and static hosting directory.

Run `python build.py` after changing content. The CSS and JS are edited directly.

## Current boundaries

- Stories about a workshop, bakery and commerce are illustrative scenarios, explicitly labelled as examples.
- Every displayed photograph is downloaded stock photography from Unsplash. The previous AI-generated hero was removed. Exact stock sources are in `asset-notes.md`; all image files are bundled locally.
- The logo uses the supplied `Asaxiy Invest logo White.svg` vector paths. A dark treatment and matching icon are derived from that file. The application UI remains a concept.
- The contact form validates name, Uzbek phone number and consent, then stores a draft only in browser localStorage. It does not submit to the company's team or CRM. The page says this before and after submission. Local drafts can be removed on `/maxfiylik/`.
- App Store and Google Play buttons link to verified official app listings.
- Company founding year and Shariah oversight information are based on the company's official website; source links appear on the corresponding detail pages.
- No invented financial performance or social impact statistics are displayed.
- `robots.txt` disallows indexing while this remains a concept.
- Fonts: Manrope and DM Sans, loaded from Google Fonts with system fallbacks.

## Verified

All internal links and packaged asset targets checked, exactly one h1 per page and unique element IDs. Browser QA covered desktop layout, 390px mobile viewport without horizontal overflow, menu navigation, story routing, FAQ expansion, goal image tabs and the complete demo form submission.

## Next production integrations

Replace temporary brand and story assets, supply approved partner stories and impact evidence, attach a CRM endpoint with rate limiting and consent handling, and review approved copy and legal documents before a public launch.

## Opening scroll sequence

The home page opens with one sticky photographic stage. Scroll progress fades the hero into the goal selector and morphs the investment card into the goal card. The initial goal shares the hero photograph. Other goal tabs crossfade alternative stock images; scrolling back restores the hero photograph. The statement section follows this sequence. Reduced-motion preference keeps the same content order as ordinary sections without pinning or morphing.
