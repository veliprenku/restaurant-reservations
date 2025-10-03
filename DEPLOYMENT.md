# Deployment Guide

## 🚀 Deploying Your Restaurant Reservation System

This guide covers deploying to Vercel (recommended) and other platforms.

---

## Option 1: Vercel (Recommended) ⭐

### Why Vercel?
- Built by the creators of Next.js
- Zero configuration for Next.js apps
- Automatic HTTPS
- Global CDN
- Free tier available
- Instant deployments

### Steps:

#### 1. Prepare Your Repository
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Restaurant reservation system"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/restaurant-reservations.git
git push -u origin main
```

#### 2. Deploy to Vercel

**Option A: Using Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "Add New Project"
4. Import your repository
5. Vercel auto-detects Next.js settings
6. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
7. Click "Deploy"
8. Done! 🎉

**Option B: Using Vercel CLI**
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts
# Add environment variables when asked

# Deploy to production
vercel --prod
```

#### 3. Configure Domain (Optional)
1. In Vercel dashboard, go to your project
2. Settings → Domains
3. Add your custom domain
4. Follow DNS configuration instructions

---

## Option 2: Netlify

### Steps:
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize
netlify init

# Deploy
netlify deploy --prod
```

Add environment variables in Netlify dashboard:
- Site settings → Build & deploy → Environment

---

## Option 3: Self-Hosted (VPS)

### Requirements:
- Node.js 18+ installed
- PM2 or similar process manager
- Nginx (recommended)

### Steps:

#### 1. Build the application
```bash
npm run build
```

#### 2. Set up environment variables
Create `.env.production.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
```

#### 3. Install PM2
```bash
npm install -g pm2
```

#### 4. Start the app
```bash
pm2 start npm --name "restaurant-app" -- start
pm2 save
pm2 startup
```

#### 5. Configure Nginx (optional)
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Option 4: Docker

### Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### docker-compose.yml
```yaml
version: '3.8'
services:
  restaurant-app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL}
      - NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}
    restart: unless-stopped
```

### Deploy
```bash
docker-compose up -d
```

---

## 🔒 Security Checklist Before Going Live

- [ ] Environment variables set correctly
- [ ] `.env.local` NOT committed to git
- [ ] Supabase Row Level Security enabled
- [ ] Supabase policies configured
- [ ] Database backups enabled
- [ ] HTTPS configured (automatic on Vercel)
- [ ] Custom domain configured (optional)
- [ ] Error tracking set up (Sentry, etc.)
- [ ] Analytics added (Google Analytics, etc.)

---

## 🗄️ Supabase Production Setup

### 1. Enable Row Level Security

```sql
-- Enable RLS on all tables
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE tables ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
```

### 2. Create Policies

**For public read access:**
```sql
CREATE POLICY "Allow public read access" ON rooms
  FOR SELECT USING (true);

CREATE POLICY "Allow public read access" ON tables
  FOR SELECT USING (true);

CREATE POLICY "Allow public read access" ON reservations
  FOR SELECT USING (true);
```

**For authenticated users (after adding auth):**
```sql
-- Only authenticated users can insert/update/delete
CREATE POLICY "Authenticated users can insert" ON reservations
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update" ON reservations
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete" ON reservations
  FOR DELETE USING (auth.role() = 'authenticated');
```

### 3. Enable Realtime (Optional)

```sql
ALTER PUBLICATION supabase_realtime ADD TABLE reservations;
```

---

## 📊 Post-Deployment Monitoring

### Vercel Analytics
- Automatically available in Vercel dashboard
- Shows page views, performance, etc.

### Custom Monitoring
Add to your `app/layout.js`:

```javascript
// Google Analytics
<Script
  src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'YOUR_GA_ID');
  `}
</Script>
```

---

## 🔄 Continuous Deployment

### Vercel (Automatic)
- Push to `main` branch → Auto-deploys to production
- Push to other branches → Deploy previews

### GitHub Actions
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

---

## 🧪 Testing Before Deployment

### Local Production Build
```bash
# Build
npm run build

# Test production build locally
npm start

# Check at http://localhost:3000
```

### Checklist:
- [ ] All pages load correctly
- [ ] Calendar displays properly
- [ ] Can add reservation
- [ ] Can edit reservation
- [ ] Can delete reservation
- [ ] Export works
- [ ] Search works
- [ ] Mobile responsive
- [ ] No console errors

---

## 🆘 Troubleshooting Deployment

### Build Fails
- Check Node.js version (need 18+)
- Verify all dependencies in `package.json`
- Check for TypeScript errors (if using TS)
- Look at build logs for specific errors

### Environment Variables Not Working
- Make sure they start with `NEXT_PUBLIC_`
- Redeploy after adding env vars
- Check spelling and format

### Database Connection Issues
- Verify Supabase URL and key
- Check if Supabase project is active
- Test connection locally first

### Slow Performance
- Enable Vercel caching
- Optimize images
- Use Vercel Analytics to find bottlenecks
- Consider adding Redis for caching

---

## 📱 Mobile App Considerations

### Progressive Web App (PWA)
Add to `next.config.mjs`:

```javascript
const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
});

module.exports = withPWA({
  // existing config
});
```

Install package:
```bash
npm install next-pwa
```

---

## 🎯 Performance Optimization

### Image Optimization
- Use Next.js `<Image>` component
- Serve from Supabase Storage or CDN

### Code Splitting
- Already handled by Next.js automatically

### Caching Strategy
```javascript
// In lib/supabase.js, add caching
const cache = new Map();

export async function getTables() {
  if (cache.has('tables')) {
    return cache.get('tables');
  }
  const { data } = await supabase.from('tables').select('*');
  cache.set('tables', data);
  return data;
}
```

---

## 📈 Scaling Considerations

### Database
- Add connection pooling in Supabase
- Use database indexes (already in schema)
- Consider read replicas for high traffic

### Application
- Vercel scales automatically
- Use edge functions for critical paths
- Implement caching strategy

### Monitoring
- Set up Sentry for error tracking
- Use Vercel Analytics
- Monitor Supabase dashboard

---

## ✅ Launch Checklist

Pre-launch:
- [ ] All features tested
- [ ] Mobile responsive verified
- [ ] Database schema created
- [ ] Sample data removed (or kept)
- [ ] Environment variables set
- [ ] Custom domain configured
- [ ] SSL/HTTPS working
- [ ] Analytics set up
- [ ] Error tracking enabled

Post-launch:
- [ ] Monitor for errors
- [ ] Check performance metrics
- [ ] Test booking flow end-to-end
- [ ] Get user feedback
- [ ] Plan updates/improvements

---

## 🎉 You're Ready to Deploy!

Choose your platform and follow the steps above. Vercel is the easiest option for Next.js applications.

**Need help?** Check the [Next.js deployment docs](https://nextjs.org/docs/deployment) or [Vercel docs](https://vercel.com/docs).

Good luck with your restaurant reservation system! 🍽️
