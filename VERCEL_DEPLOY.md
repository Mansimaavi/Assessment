# Deployment Checklist for Vercel

Follow this checklist to deploy your Expense Tracker to Vercel.

## Pre-Deployment Checklist

- [ ] All code committed to Git
- [ ] `.gitignore` includes `node_modules`, `.env`, `*.db`
- [ ] `package.json` has correct dependencies
- [ ] Database schema is defined
- [ ] Environment variables documented (if any)

## Deployment Steps

### Option 1: Deploy via GitHub (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Expense Tracker"
   git branch -M main
   git remote add origin https://github.com/yourusername/expense-tracker.git
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import Project"
   - Select your GitHub repository
   - Click "Deploy"

3. **Configure Project (if needed)**
   - Framework Preset: Next.js
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

4. **Environment Variables** (if any)
   - Add any environment variables in Vercel dashboard
   - Settings → Environment Variables

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (~2-3 minutes)

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   Answer prompts:
   - Set up and deploy? Yes
   - Which scope? Your username
   - Link to existing project? No
   - Project name? expense-tracker
   - Directory? ./
   - Override settings? No

4. **Deploy to Production**
   ```bash
   vercel --prod
   ```

## Post-Deployment Checklist

- [ ] Visit deployment URL
- [ ] Test creating an expense
- [ ] Test viewing expenses
- [ ] Test filters and sorting
- [ ] Test on mobile device
- [ ] Check browser console for errors
- [ ] Test idempotency (slow network + double submit)
- [ ] Run Lighthouse audit
- [ ] Check Vercel function logs for errors

## Verification Tests

### 1. Smoke Test
```bash
curl https://your-app.vercel.app/api/health
```
Expected: `{"status":"healthy",...}`

### 2. Create Expense
```bash
curl -X POST https://your-app.vercel.app/api/expenses \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: test-deploy-123" \
  -d '{
    "amount": 100,
    "category": "Food & Dining",
    "description": "Deployment test",
    "date": "2026-02-17T12:00:00.000Z"
  }'
```

### 3. Get Expenses
```bash
curl https://your-app.vercel.app/api/expenses
```

## Important Notes

### Database Limitations on Vercel

⚠️ **Important**: SQLite databases on Vercel are stored in `/tmp` and are **ephemeral**. They will be reset when:
- You deploy a new version
- The serverless function is cold-started
- Vercel rotates the function instance

For production use, you should migrate to a persistent database:

#### Recommended Alternatives:

1. **Vercel Postgres** (Recommended)
   - Managed PostgreSQL by Vercel
   - Easy integration
   - Free tier available
   ```bash
   npm install @vercel/postgres
   ```

2. **Supabase**
   - Free PostgreSQL hosting
   - Real-time features
   - Good Next.js integration
   ```bash
   npm install @supabase/supabase-js
   ```

3. **PlanetScale**
   - Serverless MySQL
   - Generous free tier
   - Great performance
   ```bash
   npm install @planetscale/database
   ```

4. **Neon**
   - Serverless Postgres
   - Free tier
   - Branch-based development

### Migration Guide (SQLite → Postgres)

If you want to migrate to Postgres, here's a quick guide:

1. **Install Postgres client**
   ```bash
   npm install pg
   ```

2. **Update schema** (in a new file `lib/db-postgres.ts`)
   ```typescript
   import { Pool } from 'pg';
   
   const pool = new Pool({
     connectionString: process.env.DATABASE_URL,
   });
   
   // Update queries to use $1, $2 instead of ?
   ```

3. **Update environment variables**
   ```
   DATABASE_URL=postgresql://user:pass@host:5432/db
   ```

4. **Update API routes** to use new database module

## Monitoring

### Vercel Dashboard
- **Deployments**: View build logs, status
- **Functions**: Monitor API response times
- **Analytics**: Track page views, performance
- **Logs**: Real-time function logs

### Health Check
Set up monitoring (UptimeRobot, Checkly, etc.) to ping:
```
https://your-app.vercel.app/api/health
```

## Custom Domain (Optional)

1. **Add Domain in Vercel**
   - Project → Settings → Domains
   - Add your domain
   - Follow DNS configuration instructions

2. **Configure DNS**
   - Add CNAME record: `your-domain.com` → `cname.vercel-dns.com`

3. **SSL Certificate**
   - Vercel automatically provisions SSL
   - HTTPS enabled by default

## Rollback (If Needed)

If deployment has issues:

1. **Via Dashboard**
   - Go to Deployments
   - Find previous working deployment
   - Click "..." → "Promote to Production"

2. **Via CLI**
   ```bash
   vercel rollback
   ```

## Troubleshooting

### Build Fails

**Check:**
- [ ] All dependencies in `package.json`
- [ ] TypeScript errors (`npm run build` locally)
- [ ] Environment variables set
- [ ] Node.js version compatibility

**Common Issues:**
- `better-sqlite3` native module errors → migrate to cloud DB
- TypeScript errors → fix locally first
- Missing dependencies → check `package.json`

### Runtime Errors

**Check Vercel Logs:**
- Project → Functions → Logs
- Look for errors
- Check function timeout (default: 10s)

### Database Issues

**SQLite on Vercel:**
- Database resets → expected behavior
- Switch to persistent DB for production

### Performance Issues

**Check:**
- [ ] Function response times in dashboard
- [ ] Database query performance
- [ ] Bundle size (should be < 1MB for API routes)

## Success Criteria

✅ Deployment successful when:
- [ ] App loads at deployment URL
- [ ] Can create expenses
- [ ] Can view expenses
- [ ] Filters work
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Lighthouse score > 90

## Next Steps After Deployment

1. **Share the URL** with stakeholders
2. **Set up monitoring** (UptimeRobot, etc.)
3. **Add analytics** (Vercel Analytics, Google Analytics)
4. **Plan database migration** if using SQLite
5. **Add authentication** if needed
6. **Set up CI/CD** (automatic deployments on push)

## Support

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Support**: support@vercel.com

---

**Happy Deploying! 🚀**
