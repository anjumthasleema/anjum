# Anjum Thasleema — SAP OTC Functional Consultant Portfolio

A premium, production-ready portfolio website for **Attar Anjum Thasleema**, built with:

- **Next.js 15** (App Router)
- **React 19** + TypeScript
- **TailwindCSS** with custom design system
- **Framer Motion** animations
- **next-themes** dark/light mode
- **Lucide React** + **React Icons**
- **next/image** optimized images
- Fully **SEO optimized** (metadata, OG, Twitter Cards, JSON-LD, robots.txt, sitemap.xml)

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with full SEO metadata
│   ├── page.tsx            # Main page (assembles all sections)
│   └── globals.css         # Design system (CSS variables, animations)
├── components/
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── AboutSection.tsx
│   ├── ExperienceSection.tsx
│   ├── ProjectsSection.tsx
│   ├── SkillsSection.tsx
│   ├── CertificationsSection.tsx
│   ├── EducationSection.tsx
│   ├── AchievementsSection.tsx
│   ├── ServicesSection.tsx
│   ├── WhyHireMeSection.tsx
│   ├── ResumeSection.tsx
│   ├── ContactSection.tsx
│   └── Footer.tsx
├── data/
│   └── resume.ts           # All portfolio data (resume-sourced only)
├── hooks/
│   └── useCountUp.ts       # Animated counter hook
└── lib/
    └── utils.ts            # cn() class utility
public/
├── anjum3.png              # Professional photo
├── resume.pdf              # Downloadable resume
├── robots.txt
├── sitemap.xml
└── manifest.json
```

---

## ☁️ Deploy on Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or push to GitHub and import in [vercel.com/new](https://vercel.com/new).

**Environment Variables** (optional):
- `NEXT_PUBLIC_SITE_URL` — your production URL
- `NEXT_PUBLIC_LINKEDIN_URL` — LinkedIn profile URL

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary Blue | `#0066CC` |
| Dark Navy | `#0A0E1A` |
| Accent Cyan | `#00D4FF` |
| Font | Inter (Google Fonts) |
| Dark Mode | Default (`next-themes`) |

---

## 📝 Updating Content

All portfolio data is in **`src/data/resume.ts`**. Edit that single file to update any section — no hunting through components.

---

## ✅ Production Checklist

- [x] SEO: Title, Description, OG, Twitter, JSON-LD
- [x] robots.txt + sitemap.xml
- [x] Dark/light mode
- [x] Responsive (mobile → ultra-wide)
- [x] Framer Motion animations
- [x] Animated counters
- [x] Typewriter hero
- [x] PDF resume embed + download
- [x] Contact form UI
- [x] next/image optimization
- [x] TypeScript strict mode
- [x] Vercel-ready

---

Built with ❤️ for Attar Anjum Thasleema.
