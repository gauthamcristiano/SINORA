# SINORA website

**Imagine. Innovate. Inspire.**

A multi-page React website: Home, About, Services, Our Work, Careers, Insights and Contact, with detail pages for services, projects and articles, plus draft Privacy and Terms pages.

Stack: React, Vite, React Router, GSAP ScrollTrigger, Three.js (React Three Fiber), Lenis, Framer Motion, Lucide icons. Fonts are bundled (no Google Fonts request).

---

## Before you go live (checklist)

- [ ] Connect the forms (they **cannot send anything** until you do)
- [ ] Add email, phone, location and social links
- [ ] Check every service is something you really offer today
- [ ] Rewrite or approve the draft company copy (story, vision, mission, values, culture)
- [ ] Replace or remove the sample projects and sample articles
- [ ] Add team profiles, or remove that section
- [ ] Complete the Privacy Policy and Terms, ideally with legal advice
- [ ] Set the full image address for link previews in `index.html`

---

## 1. Extract the ZIP

- **Windows:** right-click `SINORA-WEBSITE.zip`, choose **Extract All**.
- **Mac:** double-click the ZIP.

You get a folder called `SINORA-WEBSITE`.

## 2. Install what you need

1. Install **Node.js** (version 22 LTS or newer) from https://nodejs.org
2. Open a terminal **inside the project folder**
   - Windows: open the folder, click the address bar, type `cmd`, press Enter
   - Mac: right-click the folder, choose **New Terminal at Folder**
3. Run:

```bash
npm install
```

## 3. Run it on your computer

```bash
npm run dev
```

