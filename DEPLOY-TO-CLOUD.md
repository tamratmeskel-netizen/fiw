# 🚀 Deploy to Cloud (Northflake/Production)

## ✅ Pre-Deployment Checklist

Before pushing to Northflake Cloud, ensure:

- [x] All folders exist: `providers`, `proxy`, `public`, `utils`
- [x] Dockerfile is updated with all folders
- [x] `.dockerignore` is configured correctly
- [x] Environment variables are ready

---

## 📦 Required Files for Deployment

### Essential Folders (MUST be included):
```
TMDB-Embed-API/
├── providers/          ✅ Stream providers
├── proxy/              ✅ Proxy server
├── public/             ✅ Web UI
├── utils/              ✅ Utilities
├── apiServer.js        ✅ Main server
├── package.json        ✅ Dependencies
├── package-lock.json   ✅ Lock file
├── Dockerfile          ✅ Build instructions
└── .dockerignore       ✅ Exclude rules
```

### Files to EXCLUDE (via .dockerignore):
- `node_modules/` (installed in Docker)
- `.env` (use cloud env vars)
- `*.bat` (Windows scripts)
- `test-*.js`, `test-*.html` (test files)
- `screenshots/` (not needed)
- `.git/` (version control)

---

## ⚙️ Northflake Cloud Configuration

### 1. Port Configuration
```
Port: 8787
Protocol: HTTP
```

### 2. Environment Variables

**Click "Add variable" for each:**

#### Required Variables:
```
TMDB_API_KEY = 8baba8ab6b8bbe247645bcae7df63d0d
API_PORT = 8787
BIND_HOST = 0.0.0.0
NODE_ENV = production
```

#### Optional (Performance):
```
enableShowboxProvider = false
enableUhdmoviesProvider = false
```

### 3. Health Check Endpoint
```
Path: /api/health
Method: GET
Expected: 200 OK
```

### 4. Start Command
```
node apiServer.js
```
or
```
npm start
```

---

## 🔧 Dockerfile Explanation

### Build Stage:
```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY apiServer.js ./
COPY providers ./providers
COPY proxy ./proxy          # ← Added for proxy support
COPY public ./public
COPY utils ./utils
COPY README.md ./
```

### Runtime Stage:
```dockerfile
FROM node:20-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/apiServer.js ./
COPY --from=build /app/providers ./providers
COPY --from=build /app/proxy ./proxy
COPY --from=build /app/public ./public
COPY --from=build /app/utils ./utils
EXPOSE 8787
CMD ["node", "apiServer.js"]
```

---

## 🚀 Deployment Steps

### Step 1: Prepare Repository

Make sure all files are committed:
```bash
cd TMDB-Embed-API
git add .
git commit -m "Production ready deployment"
git push
```

### Step 2: Configure Northflake

1. **Create New Service**
2. **Connect Repository:** Link your GitHub repo
3. **Select Branch:** main or master
4. **Configure Build:**
   - Build Command: (auto-detected from Dockerfile)
   - Start Command: `node apiServer.js`

### Step 3: Set Environment Variables

Add these in Northflake dashboard:
```
TMDB_API_KEY = 8baba8ab6b8bbe247645bcae7df63d0d
API_PORT = 8787
BIND_HOST = 0.0.0.0
NODE_ENV = production
```

### Step 4: Configure Port

```
Port: 8787
Protocol: HTTP
```

### Step 5: Deploy

Click "Deploy" and wait for build to complete.

---

## ✅ Post-Deployment Verification

### 1. Check Health Endpoint
```bash
curl https://your-app.northflake.app/api/health
```

Expected response:
```json
{
  "ok": true,
  "service": "tmdb-embed-api",
  "time": "2026-02-12T..."
}
```

### 2. Test Movie Streams
```bash
curl https://your-app.northflake.app/api/streams/movie/550
```

### 3. Check Providers
```bash
curl https://your-app.northflake.app/api/providers
```

