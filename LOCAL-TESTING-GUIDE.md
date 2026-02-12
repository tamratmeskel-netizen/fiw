# 🚀 Local Testing Guide - TMDB Embed API

## ✅ Server Status: RUNNING

**Your API is live at:** http://localhost:8787

## 📋 Quick Start (3 Steps)

### Step 1: Open Test Page in Browser

**Option A - Optimized Test Page (Recommended):**
```
http://localhost:8787/test-player-optimized.html
```

**Option B - Basic Test Page:**
```
http://localhost:8787/test-player.html
```

### Step 2: Click "Test Movie (Fight Club)"

This will:
- Fetch streams from all providers in parallel
- Show performance metrics
- Display available streams
- Let you play them directly

### Step 3: Watch the Results!

You'll see:
- ⚡ Performance metrics (response time, cache status)
- 📊 Provider timings (which providers are fast/slow)
- 🎬 List of available streams
- ▶️ Click any stream to play it

## 🧪 Manual Testing Commands

### Test 1: Check API Health
```bash
curl http://localhost:8787/api/health
```

**Expected Response:**
```json
{
  "ok": true,
  "service": "tmdb-embed-api",
  "time": "2026-02-11T..."
}
```

### Test 2: Get Movie Streams (Fight Club)
```bash
curl http://localhost:8787/api/streams/movie/550
```

**What you'll see:**
- List of streaming URLs
- Provider timings
- Quality information
- Total response time

### Test 3: Get TV Show Streams (Breaking Bad S1E1)
```bash
curl "http://localhost:8787/api/streams/tv/1396?season=1&episode=1"
```

### Test 4: Check Cache Statistics
```bash
curl http://localhost:8787/api/cache/stats
```

### Test 5: List All Providers
```bash
curl http://localhost:8787/api/providers
```

## 🎯 Testing Workflow

### First Request (Cold - No Cache):
1. Open: http://localhost:8787/test-player-optimized.html
2. Click: "Test Movie (Fight Club)"
3. Wait: ~2-3 seconds
4. See: Performance metrics showing provider timings
5. Result: List of streams from multiple providers

### Second Request (Cached):
1. Click: "Test Movie (Fight Club)" again
2. Wait: <100ms (instant!)
3. See: "From Cache: ✅ YES"
4. Result: Same streams, but 20-30x faster

## 📊 What to Look For

### Performance Metrics:
- **Client Time:** Total time from your browser
- **Server Time:** Time spent aggregating streams
- **From Cache:** Whether result was cached
- **Streams Found:** Number of available streams

### Provider Timings:
- 🚀 **Fast (<1s):** vixsrc, vidzee
- ✓ **Medium (1-3s):** mp4hydra, 4khdhub
- ⏱️ **Slow (3-4s):** moviesmod, uhdmovies
- ❌ **Timeout/Failed (>4s):** showbox (needs cookies)

## 🎬 Test Different Content

### Popular Movies (Usually Work Well):

**Fight Club (1999):**
```
http://localhost:8787/api/streams/movie/550
```

**The Dark Knight (2008):**
```
http://localhost:8787/api/streams/movie/155
```

**Inception (2010):**
```
http://localhost:8787/api/streams/movie/27205
```

**Interstellar (2014):**
```
http://localhost:8787/api/streams/movie/157336
```

### Popular TV Shows:

**Breaking Bad S1E1:**
```
http://localhost:8787/api/streams/tv/1396?season=1&episode=1
```

**Game of Thrones S1E1:**
```
http://localhost:8787/api/streams/tv/1399?season=1&episode=1
```

**The Office S1E1:**
```
http://localhost:8787/api/streams/tv/2316?season=1&episode=1
```

## 🔍 Finding TMDB IDs

### Method 1: Use TMDB Website
1. Go to https://www.themoviedb.org/
2. Search for your movie/show
3. Look at the URL: `https://www.themoviedb.org/movie/550-fight-club`
4. The number is the TMDB ID: `550`

### Method 2: Use Google
Search: "Fight Club TMDB" and look for the themoviedb.org link

## 🎮 Interactive Testing

### Using the Test Page:

1. **Open:** http://localhost:8787/test-player-optimized.html

2. **Quick Tests (Top Buttons):**
   - Test Movie (Fight Club)
   - Test TV (Breaking Bad S1E1)
   - Check API Health
   - Cache Statistics
   - Clear Cache

3. **Custom Search:**
   - Select: Movie or TV Show
   - Enter: TMDB ID (e.g., 550)
   - For TV: Enter Season and Episode
   - Click: "Search Streams"

4. **Play Streams:**
   - Click any stream in the results
   - Video player will appear
   - Stream plays directly in browser

## 📈 Performance Testing

### Run Automated Tests:
```bash
cd TMDB-Embed-API
node test-performance.js
```

**This will:**
- Test multiple endpoints
- Compare cold vs cached performance
- Show provider timing breakdown
- Generate performance summary

## 🛠️ Troubleshooting

### Issue: "Unable to connect"
**Solution:** Server not running. Check if you see:
```
TMDB Embed REST API listening on http://0.0.0.0:8787
```

### Issue: "No streams found"
**Possible causes:**
- Content not available on providers
- TMDB ID incorrect
- Providers are down
- Try popular content first (Fight Club, Dark Knight)

### Issue: All providers timing out
**Solution:**
- Check internet connection
- Providers may be temporarily down
- Try again in a few minutes

### Issue: Slow responses
**Solution:**
- First request is always slower (cold)
- Second request should be fast (cached)
- Disable slow providers in .env

## 📱 Access from Other Devices

### From Phone/Tablet on Same Network:

1. Find your computer's IP address:
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

2. Open on phone:
```
http://192.168.1.100:8787/test-player-optimized.html
```

## 🎯 Success Checklist

- [ ] Server is running (see "listening on http://0.0.0.0:8787")
- [ ] Health check works: http://localhost:8787/api/health
- [ ] Test page opens: http://localhost:8787/test-player-optimized.html
- [ ] "Test Movie" button returns streams
- [ ] Performance metrics show <3 second response
- [ ] Second request is cached (<100ms)
- [ ] Streams can be played in video player

## 🚀 Next Steps

Once local testing works:
1. ✅ Verify all features work
2. 📊 Check performance metrics
3. 🔧 Adjust provider settings if needed
4. 🌐 Deploy to production (optional)
5. 📱 Access from other devices

## 💡 Pro Tips

1. **Use the optimized test page** - Shows detailed metrics
2. **Test popular content first** - More likely to have streams
3. **Watch the console logs** - See provider performance in real-time
4. **Clear cache to test fresh** - Use "Clear Cache" button
5. **Try different providers** - Some work better for certain content

---

**Your API is ready to use! Open the test page and start streaming!** 🎬
