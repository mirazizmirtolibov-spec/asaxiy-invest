# Asaxiy Invest — Birga o‘sadigan kelajak

A private Uzbek marketing website concept. Buildless static HTML, CSS and JavaScript, 16 pages.

## Source

- `build.py` generates all HTML pages, shared navigation, footer, content and metadata.
- `dist/assets/style.css` holds the responsive design and motion.
- `dist/assets/app.js` handles scroll storytelling, tabs, mobile navigation, FAQ and demo contact forms.
- `.openai/hosting.json` stores the Site identity and static hosting directory.

Run `python build.py` after changing content. The CSS and JS are edited directly.

## Current boundaries

- Stories about a workshop, bakery and commerce are illustrative scenarios, explicitly labelled as examples.
- The hero image is AI-generated; the bread, warehouse and craft photos are downloaded reference photography from Unsplash. Their local WebP files are packaged so imagery does not depend on third-party runtime URLs.
- The logomark and application UI are temporary concept assets.
- The contact form validates name, Uzbek phone number and consent, then stores a draft only in browser localStorage. It does not submit to the company's team or CRM. The page says this before and after submission. Local drafts can be removed on `/maxfiylik/`.
- App Store and Google Play buttons link to verified official app listings.
- Company founding year and Shariah oversight information are based on the company's official website; source links appear on the corresponding detail pages.
- No invented financial performance or social impact statistics are displayed.
- `robots.txt` disallows indexing while this remains a concept.
- Fonts: Manrope and DM Sans, loaded from Google Fonts with system fallbacks.

## Verified

All internal links and packaged asset targets checked, exactly one h1 per page and unique element IDs. Browser QA covered desktop layout, 390px embedded mobile viewport without horizontal overflow, menu navigation, story routing, FAQ expansion, scroll tabs and the complete demo form submission.

## Next production integrations

Replace temporary brand and story assets, supply approved partner stories and impact evidence, attach a CRM endpoint with rate limiting and consent handling, and review approved copy and legal documents before a public launch.
