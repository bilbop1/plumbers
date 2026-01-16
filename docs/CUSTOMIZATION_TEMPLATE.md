# Customization Template

## Quick Reference: What to Change Where

### Phone Number
**Current**: `+1-985-555-0123`
**Replace in**:
```
src/layouts/BaseLayout.astro
src/layouts/BlogLayout.astro
src/components/Header.astro
src/components/Hero.astro
src/components/Footer.astro
src/components/CTA.astro
src/components/SchemaMarkup.astro
src/pages/index.astro
src/pages/about.astro
src/pages/404.astro
src/pages/services/*.astro (all 5 files)
src/pages/blog/index.astro
src/content/blog/*.md (all blog posts)
```

### Business Name
**Current**: `North Shore Emergency Plumbing`
**Replace in**:
```
src/layouts/BaseLayout.astro (line ~20)
src/components/Header.astro
src/components/Footer.astro
src/components/SchemaMarkup.astro
```

### Service Areas
**Current**: Covington, Mandeville, Madisonville, Hammond, Ponchatoula, Slidell
**Replace in**:
```
src/components/SchemaMarkup.astro (serviceArea array)
src/components/FAQSection.astro (FAQ answers)
src/components/Footer.astro (area links)
src/pages/index.astro (Service Areas section)
```

### Colors
**Location**: `src/styles/global.css`
```css
:root {
  /* Primary - Professional Blue */
  --color-primary: #1a5fb4;
  --color-primary-dark: #0d3b75;
  --color-primary-light: #3584e4;
  
  /* Accent - Emergency Orange */
  --color-accent: #e66100;
  --color-accent-dark: #c45000;
  --color-accent-light: #ff7800;
}
```

### Testimonials
**Location**: `src/components/Testimonials.astro`
```javascript
const testimonials: Testimonial[] = [
  {
    name: "Customer Name",
    location: "City, LA",
    rating: 5,
    text: "Testimonial text...",
    service: "Service Type"
  },
  // ... more testimonials
];
```

### Services List
**Location**: `src/components/Services.astro`
```javascript
const services: Service[] = [
  {
    title: "Service Name",
    slug: "service-slug",
    description: "Description...",
    icon: "🔧"
  },
  // ... more services
];
```

### FAQs
**Location**: `src/components/FAQSection.astro`
```javascript
const faqs: FAQ[] = [
  {
    question: "Question text?",
    answer: "Answer text..."
  },
  // ... more FAQs
];
```

### Business Hours
**Location 1**: `src/components/SchemaMarkup.astro` (for Google)
```javascript
"openingHoursSpecification": [
  {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "07:00",
    "closes": "18:00"
  },
  // ...
]
```

**Location 2**: `src/components/Footer.astro` (for display)
```html
<p><strong>Regular Hours:</strong></p>
<p>Mon - Fri: 7:00 AM - 6:00 PM</p>
<p>Sat: 8:00 AM - 4:00 PM</p>
```

### Domain/Site URL
**Location**: `astro.config.mjs`
```javascript
site: 'https://your-actual-domain.com',
```

## Search and Replace Commands

### VS Code
- `Ctrl+Shift+H` (Windows) or `Cmd+Shift+H` (Mac)
- Enter old value, new value
- Click "Replace All"

### Command Line
```bash
# Find all occurrences
grep -r "+1-985-555-0123" src/

# Find and replace (careful!)
find src/ -type f -name "*.astro" -exec sed -i 's/old-phone/new-phone/g' {} +
```
