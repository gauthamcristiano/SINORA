# SINORA Website

A responsive, multi-page React website starter for SINORA, built with Vite, React Router, GSAP and Lucide icons.

## Included pages

- Home
- About
- Services
- Work
- Careers
- Insights
- Contact

The design uses SINORA's brand palette:
- Electric Indigo `#4646F2`
- Vivid Orange `#FF5C35`
- Neuro Lime `#D9FF43`
- Cloud White `#FAFAFF`
- Deep Ink `#17152D`

## Run locally

1. Install Node.js (LTS) from https://nodejs.org/
2. Extract the ZIP.
3. Open a terminal inside the extracted `SINORA-WEBSITE` folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local address printed in the terminal (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in the `dist` folder.

## Upload to GitHub

Create a repository, then upload the contents of this folder. Do not upload `node_modules`. Keep `package.json`, `index.html`, `vite.config.js`, `src/` and `public/`.

## Deploy

### Vercel / Cloudflare Pages
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`
- Keep `base: '/'` in `vite.config.js`.

For React Router, configure your host to serve `index.html` for unknown routes (SPA fallback). Vercel generally detects Vite; Cloudflare Pages can use an `_redirects` file containing `/* /index.html 200` in `public/`.

### GitHub Pages
For a repository named `sinora-website`, set `base: '/sinora-website/'` in `vite.config.js`, then build and deploy the `dist` directory using your preferred GitHub Pages workflow. Configure SPA fallback if you need direct refreshes on nested routes; a hash router is an alternative for GitHub Pages.

## Customize the brand

- Replace the text wordmark in `src/App.jsx` (`Header` and `Footer`) with the official SINORA logo image when ready.
- Add image assets to `public/assets/` and reference them with `/assets/your-image.webp`.
- Update project names, descriptions and categories in the `projects` array in `src/App.jsx`.
- Update service information in the `services` array.
- Update contact and careers email addresses before launch.

## Important launch checklist

- Replace sample project cards with approved real projects and images.
- Confirm company story, team information and service availability.
- Replace `hello@sinora.studio` and `careers@sinora.studio` with official addresses.
- Connect the Contact form to a real form backend or API. The current form is a front-end demonstration and does not transmit or store submissions.
- Add privacy policy and terms pages before collecting personal information.
- Add your official logo and social media URLs.
- Test all pages and form flows on real devices.

## Notes

The 3D hero artwork is built with CSS shapes as a lightweight visual treatment, not a WebGL scene. GSAP ScrollTrigger powers reveal animations. The project intentionally avoids a heavy 3D dependency in this first starter so it stays relatively lightweight and easy to run.
