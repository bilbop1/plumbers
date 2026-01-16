# Deployment Guide: Cloudflare Pages

## Prerequisites

- GitHub account
- Cloudflare account (free tier works)
- Node.js 18+ installed locally

## Step 1: Push to GitHub

```bash
cd rank-to-rent-emergency-plumbing-north-shore-la

# Initialize git
git init
git add .
git commit -m "Initial rank-to-rent site"

# Create GitHub repo and push
# (Create repo on GitHub first, then:)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

## Step 2: Connect to Cloudflare Pages

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Navigate to **Workers & Pages** → **Pages**
3. Click **Connect to Git**
4. Select your GitHub account and repository
5. Click **Begin setup**

## Step 3: Configure Build Settings

| Setting | Value |
|---------|-------|
| **Project name** | emergency-plumber-northshore-la |
| **Production branch** | main |
| **Framework preset** | Astro |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Node.js version** | 18 |

### Environment Variables (Optional)
Add any secrets in the dashboard if needed.

## Step 4: Deploy

1. Click **Save and Deploy**
2. Wait 1-2 minutes for build
3. Your site is live at: `https://YOUR-PROJECT.pages.dev`

## Step 5: Custom Domain Setup

1. In Cloudflare Pages, go to your project
2. Click **Custom domains** → **Set up a custom domain**
3. Enter your domain: `emergency-plumber-northshore-la.com`
4. Follow DNS instructions (if domain is on Cloudflare, automatic)
5. Wait for SSL certificate provisioning

## Automatic Deployments

Every push to `main` branch auto-deploys:

```bash
# After making changes:
git add .
git commit -m "Update: [description]"
git push
# Site rebuilds automatically in ~1 minute
```

## Troubleshooting

### Build Fails
- Check Node.js version is 18+
- Run `npm run build` locally first
- Check Cloudflare build logs

### 404 Errors
- Ensure `dist` is the output directory
- Check file paths are correct

### Slow Loading
- Verify images are optimized (<100KB each)
- Check for console errors

## Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] All pages accessible
- [ ] Forms working (if configured)
- [ ] Phone number clickable on mobile
- [ ] Schema markup valid (test with Google Rich Results)
- [ ] Submit sitemap to Google Search Console