Open the address shown (usually http://localhost:5173). Press `Ctrl + C` to stop.

## 4. Build the production version

```bash
npm run build
npm run preview
```

The finished website is in the `dist` folder. `preview` lets you check it locally.
Opening `dist/index.html` by double-clicking will not work; use `preview` or a host.

---

## 5. Put it on GitHub

Create an empty repository at https://github.com/new (no README, no .gitignore). Install Git from https://git-scm.com, then in the project folder:

```bash
git init
git add .
git commit -m "SINORA website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Using Git (or GitHub Desktop) is recommended: dragging files into the GitHub web page can miss hidden items such as `.github` and `.gitignore`. Never upload `node_modules`.

## 6. Deploy

### Vercel
1. Sign in at https://vercel.com, choose **Add New → Project**, import your repository.
2. Vercel detects Vite. Press **Deploy**.
3. Page refreshes work because of `vercel.json`.

### Cloudflare Pages
1. In the Cloudflare dashboard go to **Workers & Pages → Create → Pages**, connect the repository.
2. Framework preset **Vite**, build command `npm run build`, output directory `dist`.
3. Add environment variable `NODE_VERSION` = `22`.
4. Page refreshes work because Pages serves `index.html` for unknown paths when there is no `404.html`. Do not set `GITHUB_PAGES` here.

If Cloudflare only offers the "Workers" flow, deploy `dist` as static assets with `not_found_handling = "single-page-application"`.

### GitHub Pages
1. Repository **Settings → Pages → Source: GitHub Actions**.
2. **Settings → Secrets and variables → Actions → Variables**: add `ENABLE_PAGES` = `true`.
3. **Actions** tab → **Deploy to GitHub Pages** → **Run workflow**.

The base path (for example `/your-repo/`) is detected automatically. To override it, add a `VITE_BASE_PATH` variable (use `/` for a custom domain). The build copies `index.html` to `404.html` so refreshing a page works. GitHub still reports status 404 for those direct links, which search engines may not index; Vercel or Cloudflare avoid this.

To build for GitHub Pages by hand (Mac/Linux):

```bash
GITHUB_PAGES=true VITE_BASE_PATH=/your-repo/ npm run build
```

Free plans and their terms change, and some limit commercial use. Check the host's current terms.

---

## Connect the forms

The Contact and Careers forms send a JSON `POST` request. Until you configure an address they tell visitors the message was **not** sent.

1. Create a form endpoint with a service such as Formspree or Web3Forms, or use your own server.
2. Copy `.env.example` to a new file named `.env`.
3. Fill it in:

```bash
# Formspree
VITE_FORM_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID

# or Web3Forms
VITE_FORM_ENDPOINT=https://api.web3forms.com/submit
VITE_FORM_ACCESS_KEY=YOUR_PUBLIC_ACCESS_KEY
```

4. Restart `npm run dev` and send a test message. Confirm it arrives.
5. Add the same variables on your host (Vercel or Cloudflare: **Environment variables**; GitHub: **Actions → Variables**), then redeploy.

Your own server must accept JSON, allow your website's origin (CORS), return a 2xx status only when the message was accepted, and validate input itself. Browser checks and the hidden spam field are not security; turn on the service's spam protection. Everything starting with `VITE_` is public, so never put a secret key there.

Careers applicants share a **link** to their portfolio or résumé; file upload is not included.

---

## 7. Replace the logo and images

| What | Where |
|---|---|
| Website logo | `src/assets/logo/sinora-logo.webp` (transparent background, same file name) |
| Original logo you supplied | `public/logo/sinora-logo-original.jpg` |
| Browser tab and phone icons | `public/icons/` |
| Link preview image | `public/images/og-image.jpg` |
| Project artwork | `src/assets/projects/` |

The website logo was cut out from your JPEG, about 857 × 171 pixels. If you have the original vector or a high-resolution transparent export, use it for sharper edges. If its shape differs, update `width` and `height` in `src/components/Logo.jsx`.

The logo always sits on a light surface so its indigo letters stay readable.

## 8. Edit company information and content

| What | File |
|---|---|
| Email, phone, location, social links, introduction | `src/data/company.js` |
| Services (set `status` to `'available'` or `'upcoming'`) | `src/data/services.js` |
| Projects | `src/data/projects.js` |
| Articles | `src/data/insights.js` |
| Process, values, open positions, internships | `src/data/content.js` |
| Home headline | `src/sections/Hero.jsx` |
| About, Careers, Contact text | `src/pages/` |
| Privacy and Terms | `src/pages/Legal.jsx` |
| Colours and fonts | `src/styles/base.css` |

**Add a project:** put the image (ideally WebP, 1600 × 1200) in `src/assets/projects/`, import it in `projects.js`, and add an object to the `projects` list with `sample: false`:

```js
{ slug: 'my-project', title: 'My project', category: 'Branding', image: myImage,
  summary: '...', objective: '...', approach: ['...'], deliverables: ['...'],
  featured: true, sample: false },
```

Once all samples are gone, also update the introductory sentences in `src/pages/Work.jsx`, `src/sections/ProjectGallery.jsx` and `src/pages/Insights.jsx`.

**Add a job:** add `{ title: 'UI Designer', type: 'Full-time', location: 'Remote', summary: '...' }` to `openPositions` in `content.js`.

---

## Project structure

```
public/            files copied as they are (icons, preview image)
src/
  animations/      GSAP setup, smooth scrolling, scroll reveals
  assets/          logo and project artwork
  components/      navigation, footer, cursor, forms, 3D scene
  data/            editable content
  hooks/           reduced motion, pointer type, page titles
  pages/           one file per page
  sections/        larger home page sections
  styles/          design tokens and CSS
```

## Notes on performance and accessibility

- The 3D scene loads separately, only for the home page, and stops rendering when off screen. It is the largest download (about 245 KB compressed). To remove it, delete the `HeroScene` lines in `src/sections/Hero.jsx` and render `<Fallback />`.
- Visitors who prefer reduced motion get no smooth scrolling, intro, page wipes or moving type.
- The custom cursor follower appears only with a mouse; the normal cursor stays visible.
- Page titles and descriptions are set in the browser. Some social networks read only `index.html`, so all links share the same preview. Server rendering or prerendering would be needed for per-page previews.
- No sitemap is included because it needs your final domain.

## Troubleshooting

- `npm` is not recognised: install Node.js, then reopen the terminal.
- Build complains about the Node version: install Node 22 or newer.
- Blank page on GitHub Pages: check `VITE_BASE_PATH` matches `/repository-name/`.
- Changes to `.env` not showing: restart the dev server or redeploy.
