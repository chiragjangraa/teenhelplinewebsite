# TeenEase — Teens Helpline Website

A modern platform that helps teenagers (13–19) with **career guidance, stress management, anxiety support, peer pressure guidance, study resources, and mentorship**.

Built with React + Vite + Tailwind CSS, featuring a premium startup-style UI with glassmorphism, dark/light mode, smooth animations, and a fully mobile-responsive design.

---

## Features

- Responsive Navbar with mobile menu
- Hero section with animated gradient blobs
- Career cards across 6 categories
- Mental wellness toolkit (4-7-8 breathing, journaling, mood check-ins)
- Success stories / testimonials
- FAQ accordion with search
- Contact form with validation
- Newsletter signup in footer
- Dark / Light mode (persisted + respects system preference)
- Smooth scroll-reveal animations (IntersectionObserver)
- Custom 404 page
- Fully responsive across mobile, tablet, and desktop

## Pages

1. Home
2. About Us
3. Career Guidance
4. Stress & Anxiety Support
5. Peer Pressure Guidance
6. Resources & Articles (with search & filtering)
7. FAQ
8. Contact Us
9. 404 Page

## Tech Stack

- **React 18** — UI library
- **Vite 5** — build tool & dev server
- **Tailwind CSS 3** — styling
- **React Router DOM v6** — routing
- **Lucide React** — icons
- Google Fonts — *Plus Jakarta Sans* + *Sora*

## Folder Structure

```
teenease-website/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/      # Navbar, Footer, ThemeToggle, FAQItem, etc.
│   ├── pages/           # Home, About, Career, Stress, Peer, Resources, FAQ, Contact, 404
│   ├── layouts/         # MainLayout (Navbar + Outlet + Footer)
│   ├── routes/          # AppRoutes.jsx
│   ├── data/            # content.jsx, extras.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

The dev server runs at `http://localhost:5173`.

## Deployment

### Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and import the repo.
3. Vercel auto-detects Vite. Defaults work as-is:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

A `vercel.json` is included with SPA rewrite rules so client-side routes work on refresh.

### Netlify / others

Set the build command to `npm run build` and publish directory to `dist`. Add a SPA redirect rule (`/* /index.html 200`) for client-side routing.

## Customization

- **Colors & theme** — edit the `brand`, `accent`, and `mint` color ramps in `tailwind.config.js`.
- **Content (careers, mentors, testimonials, FAQs, articles)** — edit `src/data/content.jsx` and `src/data/extras.jsx`.
- **Nav links** — edit `navLinks` in `src/data/content.jsx`.

## Accessibility & Safety Note

TeenEase is a guidance platform, **not** an emergency service. If a teen is in immediate danger, they should contact local emergency services. This disclaimer is repeated on relevant pages.

## License

MIT — free to use, modify, and share.
