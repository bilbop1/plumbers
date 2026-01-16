# User Guide: Managing Your Rank-to-Rent Site

## Quick Tasks

### Publish a New Blog Post (5 minutes)

1. Create new file: `src/content/blog/your-post-slug.md`
2. Add frontmatter:
   ```markdown
   ---
   title: "Your Post Title"
   description: "155-char description with keywords"
   pubDate: 2024-01-15
   keywords: ["keyword1", "keyword2"]
   category: "Plumbing Tips"
   ---
   ```
3. Write your content below the `---`
4. Save, commit, push:
   ```bash
   git add .
   git commit -m "New post: Your Post Title"
   git push
   ```
5. Site auto-rebuilds in ~1 minute

### Update Phone Number (2 minutes)

**Search and replace** `+1-985-555-0123` with your new number in:
- `src/layouts/BaseLayout.astro`
- `src/components/Header.astro`
- `src/components/Hero.astro`
- `src/components/Footer.astro`
- `src/components/CTA.astro`
- `src/components/SchemaMarkup.astro`
- All service pages in `src/pages/services/`
- All blog posts in `src/content/blog/`

**Pro tip**: Use your IDE's "Find and Replace in Files" feature.

### Update Business Hours

Edit `src/components/SchemaMarkup.astro`:
```javascript
"openingHoursSpecification": [
  {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", ...],
    "opens": "07:00",  // Change this
    "closes": "18:00"  // Change this
  }
]
```

Also update `src/components/Footer.astro` display hours.

### Add/Edit Testimonials

Edit `src/components/Testimonials.astro`:
```javascript
const testimonials: Testimonial[] = [
  {
    name: "Customer Name",
    location: "Covington, LA",
    rating: 5,
    text: "Your testimonial quote here...",
    service: "Emergency Plumbing"
  },
  // Add more...
];
```

### Add New Service Page

1. Copy an existing service page from `src/pages/services/`
2. Rename to `your-service-slug.astro`
3. Update all content, keywords, and schema
4. Add link to navigation in `src/components/Header.astro`
5. Add link to Services grid in `src/components/Services.astro`

### Add Images

1. Add images to `public/images/`
2. Reference in content as `/images/your-image.jpg`
3. Optimize before upload (max 100KB, WebP preferred)

## Common Customizations

### Change Colors

Edit `src/styles/global.css`:
```css
:root {
  --color-primary: #1a5fb4;     /* Main blue */
  --color-accent: #e66100;      /* Orange CTA */
  /* etc... */
}
```

### Change Service Areas

Update in:
- `src/pages/index.astro` (Service Areas section)
- `src/components/Footer.astro`
- `src/components/SchemaMarkup.astro` (areaServed)
- `src/components/FAQSection.astro`

### Change Business Name

Update in:
- `src/layouts/BaseLayout.astro`
- `src/components/SchemaMarkup.astro`
- `src/components/Header.astro`
- `src/components/Footer.astro`

## File Locations Reference

| Content | File Location |
|---------|--------------|
| Phone number | Multiple files (search `+1-985`) |
| Business hours | `SchemaMarkup.astro`, `Footer.astro` |
| Testimonials | `Testimonials.astro` |
| Services list | `Services.astro` |
| FAQ questions | `FAQSection.astro` |
| Schema markup | `SchemaMarkup.astro` |
| Global styles | `src/styles/global.css` |
| Blog posts | `src/content/blog/*.md` |

## Deployment Workflow

```bash
# After any changes:
git add .
git commit -m "Describe your changes"
git push

# Cloudflare rebuilds automatically (~1 min)
```
