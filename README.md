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

## Shared design system

- Use Asaxiy Sans with regular body text and semibold headings and action labels. Use the shared page, section, card, body and caption sizes in `typography.css`.
- Use white for the page canvas, `#F3F5F7` for quiet panels, and `#007C7C` for primary actions and the footer. Use outlined secondary actions and white buttons over dark photography.
- Align standard content to the navigation width and gutters. Use the shared panel spacing, radius and subtle borders from `design-system.css`.
- Keep photo-led openings and storytelling scenes responsive to their own composition. The shared styles apply to the elements around them.

## Current boundaries

- Stories about a workshop, bakery and commerce are illustrative scenarios, explicitly labelled as examples.
- Homepage and illustrative story photographs are downloaded stock photography from Unsplash. The About page uses real Asaxiy store photos from the official Asaxiy Books Telegram channel. The previous AI-generated hero was removed. Exact stock sources are in `asset-notes.md`; all image files are bundled locally.
- The logo uses the supplied `Asaxiy Invest logo White.svg` vector paths. A dark treatment and matching icon are derived from that file. The application UI remains a concept.
- The contact form validates name, Uzbek phone number and consent, then stores a draft only in browser localStorage. It does not submit to the company's team or CRM. The page says this before and after submission. Local drafts can be removed on `/maxfiylik/`.
- App Store and Google Play buttons link to verified official app listings.
- Company founding year and Shariah oversight information are based on the company's official website; source links appear on the corresponding detail pages.
- No invented financial performance or social impact statistics are displayed.
- `robots.txt` disallows indexing while this remains a concept.
- Typeface: self-hosted Asaxiy Sans 2.001, with Arial as the fallback.

## Verified

All internal links and packaged asset targets checked, exactly one h1 per page and unique element IDs. Browser QA covered desktop layout, 390px mobile viewport without horizontal overflow, menu navigation, story routing, FAQ expansion, goal image tabs and the complete demo form submission.

## Next production integrations

Replace temporary brand and story assets, supply approved partner stories and impact evidence, attach a CRM endpoint with rate limiting and consent handling, and review approved copy and legal documents before a public launch.

## Opening scroll sequence

The opening now follows the supplied 16.69-second recording. The hero photograph remains fixed. Its phone aperture becomes the central portrait card, preserving the exact underlying crop; a white panel expands outward from the aperture, revealing two side cards. The trio scales down to a centre width of 15.66% of the desktop viewport and measured 451:643 proportions. At the source’s 1440×810 CSS viewport the centre is 225.5×321.5px; side cards are 206.5×291.5px, with centres spaced by 233px. The existing directional goal selection and reduced-motion fallback remain. Mobile uses the same aperture reveal with responsive portrait sizing.

## About story

`about_story.py` contains the scoped editorial About page. `dist/assets/about.css` styles only `.about-story`. Primary history and figures: https://asaxiy.uz/page/about; Invest founding and business model: https://asaxiyinvest.com/uz/about-us. Book sales are explicitly historical (2024); undated official totals are not live counters. The development curve is explicitly symbolic, not a financial data chart.

## Impact page

`impact_story.py` and scoped `impact.css`/`impact.js` present an image-led narrative: large hero photo, editorial story, full-width animated SVG, story, photographic slideshow, community story, large ambition typography, meeting photograph and a unified voice stream. The slideshow crossfades automatically only while visible, pauses when hidden/focused and offers previous/next/pause, arrow keys and touch swipe. Reduced-motion disables autoplay and motion. All three gallery photos retain full source resolution. No testimonial tabs or dashboard cards remain. Investor excerpts retain their actual attribution; the trader voice is visibly labelled as a fictional example. The $1bn ambition remains labelled a strategic goal.

## Home mobile adaptation

`dist/assets/home-mobile.css` is loaded only for home layouts. It retains the brand palette and desktop layout, with fluid heading sizes, 16px body text, 44–50px touch controls, symmetrical gutters, a scroll-snap story strip, stacked calculator and contact form, and direct store buttons on phones. The phone reveal reserves space using the actual rendered text height. Short landscape screens and reduced-motion preferences use readable normal-flow scenes; oversized coin chapters also fall back to normal flow. Coin motion pauses while the document is hidden.

QA: 320×568, 360×640, 390×844, 430×932, 768×1024, 844×390 and 1280×832 browser frames; checked document overflow, mobile menu, phone reveal, coin chapters, FAQ, calculator inputs/chart, store anchors and contact layout. This is browser layout QA, not a physical iOS/Safari device test.
