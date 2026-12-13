# Usman Afzal — Engineering Portfolio

A static, fast, accessible portfolio built with **Astro + plain CSS + GSAP**. No React, no paid
services, no backend.

- Dark navy design system with cyan / blue / violet accents
- Animated hero (canvas network + illustrative metrics pipeline), scroll reveals, 3D-tilt cards,
  interactive architecture diagrams, animated engineering-approach stepper
- Case-study page for every project (`/projects/<slug>`), custom 404, sitemap, Open Graph, JSON-LD
- `prefers-reduced-motion` respected everywhere; semantic HTML, skip link, keyboard-friendly menu

## Run locally

Requires Node **22.23.4+** (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Make it yours (do this first)

Everything you need to edit lives in two files. Anything in `[square brackets]` renders on the page
as a highlighted placeholder so it cannot be missed.

| File | What to change |
| --- | --- |
| `src/data/site.js` | Email, LinkedIn, GitHub, skills & their levels, experience entries, education |
| `src/data/projects.js` | Project text, your exact contribution, outcomes, `repo` URLs, status |
| `astro.config.mjs` + `src/data/site.js` + `public/robots.txt` | Your real production URL (`site`) |

Checklist before sharing the link:

1. Replace `email`, `linkedin`, `github` in `src/data/site.js` (the yellow “Placeholder links” notice
   disappears automatically once all three are real).
2. Review the Experience section against your CV. Client names and the 99.9% uptime / incident-time claims were deliberately left out (see notes below); add them back only if you are free to publish them.
3. Check the AIX project text in `projects.js` still matches what you built.
4. Add real screenshots to `public/images/` (sanitise hostnames/IPs first) and swap the screenshot
   placeholder box for an `<img>`.
5. Add each project’s GitHub URL to `repo`; the “link coming soon” button becomes a real link.
6. When a project status changes (e.g. `planned` → `development`), update `status` and the roadmap rows.
7. Add the year and credential ID / verification link for your AWS certification (`experience` in `src/data/site.js`).

## Deploy to GitHub + Vercel (free)

```bash
cd usman-afzal-portfolio
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
# create an empty repo on github.com first, then:
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Then on **vercel.com** (free Hobby plan):

1. *Add New → Project* → import the GitHub repository.
2. Framework preset is detected as **Astro**. Leave the defaults
   (Build command `npm run build`, Output directory `dist`).
3. Click **Deploy**. Every `git push` to `main` redeploys automatically.
4. After you get your `*.vercel.app` URL (or attach a domain), update `site` in `astro.config.mjs`,
   `url` in `src/data/site.js`, and the sitemap line in `public/robots.txt`, then push again so
   canonical and Open Graph links are correct.

## Project structure

```
src/
  components/   Nav, Hero, About, Expertise, Projects, Approach, Experience, Contact, Footer,
                ArchDiagram, ProjectVisual, Icon, ...
  data/         site.js, projects.js   ← your content
  layouts/      Layout.astro           ← SEO, Open Graph, JSON-LD, fonts
  pages/        index.astro, projects/[slug].astro, 404.astro
  scripts/      motion.js              ← GSAP + interactions
  styles/       global.css             ← design tokens & all styling
public/         favicon.svg, og.png, apple-touch-icon.png, robots.txt
```

## Notes

- Fonts (Sora, Inter, JetBrains Mono) are self-hosted through `@fontsource-variable` — no Google Fonts
  requests.
- The hero diagram is explicitly labelled “Illustrative diagram” and shows no metrics or numbers.
- To regenerate the Open Graph image, edit and screenshot a 1200×630 page to `public/og.png`.

## Theme

Dark is the default; the sun/moon button in the nav switches to light and remembers the choice. All colours are CSS variables at the top of `src/styles/global.css` (`--c1`, `--c2`, `--c3` are the ember brand colours), so the palette can be changed in one place.

## Pages & SEO

Pages: `/` (overview), `/about`, `/expertise`, `/projects`, `/experience`, `/contact` and `/projects/<slug>`.
The production URL is defined once in `src/data/site.js` (`site.url`) and feeds the canonical tags, Open
Graph, sitemap, `robots.txt` and `llms.txt`. After deploying, set `site.url` to your real address, push, then
add the site to Google Search Console and Bing Webmaster Tools (paste the verification code into
`googleVerification` / `bingVerification` in `site.js`).

## Certifications & contact form

- Add certificates in `src/data/site.js` → `certifications` (name, issuer, date, Credly `url`).
- The contact form uses Web3Forms (free). Get an access key at web3forms.com with the email that should receive
  messages and paste it into `formAccessKey` in `src/data/site.js`.
