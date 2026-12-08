# Portfolio v2.1: search and usability audit

## What was getting in the way
- The previous HTML emitted a hard-coded homepage canonical on other URLs, including the About page and individual articles. Now each public page has one self-referencing canonical. The sitemap uses the same source for blog paths and includes the gallery and portrait.
- Search results for the name include several different people. The home and About pages now identify Hardik Yadav (हार्दिक यादव), his work, his location, and his GitHub handle. The real portrait, ProfilePage/Person markup, visible profile links, and blog bylines connect the same identity. Unsupported rating and duplicate-domain assertions were removed.
- The Services rail used a JavaScript spring on top of smooth scrolling and requested large remote artwork. It now uses a CSS scroll-driven desktop transform where supported and a swipe/keyboard-friendly native snap rail on mobile, smaller windows, and reduced motion. Images are local, responsive WebP; the hero video pauses offscreen and a decorative loader no longer blocks the page.
- The FAQ answers were split between animated widgets and a separate markup-only list. The new FAQ renders the actual answers as accessible HTML and links to related pages. No FAQ rich results are promised.

## Research applied
- [Brittany Chiang](https://brittanychiang.com/): clear identity, links and project specifics rather than generic positioning.
- [Lee Robinson](https://leerob.com/): prominent, named writing links.
- [Google’s AI Search optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): prioritize helpful original content and normal discovery, not GEO hacks or keyword repetition.
- [Google Search Central: image performance video](https://www.youtube.com/watch?v=_6Tz_-3_4ok) and [Google Images guidance](https://developers.google.com/search/docs/appearance/google-images): responsive dimensions, compression, descriptive context and crawlable images.
- [Google ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page) and [Article](https://developers.google.com/search/docs/appearance/structured-data/article): link real author pages from article metadata and visible bylines.

## After deployment
Submit the sitemap in the verified Google Search Console property and inspect the homepage, About page and a representative article. Track queries for both spellings of the name, location-qualified website development queries, and Image search impressions. The best next content investment is original project case studies with the developer’s specific role, actual screenshots and verified outcomes. A code release can improve crawlability, but does not promise indexing, rankings, or AI citations.
