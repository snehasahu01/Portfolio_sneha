# Sneha Sahu — Portfolio Website

Modern cinematic personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP ScrollTrigger**, **Lenis**, **Framer Motion**, and **Three.js**.

## Run Locally

```bash
cd site
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

This app uses static export (`output: "export"`), so building generates a clean `out/` folder ready for any static host or VPS:

```bash
cd site
npm run build
```

## Customize Your Details

All profile content, links, skills, projects, certifications, and education are centralized in:

- `src/data/portfolio.ts`

Update before launch:
- `PROFILE.email` — replace `"ADD YOUR EMAIL HERE"` with your real email address.
- `PROFILE.resumeUrl` — replace with your hosted PDF URL or add `public/resume.pdf` and set `"/resume.pdf"`.
- `PROJECTS[0].githubUrl` — add your Healthcare Analytics repository link.
- `CERTIFICATIONS` — replace the placeholder items, or set `[]` to hide the section automatically.

## Git Push

```bash
cd site
git add .
git commit -m "Initial portfolio release"
git remote add origin https://github.com/snehasahu01/<YOUR_REPO>.git
git push -u origin main
```

## VPS Deployment with Caddy & sslip.io

1. Copy the built `out/` directory to `/srv/portfolio/out` on your VPS.
2. Update `Caddyfile` with your VPS IP (e.g. `203-0-113-10.sslip.io`).
3. Run Caddy with automatic HTTPS:

```bash
sudo cp Caddyfile /etc/caddy/Caddyfile
sudo systemctl reload caddy
```
