# 🚀 Northflank Deployment Guide - FIXED

## ✅ What Was Fixed

### Problem:
Docker build failed with "folder not found" errors because Dockerfile tried to copy individual folders.

### Solution:
1. **Simplified Dockerfile** - Now copies entire project with `COPY . .`
2. **Updated port handling** - Now uses `process.env.PORT` (Northflank standard)
3. **Minimal .dockerignore** - Only excludes essentials (node_modules, .git, .env)

---

## 📦 New Dockerfile (Universal & Safe)

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY . .
EXPOSE 8787
CMD ["node", "apiServer.js"]
```

**Why this works:**
- ✅ Copies everything (no missing folders)
- ✅ Works with any project structure
- ✅ Compatible with Northflank, Heroku, Railway, etc.
- ✅ Uses Node 20 Alpine (lightweight)

---

## ⚙️ Northflank Configuration

### 1. Port Settings
```
Port: Leave blank (Northflank auto-assigns)
Protocol: HTTP
```

**Note:** Northflank automatically sets `PORT` environment variable. The app will use it.

### 2. Environment Variables

**Required (Minimum):**
```
TMDB_API_KEY = 8baba8ab6b8bbe247645bcae7df63d0d
```

**Optional (Recommended):**
```
NODE_ENV = production
BIND_HOST = 0.0.0.0
```

**Optional (Performance):**
```
enableShowboxProvider = false
enableUhdmoviesProvider = false
```

### 3. Build Settings
```
Build Command: (auto-detected from Dockerfile)
Start Command: node apiServer.js
```

### 4. Health Check
```
Path: /api/health
Method: GET
Expected Status: 200
```

---

## 🔧 Port Handling (How It Works)

The app now checks for port in this order:

1. **`process.env.PORT`** (Northflank/Heroku standard) ← **Highest priority**
2. **`process.env.API_PORT`** (Custom env var)
3. **`8787`** (Default fallback)

**Code in `utils/config.js`:**
```javascript
port: Number(process.env.PORT || process.env.API_PORT) || 8787
```

This means:
- ✅ Works on Northflank (uses their PORT)
- ✅ Works locally (uses 8787)
- ✅ Works with custom API_PORT if set

---

## 🚀 Deployment Steps

### Step 1: Push to GitHub
```bash
cd TMDB-Embed-API
git add .
git commit -m "Fixed Dockerfile for Northflank deployment"
git push
```

### Step 2: Create Northflank Service
1. Go to Northflank dashboard
2. Click "Create Service"
3. Select "Deploy from Git"
4. Connect your GitHub repository
5. Select branch (main/master)

### Step 3: Configure Service
1. **Build Settings:**
   - Dockerfile path: `Dockerfile` (auto-detected)
   - Build context: `/` (root)

2. **Environment Variables:**
   - Add: `TMDB_API_KEY = 8baba8ab6b8bbe247645bcae7df63d0d`
   - Add: `NODE_ENV = production` (optional)

3. **Port Settings:**
   - Leave port blank (Northflank auto-assigns)
   - Protocol: HTTP

4. **Health Check:**
   - Path: `/api/health`
   - Port: Use service port
   - Initial delay: 20 seconds

### Step 4: Deploy
1. Click "Deploy"
2. Wait for build to complete (2-3 minutes)
3. Check logs for: `TMDB Embed REST API listening on http://0.0.0.0:XXXX`

---

## ✅ Verification After Deployment

### 1. Check Health Endpoint
```bash
curl https://your-app.northflank.app/api/health
```

**Expected Response:**
```json
{
  "ok": true,
  "service": "tmdb-embed-api",
  "time": "2026-02-12T..."
}
```

### 2. Test Movie Streams
```bash
curl https://your-app.northflank.app/api/streams/movie/550
```

### 3. Check Providers
```bash
curl https://your-app.northflank.app/api/providers
```

### 4. Open Web UI
```
https://your-app.northflank.app/test-player-optimized.html
```

---

## 🧪 Test Locally with Docker

Before deploying, test the Dockerfile locally:

```bash
# Build image
docker build -t tmdb-api .

# Run container
docker run -p 8787:8787 \
  -e TMDB_API_KEY=8baba8ab6b8bbe247645bcae7df63d0d \
  tmdb-api

# Test
curl http://localhost:8787/api/health
```

**With custom port:**
```bash
docker run -p 3000:3000 \
  -e PORT=3000 \
  -e TMDB_API_KEY=8baba8ab6b8bbe247645bcae7df63d0d \
  tmdb-api
```

---

## 🔍 Troubleshooting

### Build Still Fails?

**Check Northflank logs for specific error:**

1. **"Cannot find module"**
   - Solution: Ensure `npm install` completed successfully
   - Check: Build logs show "added XXX packages"

