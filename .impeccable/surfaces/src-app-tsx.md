---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Surface: GDD documentation site (whole app shell + content pages)

Mode: Read. Audience: the solo developer, reading beside Roblox Studio (often half-screen, often next to Studio's dark theme). Job: find a mechanic, number or rule in seconds, trust it, go back to building. Content: MDX files under `content/`, supplied later by the user; sample pages are labeled as samples.

## Direction contract

THESIS: The category standard, played straight: a docs site at the craft level of Tailwind/Vercel, Stripe and Roblox Creator Docs. It refuses the novelty "game-themed" wiki skin and the dense fan-wiki infobox layout; the design disappears into the answer.

OWN-WORLD: Restrained. Neutral ground tinted slightly cool, near-black ink, one calibrated accent whose hue is a single config value so it can take the game's colour later. Geist for UI and reading, Geist Mono only for code and values. Hairline borders, no shadows except on the search dialog. Design-status badges (Locked, Draft, Idea) are the only semantic colour. Light and dark, following the system by default, with dark tuned to sit beside Studio.

STORY: The reader lands, sees which game and which section they're in, scans the sidebar or hits Ctrl+K, reads the answer in the opening paragraph, and checks the status and last-changed date before trusting a number.

FIRST VIEWPORT: A 56px top bar with the game name, search field (Ctrl+K) and theme toggle. A 260px left sidebar of grouped sections with status dots. The centred article column (~70ch) shows the page title, one-line description, status badge with last-changed date, then body. "On this page" sits right at ≥1200px. Under 900px the sidebar becomes a drawer.

FORM: canon (standing exit, user-chosen), reference craft bar: Tailwind/Vercel docs, Stripe Docs, Roblox Creator Docs. seed:5bfb260196763951

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
