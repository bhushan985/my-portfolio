# Bhushan Patil — Premium Modern Developer Portfolio

A visually stunning, premium, modern, and fully responsive personal developer portfolio website for **Bhushan Patil**, Full Stack MERN Developer, Python Developer, and MCA student.

Designed following modern web standards, featuring an aesthetic dark theme, purple and cyan gradient highlights, subtle glassmorphism, smooth animations, interactive project showcases, and accessible dialogs.

---

## 🚀 Live Demo & Preview
- **Local Dev Server:** `npm run dev`
- **Production Build:** `npm run build`
- **Preview Production Build:** `npm run preview`

---

## 🛠️ Technology Stack

- **Framework:** React 19 + TypeScript
- **Bundler & Tooling:** Vite
- **Styling:** Tailwind CSS (Custom dark theme with glassmorphism, radial glow utilities, custom scrollbars)
- **Icons:** Lucide React & Custom Monogram SVGs
- **Interactions:** Canvas Confetti for form submissions, Typewriter role animation
- **Accessibility:** Native `<dialog>` top-layer overlays with `overscroll-behavior: contain` and light dismiss

---

## 🎨 Design System & Visual Identity

- **Primary Background:** `#080B14`
- **Secondary Background:** `#101625`
- **Card Background:** `#151B2B`
- **Primary Accent:** `#8B5CF6` (Purple)
- **Secondary Accent:** `#38BDF8` (Sky Blue)
- **Main Text:** `#FFFFFF`
- **Secondary Text:** `#A1A1AA`
- **Gradients:** Radial glows, border highlights, and subtle glassmorphic blurs

---

## 📂 Project Architecture

```
portfolio/
├── public/
│   └── favicon.svg           # Custom branded BP monogram icon
├── src/
│   ├── components/
│   │   ├── About.tsx         # Academic bio & 3 info cards
│   │   ├── BackToTop.tsx     # Floating back to top trigger
│   │   ├── Contact.tsx       # Functional contact form + validation + confetti
│   │   ├── Education.tsx     # MCA & B.Sc. academic timeline
│   │   ├── Experience.tsx    # Professional experience timeline (Leaderskey)
│   │   ├── Footer.tsx        # Quick links, social handles & copyright
│   │   ├── Hero.tsx          # Typewriter roles, profile card, floating badges
│   │   ├── Icons.tsx         # SVG icons (GitHub, LinkedIn)
│   │   ├── Navbar.tsx        # Sticky responsive navigation with scroll spy
│   │   ├── NoticeModal.tsx   # Accessible candidate note modal
│   │   ├── ProjectModal.tsx  # Native modal for in-depth project inspection
│   │   ├── Projects.tsx      # Flagship NutriRegion, Python OCR, Shubhmangal
│   │   ├── ResumeModal.tsx   # In-app CV viewer with Print/PDF and .md download
│   │   └── Services.tsx      # 5 core competency service cards
│   ├── data/
│   │   └── portfolioData.ts  # Centralized portfolio data
│   ├── types/
│   │   └── index.ts          # Strongly typed interfaces
│   ├── App.tsx               # Root component assembly
│   ├── index.css             # Tailwind layers, scrollbars & dialog styles
│   └── main.tsx              # Application entry point
├── index.html                # SEO meta tags, Google Fonts (Inter, JetBrains Mono)
├── tailwind.config.js        # Custom palette & animations
└── package.json
```

---

## 💻 Sections Included

1. **Sticky Navigation Bar:** Logo, smooth-scroll links, active section spy, and "Download Resume" CTA.
2. **Hero Section:** "HELLO, I'M Bhushan Patil", typewriter cycling through 4 roles, 3 primary buttons, social links, and an avatar card with 5 orbital floating tech badges (React, Node.js, Python, MongoDB, JavaScript).
3. **About Me:** Comprehensive bio, 3 info cards (MCA Student, Full Stack & Python, Real-World Applications), and core competencies.
4. **Technical Skills:** Categorized skill cards (Frontend, Backend, Database, Tools & Technologies) with icons and no fake percentages.
5. **Professional Experience:** Leaderskey Private Limited (1 Month MERN Stack Developer, Python OCR extraction).
6. **Featured Projects:**
   - **NutriRegion (Flagship):** AI-powered regional Indian diet and fitness assistant with Snap Check food vision mockup, macro tracking, and workout streak.
   - **Python OCR Application:** PDF document parser, automated text extraction, and bounding box preview.
   - **Shubhmangal:** Full stack MERN matrimonial platform with Socket.io real-time chat and admin verification preview.
7. **Education:** Master of Computer Applications (MCA) at D.Y. Patil University (2025–2027) & B.Sc. in Computer Science (Graduated 2025).
8. **Services:** 5 high-impact services (Full Stack, Frontend, Backend, Database Management, Python & OCR).
9. **Contact:** Direct email, phone, location, and a fully functional interactive form with client-side validation, error handling, confetti celebration, and mailto fallback.
10. **Interactive Resume Modal:** Formatted curriculum vitae with "Print / PDF" and markdown export.

---

## 🚢 Deployment to Vercel

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: Initial modern portfolio release for Bhushan Patil"
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
2. Import the project on [Vercel](https://vercel.com):
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Click **Deploy**!

---

© 2026 Bhushan Patil. All Rights Reserved.
