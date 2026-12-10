# CEEMMY IYKE VENTURES — VS Code project

Complete website source, including light/dark themes, the About Us redesign,
Mr. and Mrs. Emmy Iyke founder sections, customer galleries, map, and admin editor.
Source snapshot: a493b0331978be7837d57ef2f869206a2afa2344 (4 October 2026).

## Open and run on Windows

1. Extract the ZIP first. Open the extracted CEEMMY-IYKE-Website folder in VS Code.
2. Install Node.js 22.13 or newer (Node 22 LTS is suitable).
3. Open Terminal > New Terminal inside VS Code.
4. Run these commands in order:

```powershell
npm install --global pnpm@11.25.0
pnpm install --frozen-lockfile
pnpm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_big_luckman.sql
pnpm run dev
```

The database command is a FIRST-TIME step. Do not repeat it after the table exists.
Open http://localhost:5173 in your browser (or the address printed in the terminal).
Keep the terminal running. Press Ctrl+C to stop it.
For later sessions, run only `pnpm run dev`.

## Local admin dashboard

With the development server running, open:
http://localhost:5173/signin-with-chatgpt?return_to=/admin

This export adapts the existing loopback-only simulated development identity to
match the site's owner check. No password is needed in local development.
It does not sign into your real account, modify the hosted website, or change
production authentication. Use localhost, not a LAN address.

## Where to edit

- app/site.tsx: main page markup and interactions (React's HTML-like TSX)
- app/about-story.tsx: About Us, founders, years in business and awards
- app/globals.css: CSS, responsive layout, animation and themes
- app/theme-toggle.tsx: theme switch
- app/customer-gallery.tsx: swipe galleries and customer viewer
- app/layout.tsx: document wrapper and metadata
- app/admin/: dashboard components
- lib/site-content.ts: default copy, settings and data validation
- lib/content.ts: database operations and owner checks
- app/api/: content-save and upload endpoints
- app/media/: uploaded media delivery
- public/: included image and icon assets
- drizzle/: SQL database migration
- package.json: dependencies and commands

## Content and assets

Included: all tracked source, configuration, SQL and bundled public assets.
Not included: installed dependencies, credentials, build caches, hosted D1 data,
or images/videos separately uploaded to hosted R2 storage. The local website
starts with the bundled default content. You can add content in the local admin.
Founder portraits and exact award titles have not been supplied; upload/add them
through the dashboard when available. Google Fonts and the map need internet.

## Important

This is a full-stack React/TypeScript project, not an index.html file you can
open by double-clicking. The HTML structure lives in .tsx components; CSS lives
in app/globals.css. VS Code Live Server alone cannot run the database or admin.

The production site uses Sites-managed authentication, D1 and R2. Moving this
project to another hosting provider requires configuring those services and a
trusted authentication layer; do not expose unverified identity headers.
This download does not alter the live website.

The original framework documentation is retained in FRAMEWORK-README.md.
The delivered source was previously built successfully in the hosted Linux
workspace; Windows-specific setup has not been run on your computer.
