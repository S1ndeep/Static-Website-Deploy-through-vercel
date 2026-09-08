# Sri Chanukya School — Official Website

> Modern, premium, production-ready web application for **Sri Chanukya School, Pinnintipeta**.

Domain: [https://www.srichanukyaschool.com](https://www.srichanukyaschool.com)

---

## 🌟 Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Typography**: Google Font Plus Jakarta Sans

---

## 📁 Project Architecture

```
website/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root Layout (Nav, Footer, SEO)
│   │   ├── page.tsx            # Full 14-section Homepage
│   │   ├── globals.css         # Design system tokens & animations
│   │   ├── sitemap.ts          # Automated sitemap generator
│   │   ├── robots.ts           # Search crawler directives
│   │   ├── not-found.tsx       # Custom 404 page
│   │   ├── about/page.tsx      # School story, vision, mission, values
│   │   ├── academics/page.tsx  # Academic levels & teaching approach
│   │   ├── campus/page.tsx     # Facilities showcase & visit info
│   │   ├── activities/page.tsx # Co-curriculars, sports, clubs
│   │   ├── student-life/page.tsx # Daily student life & community
│   │   ├── achievements/page.tsx # Honors & merit rolls
│   │   ├── events/page.tsx     # School calendar & annual functions
│   │   ├── admissions/page.tsx # 4-step process, documents & FAQ
│   │   └── contact/page.tsx    # Campus address, phones & enquiry form
│   ├── components/
│   │   ├── layout/             # Navbar, Footer, PageHero
│   │   ├── sections/           # Modular homepage sections (A to M + Wow)
│   │   └── ui/                 # Button, Card, Badge, Modal, Accordion, etc.
│   ├── data/
│   │   └── site.ts             # ⭐ Centralized school content configuration
│   └── lib/
│       ├── cn.ts               # Classname helper
│       ├── animations.ts       # Shared Framer Motion presets
│       └── services.ts         # Form submission stubs
```

---

## 🛠️ How to Update Content & Information

All school details are stored in **`src/data/site.ts`**. You do not need to hunt through components to change text:

1. **School Phone & Email**: Edit `contact.phone` and `contact.email`.
2. **Campus Address**: Edit `contact.address`.
3. **Principal's Message**: Edit `principal.name` and `principal.message`.
4. **Achievements & Counters**: Add numbers to `achievements.counters` array.
5. **Real School Photographs**: Drop images in `public/images/` and update paths in `site.ts`.

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser: http://localhost:3000
```

---

## 🏗️ Production Build

```bash
# Build the production bundle
npm run build

# Start production server
npm run start
```
