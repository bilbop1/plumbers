# North Shore Emergency Plumbing - Rank-to-Rent Website

A complete, SEO-optimized Astro website for emergency plumbing services in North Shore Louisiana, ready for Cloudflare Pages deployment.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
├── src/
│   ├── layouts/           # Page layouts
│   ├── components/        # Reusable UI components
│   ├── pages/             # All site pages
│   │   ├── blog/          # Blog system
│   │   └── services/      # Service pages
│   ├── content/           # Blog posts (Markdown)
│   └── styles/            # Global CSS
├── public/                # Static assets
├── docs/                  # Documentation
└── package.json
```

## 📄 Pages Included

- **Homepage** - SEO-optimized landing page
- **About** - Company information
- **Services** (5 pages):
  - Emergency Plumbing
  - Leak Repair
  - Water Heater Repair
  - Drain Cleaning
  - Sump Pump Service
- **Blog** - Dynamic blog with first post included
- **404** - Custom error page

## 🎨 Customization

### Change Phone Number
1. Update `.env` with your CallRail number
2. Search and replace `+1-985-555-0123` in all files

### Change Business Name
Update in these locations:
- `src/components/SchemaMarkup.astro`
- `src/layouts/BaseLayout.astro`
- `src/components/Footer.astro`

### Update Service Areas
Edit `src/components/SchemaMarkup.astro` and homepage sections.

### Add Blog Posts
Create new `.md` files in `src/content/blog/`:

```markdown
---
title: "Your Post Title"
description: "Meta description"
pubDate: 2024-01-15
keywords: ["keyword1", "keyword2"]
category: "Category Name"
---

Your content here...
```

## 🚀 Deployment

### Cloudflare Pages

1. Push this repo to GitHub
2. Connect to Cloudflare Pages
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Deploy!

See `docs/DEPLOYMENT.md` for detailed instructions.

## 📊 SEO Features

- ✅ LocalBusiness schema markup
- ✅ Service schema for each service
- ✅ FAQ schema
- ✅ Open Graph tags
- ✅ Twitter Cards
- ✅ Sitemap generation
- ✅ Robots.txt
- ✅ Mobile-first responsive design
- ✅ Core Web Vitals optimized

## 📚 Documentation

- `docs/SEO_STRATEGY.md` - Keyword research and targeting
- `docs/BLOG_CONTENT_CALENDAR.md` - 20 blog post ideas
- `docs/LOCAL_SEO_CHECKLIST.md` - GBP, citations, reviews
- `docs/DEPLOYMENT.md` - Deployment guide
- `docs/USER_GUIDE.md` - Site management guide

## 🛠 Tech Stack

- **Framework**: Astro 5.0
- **Styling**: Vanilla CSS (no Tailwind)
- **Hosting**: Cloudflare Pages
- **CMS**: Markdown files

## 📞 Support

Built for rank-to-rent lead generation. Customize the phone number to route calls through CallRail for tracking.

---

**License**: MIT
