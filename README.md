# Team DRSA static portfolio

Independent public-only edition of the Team DRSA website. The full-stack application remains untouched. Content comes from source defaults, not from stored CMS records. Review all content and assets for public-release approval.

## Local
Run npm install, npm run check, and npm run dev -- --hostname 127.0.0.1 --port 3002. Open http://127.0.0.1:3002. Change public contact in lib/portfolio-config.ts. No .env.local, admin, SMTP, inquiry collection or data directory is needed.

## Hosting
For an informational project portfolio, GitHub Pages workflow is provided. Review GitHub Pages usage terms first; use a suitable commercial static hosting provider for a business marketing site. Create an empty repository, commit this folder and its newly generated package-lock.json, then choose GitHub Actions in Settings > Pages. The workflow generates the correct base path using configure-pages and validates exported links before deployment. For other static hosts run npm run check and publish out with a root base path.