### 4. Open Web UI
```
https://your-app.northflake.app/test-player-optimized.html
```

---

## 🔍 Troubleshooting

### Build Error: "not found"

**Problem:** Folders missing during build

**Solution:**
1. Check `.dockerignore` doesn't exclude required folders
2. Ensure folders exist in repository
3. Verify Dockerfile COPY commands include all folders

### Build Error: "COPY failed"

**Problem:** Dockerfile trying to copy non-existent files

**Solution:**
1. Update Dockerfile to only copy existing folders
2. Check folder names match exactly (case-sensitive)

### Runtime Error: "Cannot find module"

**Problem:** Missing dependencies or folders

**Solution:**
1. Ensure `npm install` ran successfully
2. Check all folders are copied in runtime stage
3. Verify `node_modules` is copied from build stage

### Port Binding Error

**Problem:** Port already in use or wrong binding

**Solution:**
1. Set `BIND_HOST=0.0.0.0` (not localhost)
2. Ensure `API_PORT=8787` matches Northflake config
3. Check no other service uses port 8787

---

## 🌐 Production URLs

After deployment, your API will be available at:

```
Base URL: https://your-app.northflake.app
Health: https://your-app.northflake.app/api/health
Streams: https://your-app.northflake.app/api/streams/movie/550
Test UI: https://your-app.northflake.app/test-player-optimized.html
```

---

## 📊 Monitoring

### Check Logs
In Northflake dashboard, view logs for:
- Startup messages
- Provider performance
- Cache statistics
- Error messages

### Key Log Messages to Look For:
```
✅ TMDB Embed REST API listening on http://0.0.0.0:8787
✅ [registry] vixsrc provider enabled
✅ [registry] vidzee provider enabled
✅ [aggregator] Starting parallel fetch from 7 providers
```

### Performance Metrics
Access via API:
```bash
curl https://your-app.northflake.app/api/metrics
curl https://your-app.northflake.app/api/status
curl https://your-app.northflake.app/api/cache/stats
```

---

## 🔒 Security Considerations

### Environment Variables
- ✅ Never commit `.env` file
- ✅ Use cloud platform's env var system
- ✅ Keep TMDB API key secure

### API Access
- Consider adding rate limiting
- Use HTTPS (provided by Northflake)
- Monitor for abuse

### CORS
Currently allows all origins. For production, consider restricting:
```javascript
// In apiServer.js
app.use(cors({
  origin: ['https://your-domain.com']
}));
```

---

## 🎯 Production Checklist

- [ ] All folders included in Dockerfile
- [ ] Environment variables configured
- [ ] Port set to 8787, protocol HTTP
- [ ] Health check endpoint working
- [ ] Test movie streams endpoint
- [ ] Web UI accessible
- [ ] Logs show no errors
- [ ] Performance metrics available
- [ ] Cache working correctly

---

## 📈 Scaling Considerations

### Current Setup:
- Single instance
- In-memory caching
- Suitable for moderate traffic

### For High Traffic:
1. **Use Redis for caching** (instead of in-memory)
2. **Add load balancer** (multiple instances)
3. **Implement rate limiting**
4. **Add CDN** for static files
5. **Monitor performance** with APM tools

---

## 🆘 Support

If deployment fails:

1. **Check Northflake logs** for specific errors
2. **Verify all folders exist** in repository
3. **Test Dockerfile locally:**
   ```bash
   docker build -t tmdb-api .
   docker run -p 8787:8787 -e TMDB_API_KEY=your_key tmdb-api
   ```
4. **Review this guide** for missing steps

---

## ✅ Success!

Once deployed, your API will:
- ✅ Run 24/7 on Northflake Cloud
- ✅ Serve streams in 1.5-3 seconds
- ✅ Cache results for 10 minutes
- ✅ Handle multiple concurrent requests
- ✅ Provide web UI for testing

**Your production API is ready!** 🚀
