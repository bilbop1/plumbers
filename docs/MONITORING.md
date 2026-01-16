# Monitoring Guide: Track Your Site's Performance

## Google Search Console

### Setup
1. Verify site ownership at [search.google.com/search-console](https://search.google.com/search-console)
2. Submit sitemap: `/sitemap-index.xml`

### Key Metrics
- **Impressions**: How often your site appears in search
- **Clicks**: Actual visits from search
- **Average Position**: Where you rank on average
- **CTR**: Click-through rate from search results

### Weekly Check
- Review top queries driving traffic
- Check for indexing issues
- Monitor Core Web Vitals

## Google Analytics 4

### Setup
1. Create GA4 property at [analytics.google.com](https://analytics.google.com)
2. Add tracking code to site (in `BaseLayout.astro` `<head>`)

### Key Metrics
- Users and sessions
- Top pages
- Traffic sources
- Geographic location
- Device types

## CallRail Setup

### Purpose
Track which calls come from this website vs other sources.

### Setup Steps
1. Create CallRail account
2. Create campaign for this site
3. Generate tracking phone number
4. Replace `+1-985-555-0123` with tracking number
5. Set forwarding to actual business phone

### Key Metrics
- Total calls
- Call duration
- Caller location
- First-time vs repeat callers
- Conversion rate

## Rank Tracking

### Free Options
- Google Search Console (limited)
- Manual searches (use incognito mode)

### Paid Tools (Recommended)
- **SE Ranking**: $30/month, excellent for local
- **BrightLocal**: Local SEO focused
- **SERPWatcher**: Simple rank tracking

### Keywords to Track
1. Emergency plumber North Shore Louisiana
2. Plumber Covington LA
3. 24 hour plumber Mandeville
4. Emergency plumbing Hammond
5. [Add your secondary keywords]

## Weekly Reporting Checklist

| Metric | Source | Target |
|--------|--------|--------|
| Organic Sessions | GA4 | Increasing |
| Phone Calls | CallRail | 5-10/month |
| Keyword Rankings | Rank Tracker | Top 10 |
| New Reviews | Google | 2-4/month |
| Blog Posts Published | Site | 2-3/week |

## Monthly Review

1. **Traffic Analysis**
   - Compare to previous month
   - Identify top-performing pages
   - Find underperforming content

2. **Ranking Progress**
   - Track primary keyword positions
   - Document improvements
   - Adjust strategy if needed

3. **Lead Quality**
   - Review call recordings
   - Track which keywords generate calls
   - Calculate cost per lead

4. **Content Performance**
   - Which blog posts get traffic?
   - Update underperforming content
   - Plan next month's content

## Alerts to Set Up

### Google Search Console
- Indexing issues
- Security issues
- Mobile usability problems

### Uptime Monitoring (Optional)
- UptimeRobot (free)
- Alerts if site goes down
