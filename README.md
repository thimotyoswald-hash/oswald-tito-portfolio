# Portfolio Website — Oswald Tito

Professional multi-page portfolio built with **React 19 + Vite + Tailwind CSS v4**.

---

## 🗂️ Project Structure

```
src/
├── main.jsx                        # App entry point, wraps with BrowserRouter
├── App.jsx                         # Route definitions & layout wrapper
├── index.css                       # Tailwind CSS v4 imports & theme tokens
│
├── context/
│   └── ThemeContext.jsx             # Dark/light mode state (persisted to localStorage)
│
├── components/
│   ├── Navbar.jsx                   # Fixed top nav: logo, links, theme toggle, mobile menu
│   ├── Footer.jsx                   # Footer: brand, quick links, social icons
│   └── ScrollToTop.jsx             # Scrolls to top on every route change
│
├── pages/
│   ├── Home.jsx                     # Landing page: hero, metrics, featured projects, testimonials, recent blog
│   ├── About.jsx                    # Story, skills bars, experience timeline, education, download CV
│   ├── Portfolio.jsx                # Filterable project grid (All / Web Design / Data Analysis / Marketing)
│   ├── ProjectDetail.jsx            # Case study page: problem → solution → impact metrics
│   ├── Blog.jsx                     # Blog listing with category filters + newsletter subscribe form
│   └── Contact.jsx                  # Contact form, availability status, location, social links
│
├── data/
│   ├── projectsData.js              # 6 project case studies (title, category, tags, problem, solution, impact)
│   ├── blogData.js                  # 4 blog posts (title, category, date, content)
│   ├── testimonialsData.js          # 3 testimonials (name, role, quote, avatar)
│   └── aboutData.js                 # Skills array, work experience timeline, education
│
└── assets/                          # Static assets (images, SVGs)
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server (default port 5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🎨 Tech Stack

| Tool | Purpose |
|------|---------|
| **React 19** | UI framework |
| **Vite 8** | Dev server & bundler |
| **Tailwind CSS v4** | Utility-first styling |
| **React Router v7** | Client-side routing |
| **Lucide React** | Icons (generic) |
| **Custom SVG** | Social brand icons (GitHub, LinkedIn, X, Dribbble) |

---

## 📄 Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, metrics, featured projects, testimonials, recent blog, CTA |
| `/about` | About | Professional story, skills, experience timeline, education |
| `/portfolio` | Portfolio | Filterable grid of all projects |
| `/portfolio/:id` | Project Detail | Full case study: problem → solution → impact |
| `/blog` | Blog | Article listing with category filters + newsletter subscribe |
| `/contact` | Contact | Contact form, availability status, social links |

---

## 🌗 Dark/Light Mode

- Toggle in the navbar (sun/moon icon)
- Persists to `localStorage`
- Respects system preference on first visit
- Uses `dark` class on `<html>` element

---

## ✏️ How to Customize

### Change personal info
Edit `src/data/aboutData.js` — skills, experience, and education.

### Add/edit projects
Edit `src/data/projectsData.js` — each project has: id, title, category, thumbnail, tags, problem, solution, impact array.

### Add/edit blog posts
Edit `src/data/blogData.js` — each post has: id, title, excerpt, category, date, readTime, image, content (HTML string).

### Change testimonials
Edit `src/data/testimonialsData.js` — name, role, text, avatar URL.

### Update social links
Edit `src/components/Footer.jsx` and `src/pages/Contact.jsx` — look for `socialLinks` arrays.

### Change color theme
Edit `src/index.css` — modify the `@theme` block (primary, accent, surface colors).

---

## 📦 Build Output

```
dist/index.html            ~0.77 KB  (gzip: 0.42 KB)
dist/assets/index.css      ~32 KB    (gzip: 6.2 KB)
dist/assets/index.js       ~293 KB   (gzip: 89.5 KB)
```
