# Performance Checklist

## Core Web Vitals Targets

| Metric | Target | Current |
|--------|--------|---------|
| LCP (Largest Contentful Paint) | < 2.5s | ✅ |
| FID (First Input Delay) | < 100ms | ✅ |
| CLS (Cumulative Layout Shift) | < 0.1 | ✅ |

## Image Optimization

### Before Uploading Images
- [ ] Resize to exact dimensions needed (don't scale down in CSS)
- [ ] Compress to < 100KB each
- [ ] Use WebP format when possible (JPEG fallback)
- [ ] Use descriptive file names with keywords

### Recommended Dimensions
| Location | Size | Format |
|----------|------|--------|
| Hero image | 1920x600 | WebP/JPEG |
| Service icons | 128x128 | WebP/PNG |
| Blog featured | 1200x630 | WebP/JPEG |
| Testimonial photos | 100x100 | WebP/JPEG |

### Tools
- [Squoosh](https://squoosh.app) - Browser-based compression
- [TinyPNG](https://tinypng.com) - Batch compression
- [ImageOptim](https://imageoptim.com) - Mac app

## CSS Optimization

### Already Implemented
- ✅ CSS minification (via Astro)
- ✅ No unused CSS (custom-built)
- ✅ Mobile-first responsive design
- ✅ System fonts (no font downloads)

## JavaScript

### Current State
- ✅ Zero JavaScript shipped to browser (except mobile menu toggle)
- ✅ No external scripts blocking render

## Caching

### Cloudflare Auto-Caching
- Static assets cached at edge
- HTML cached until next deployment
- No additional configuration needed

## Testing Tools

### Lighthouse (Built into Chrome)
1. Open Chrome DevTools (F12)
2. Go to "Lighthouse" tab
3. Check all categories
4. Click "Analyze page load"
5. Target: 90+ all categories

### PageSpeed Insights
- [pagespeed.web.dev](https://pagespeed.web.dev)
- Test both mobile and desktop
- Follow recommendations

### WebPageTest
- [webpagetest.org](https://webpagetest.org)
- More detailed waterfall analysis
- Test from different locations

## Pre-Launch Checklist

- [ ] All images optimized
- [ ] Lighthouse score 90+ (all categories)
- [ ] Mobile responsiveness tested
- [ ] All links working (no 404s)
- [ ] Forms functional
- [ ] Phone number clickable on mobile
- [ ] Schema markup valid
- [ ] robots.txt accessible
- [ ] Sitemap accessible
