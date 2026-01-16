# Blog Publishing Workflow

## 5-Minute Blog Post Publishing

### Step 1: Create the File

Create new file in `src/content/blog/`:
- Filename: `your-post-slug.md`
- Use lowercase with hyphens
- Example: `how-to-fix-leaky-faucet.md`

### Step 2: Add Frontmatter

```markdown
---
title: "How to Fix a Leaky Faucet in 5 Easy Steps"
author: "North Shore Plumbing Team"
description: "Learn how to fix a leaky faucet yourself with this step-by-step guide from North Shore Louisiana's trusted plumbers."
pubDate: 2024-01-15
image: "/images/blog/leaky-faucet.jpg"
keywords:
  - leaky faucet repair
  - fix dripping faucet
  - plumbing DIY
category: "DIY Tips"
---
```

### Step 3: Write Content

```markdown
Your intro paragraph here. Hook the reader with the problem and promise a solution.

## First H2 Heading

Content with **bold** and *italic* when needed.

### Subheading (H3)

- Bullet point 1
- Bullet point 2
- Bullet point 3

## Second H2 Heading

More content here.

1. Numbered list item
2. Another item
3. Third item

## When to Call a Professional

Sometimes DIY isn't enough. Call us at [+1-985-555-0123](tel:+1-985-555-0123) if...

---

*Need professional help? Call North Shore Emergency Plumbing at +1-985-555-0123.*
```

### Step 4: Deploy

```bash
git add .
git commit -m "New post: How to Fix a Leaky Faucet"
git push
```

Site rebuilds automatically (~1 minute).

---

## Blog Post SEO Checklist

### Before Publishing
- [ ] Title includes target keyword
- [ ] Title is 50-60 characters
- [ ] Description is ~155 characters with keyword
- [ ] Keywords array populated (3-5)
- [ ] pubDate is today's date
- [ ] Category selected

### Content Requirements
- [ ] Target keyword in first 100 words
- [ ] Target keyword in at least one H2
- [ ] 800-1,200 words total
- [ ] 2-3 internal links (services, homepage, other posts)
- [ ] Call-to-action at the end
- [ ] Phone number included

### Structure
- [ ] H1: Only the title (automatic)
- [ ] H2: 2-4 main sections
- [ ] H3: Subsections as needed
- [ ] Short paragraphs (2-4 sentences)
- [ ] Lists where appropriate

---

## Content Categories

| Category | Topics |
|----------|--------|
| Emergency Tips | How to handle emergencies, what to do |
| DIY Tips | Safe DIY fixes, when to call pro |
| Seasonal | Hurricane prep, winter tips |
| Local Guides | North Shore specific content |
| Maintenance | Preventive care, inspections |
| Service Explainers | What to expect from services |

---

## Internal Linking Guide

### Link to Services
```markdown
[emergency plumbing services](/services/emergency-plumbing)
[leak repair service](/services/leak-repair)
[water heater repair](/services/water-heater-repair)
```

### Link to Other Posts
```markdown
[how to handle plumbing emergencies](/blog/handle-plumbing-emergency-north-shore-louisiana)
```

### Link to Homepage
```markdown
[Contact us today](/) or call [+1-985-555-0123](tel:+1-985-555-0123)
```

---

## Image Guidelines

### Adding Images
1. Add image to `public/images/blog/`
2. Reference in frontmatter: `image: "/images/blog/filename.jpg"`
3. Use in content: `![Alt text](/images/blog/filename.jpg)`

### Image Requirements
- Max size: 100KB
- Format: WebP preferred, JPEG acceptable
- Dimensions: 1200x630 for featured images
- Alt text: Descriptive with keyword if natural