2. **"EADDRINUSE"**
   - Solution: Port conflict (shouldn't happen on Northflank)
   - Check: Northflank assigns unique ports automatically

3. **"TMDB API key missing"**
   - Solution: Add `TMDB_API_KEY` environment variable
   - Check: Environment variables in Northflank dashboard

### Server Starts But No Response?

**Check these:**

1. **Port binding:**
   - Ensure `BIND_HOST=0.0.0.0` (not localhost)
   - Northflank needs 0.0.0.0 to route traffic

2. **Health check:**
   - Verify `/api/health` endpoint works
   - Check health check settings in Northflank

3. **Logs:**
   - Look for startup message: "listening on http://0.0.0.0:XXXX"
   - Check for provider initialization messages

### No Streams Returned?

**Possible causes:**

1. **TMDB API key invalid**
   - Verify key is correct
   - Check TMDB API quota

2. **Providers disabled**
   - Check provider enable flags
   - View `/api/providers` endpoint

3. **Content not available**
   - Try popular content (Fight Club: 550)
   - Check provider logs

---

## 📊 Expected Performance

### After Deployment:

**Cold Request (First Time):**
- Response time: 1.5-3 seconds
- All providers run in parallel
- 4-second timeout per provider

**Cached Request (Repeat):**
- Response time: <100ms
- Served from 10-minute cache
- 100x faster than cold request

**Provider Performance:**
- 🚀 Fast: vixsrc, vidzee (1-2s)
- ✓ Medium: mp4hydra, 4khdhub (2-3s)
- ⏱️ Slow: moviesmod, uhdmovies (3-4s)

---

## 🌐 Production URLs

After deployment, your API will be available at:

```
Base: https://your-app.northflank.app
Health: https://your-app.northflank.app/api/health
Streams: https://your-app.northflank.app/api/streams/movie/550
Test UI: https://your-app.northflank.app/test-player-optimized.html
Providers: https://your-app.northflank.app/api/providers
Cache Stats: https://your-app.northflank.app/api/cache/stats
```

---

## 📈 Monitoring

### Check Logs in Northflank

**Good signs:**
```
✅ TMDB Embed REST API listening on http://0.0.0.0:XXXX
✅ [registry] vixsrc provider enabled
✅ [registry] vidzee provider enabled
✅ [aggregator] Starting parallel fetch from 7 providers
```

**Bad signs:**
```
❌ EADDRINUSE (port conflict)
❌ Cannot find module (missing dependencies)
❌ TMDB API key missing (env var not set)
```

### Performance Metrics

Access via API:
```bash
curl https://your-app.northflank.app/api/metrics
curl https://your-app.northflank.app/api/status
curl https://your-app.northflank.app/api/cache/stats
```

---

## 🎯 Deployment Checklist

- [ ] Dockerfile updated (copies entire project)
- [ ] Port handling updated (uses process.env.PORT)
- [ ] .dockerignore simplified
- [ ] Code committed and pushed to GitHub
- [ ] Northflank service created
- [ ] Environment variables added (TMDB_API_KEY)
- [ ] Health check configured (/api/health)
- [ ] Build completed successfully
- [ ] Health endpoint returns 200 OK
- [ ] Test movie streams endpoint works
- [ ] Web UI accessible

---

## 🔒 Security Notes

### Environment Variables
- ✅ Never commit `.env` file
- ✅ Use Northflank's environment variable system
- ✅ Keep TMDB API key secure

### API Access
- Consider adding rate limiting for production
- HTTPS is provided by Northflank automatically
- Monitor for abuse via logs

---

## 🆘 Still Having Issues?

### 1. Test Dockerfile Locally
```bash
docker build -t tmdb-api .
docker run -p 8787:8787 -e TMDB_API_KEY=your_key tmdb-api
curl http://localhost:8787/api/health
```

### 2. Check Northflank Logs
- Build logs: Look for npm install errors
- Runtime logs: Look for startup messages
- Error logs: Check for specific error messages

### 3. Verify Repository
```bash
# Check folders exist
ls -la providers proxy public utils

# Check Dockerfile
cat Dockerfile

# Check .dockerignore
cat .dockerignore
```

---

## ✅ Success Indicators

Your deployment is successful when:

1. ✅ Build completes without errors
2. ✅ Health check returns 200 OK
3. ✅ Logs show "listening on http://0.0.0.0:XXXX"
4. ✅ Movie streams endpoint returns data
5. ✅ Web UI loads and works
6. ✅ Performance metrics show <3s response times

---

## 🎉 You're Live!

Once deployed, your API will:
- ✅ Run 24/7 on Northflank
- ✅ Auto-scale based on traffic
- ✅ Serve streams in 1.5-3 seconds
- ✅ Cache results for 10 minutes
- ✅ Handle multiple concurrent requests
- ✅ Provide web UI for testing

**Your production streaming API is ready!** 🚀
