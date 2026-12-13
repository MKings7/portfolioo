# Martin Munyua · Portfolio

The React entry point is `src/studio.tsx`. The earlier JSX version remains in the working tree for reference. Only `site-assets` files explicitly named in `scripts/build.mjs` go into the new release. Keep scans, signatures, personal records and the legacy public directory out of deployment. A public repository or older deployment can still expose past files. Review their visibility separately before publishing.

## Build and check

Use Node 22 or later and run `npm ci` on a machine with registry access. Run `npm run typecheck`, `npm run build` and `npm run build:offline`. Vite remains the development server through `npm run dev`. Production uses esbuild to split the React application, generate metadata and write static routes. The production root is `dist/portfolioo` under the GitHub Pages path /portfolioo/. To preview those routes locally, run `python -m http.server 4183 --directory dist --bind 127.0.0.1` and visit http://127.0.0.1:4183/portfolioo/. Open `dist/preview/Martin-Munyua.html` directly for the self-contained edition. It uses hash navigation.

Run `python scripts/check.py` after both builds using Python 3.12, Playwright and Chrome. Browser requests for the test domain are served locally from the release files. The form tests use mock responses. The reported DOM timing is a local diagnostic, not a network benchmark. Run Lighthouse separately on the served production build. Never upload the entire working directory.

## Content and documents

- Edit `src/profile.json` for roles, achievements, skills, education, credentials and the two CV editions. Rebuild the PDFs with `python scripts/resume.py` before rebuilding the website. Install ReportLab and Pillow. The generator expects Segoe UI, Segoe UI Bold and Consolas in the Windows Fonts directory or CV_FONTS. The public CV excludes identifiers, signatures and referee details.
- Edit `src/work.ts` for cases and `src/model.ts` for architecture, services and technology groups. Update related featured summaries in profile.json when case facts change. Use only anonymised examples in Demo.tsx.
- The 2019 freelance start follows the source CV. The earlier portfolio listed 2017. The March 2019 date denotes employment at Chantilly, without dating a promotion. The published impact numbers are self-reported in the CV. The 30× comparison uses 300 divided by 10. No external verification or client endorsement is implied.
- Only the public profile is linked on GitHub. No verified individual project repositories, booking link or credential verification URLs were supplied.

## Optional contact delivery and AI

By default, the form prepares an email draft. The visitor must send it in their mail client. WhatsApp and direct email links also work. Ask Martin matches questions against local topics. No form or chat data is sent to the API in this mode.

For server delivery, run `python scripts/api.py` behind a separate HTTPS reverse proxy with a request-size limit and per-client throttling. It listens on loopback port 8787. Configure SITE_ORIGIN as the website origin without a path, SMTP_HOST, SMTP_PORT (implicit TLS, default 465), SMTP_FROM, SMTP_USER and SMTP_PASSWORD on the server. The destination is fixed to the profile email. Set PORTFOLIO_ENDPOINT to the public HTTPS base of this service without a trailing slash at build time. Route /contact and /ask to the service. The simple in-memory limiter is shared if the proxy uses a single address. Test with your own mail account before enabling publicly.

To enable optional topic classification, set PORTFOLIO_AI=1 during the build and configure AI_ENDPOINT (HTTPS chat completions URL), AI_MODEL and AI_KEY only on the server. The endpoint receives a question and topic names and returns an index. Answers are drawn from the portfolio even in AI mode. Inform visitors of external processing before enabling. Never put passwords or keys in client code or commit them. GitHub Pages alone cannot run the Python process.

The source archive contains only the new application, configuration, public assets and build scripts. The release archive is ready to unpack at the publishing root of the existing project site. Neither archive runs a deployment.
