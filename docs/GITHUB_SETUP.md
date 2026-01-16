# GitHub Setup Guide

## Initial Repository Setup

### 1. Create Repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `emergency-plumber-northshore-la`
3. Set to **Private** (recommended for client sites)
4. Don't initialize with README (we have one)
5. Click **Create repository**

### 2. Push Existing Code

```bash
cd rank-to-rent-emergency-plumbing-north-shore-la

# Initialize git if not already
git init

# Add all files
git add .

# Initial commit
git commit -m "Initial rank-to-rent site: Emergency Plumbing North Shore LA"

# Add remote origin
git remote add origin https://github.com/YOUR_USERNAME/emergency-plumber-northshore-la.git

# Push to main branch
git branch -M main
git push -u origin main
```

## Branch Strategy

### Simple Workflow (Recommended)
- **main**: Production branch, auto-deploys to Cloudflare
- Direct commits to main for simple changes
- All pushes to main trigger deployment

### With Review (Optional)
```
main (production)
  └── feature/new-blog-post
  └── feature/update-testimonials
```

Create feature branch:
```bash
git checkout -b feature/new-blog-post
# make changes
git add .
git commit -m "Add new blog post about drain cleaning"
git push origin feature/new-blog-post
# Create PR on GitHub, merge to main
```

## Daily Workflow

### Publishing New Content
```bash
# Pull latest changes
git pull

# Add new blog post or make changes
# ...

# Stage and commit
git add .
git commit -m "New post: [Title]"

# Push to trigger deployment
git push
```

### Common Commit Messages
```
New post: How to Handle a Plumbing Emergency
Update: Phone number changed to CallRail
Fix: Typo on emergency plumbing page
Add: New testimonial from Hammond customer
Update: Service hours for holidays
```

## Collaboration

### Adding a Collaborator
1. Go to repository Settings → Collaborators
2. Click **Add people**
3. Enter their GitHub username
4. They accept invitation

### For Virtual Assistants
Give them access to:
1. GitHub repository (for blog posts)
2. Cloudflare Pages (to view deployments)

They can:
- Create blog posts
- Fix typos
- Update testimonials

They should NOT:
- Change schema markup without review
- Modify core components
- Update phone numbers

## .gitignore Already Configured

The following are excluded from git:
```
node_modules/
dist/
.astro/
.env
.env.local
```

## Backup Strategy

GitHub serves as your backup. Additionally:
- Cloudflare Pages keeps last 20 deployments
- You can rollback to any previous deployment in Cloudflare dashboard
