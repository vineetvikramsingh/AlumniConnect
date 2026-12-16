# Alumni Connect — V2

A responsive, university-themed, static HTML5/CSS3/vanilla JavaScript website. The existing 13 pages are retained and two role workspaces have been added.

## Start

Extract the ZIP, open the `alumni-connect` folder in VS Code, and run `index.html` using Live Server. Alternatively run `python -m http.server 8000` from the folder and open `http://localhost:8000/`. No packages or external assets are required. Serve from one consistent origin for local browser storage to work across pages.

## Sign in and explore

- Student login: `pages/student-login.html` → `pages/student-panel.html`.
- Alumni login: `pages/alumni-login.html` → `pages/alumni-panel.html`.
- Enter any syntactically valid email address and any non-empty password; registration is optional. Use fictional credentials only. Passwords are never persisted or checked. Registration retains required-field validation and image preview.
- The dashboard link redirects to the current role workspace when signed in. Each panel checks local role state. Sign out clears current profile/session; browser-local saved data remains unless you clear site data.
- Student workspace: directory, mentorship, job search and saving, resources, private notes, community and personal activity.
- Alumni workspace: mentorship preferences, adding opportunities to a local board, directory, community, resources, private notes and activity. Opportunities added on the same browser appear on the opportunities page.

## Assets and design

All visual assets are bundled. `images/network-hero.webp` is a newly generated editorial networking image, compressed to WebP; four custom vector scenes illustrate alumni, student, mentor and community roles. `assets/icons/` holds reusable SVG icons. The homepage adds gentle entrance, floating icon and scroll-reveal motion, responsive cards, and reduced-motion support. Mobile workspaces use a collapsible sidebar.

## Important implementation boundaries

This is a frontend prototype, not a secure or deployed university network. Open login is deliberately requested for testing, not authentication. Do not use real credentials or personal data. Browser storage is not a database. Mentorship, connection requests, community posts and contact interactions do not transmit anything to other users. Chat is private local notes, not live messaging. Example profiles, listings and testimonials remain marked as illustrative/sample to avoid claiming they are real. Homepage numbers are labeled aspirational targets, not measured membership statistics. These targets are placeholders for future product planning, not university-endorsed targets. Uploaded profile pictures are previewed but not persisted. For production, add a backend, authenticated authorization, storage, moderation, consent/privacy controls, and validated actual data. Do not deploy permissive login as real authentication.

## Structure

- `index.html` — all homepage sections
- `pages/` — 14 additional HTML pages including the two separate workspaces
- `css/` — shared styles and page-specific CSS
- `js/` — shared helpers and page-specific JS
- `assets/` — logo, reusable icons, resource files
- `images/` — WebP and SVG illustrations
- `TESTING.md` — test coverage and limitations
