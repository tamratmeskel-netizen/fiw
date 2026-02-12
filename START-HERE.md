# 🎬 START HERE - TMDB Embed API

## ✅ Setup Complete!

Your TMDB Embed API is **installed, configured, and running** on your Windows machine.

---

## 🚀 Quick Start (30 Seconds)

### Option 1: Double-Click Method (Easiest)
1. Double-click: **`OPEN-TEST-PAGE.bat`**
2. Browser opens automatically
3. Click: **"Test Movie (Fight Club)"**
4. Watch streams appear in 2-3 seconds!

### Option 2: Manual Method
1. Open browser
2. Go to: **http://localhost:8787/test-player-optimized.html**
3. Click: **"Test Movie (Fight Club)"**
4. Done!

---

## 📊 What You'll See

### Performance Metrics:
```
⚡ Performance Metrics
├─ Client Time: 2847ms
├─ Server Time: 2847ms
├─ From Cache: ❌ NO
└─ Streams Found: 15

Provider Performance:
🚀 vixsrc: 1234ms
🚀 vidzee: 1456ms
✓ mp4hydra: 2103ms
✓ 4khdhub: 2847ms
⏱️ showbox: TIMEOUT
```

### Available Streams:
```
Fight Club - 1080p [Vixsrc #1]
Quality: 1080p | Provider: vixsrc
https://stream.url/video.m3u8

Fight Club - 720p [VidZee #1]
Quality: 720p | Provider: vidzee
https://stream.url/video.mp4
```

---

## 🎯 Test Different Content

### In the Test Page:

**Quick Tests (Click the buttons):**
- Test Movie (Fight Club)
- Test TV (Breaking Bad S1E1)
- Check API Health
- Cache Statistics

**Custom Search:**
1. Select: Movie or TV Show
2. Enter TMDB ID (find on themoviedb.org)
3. Click: "Search Streams"

### Popular TMDB IDs to Try:

**Movies:**
- Fight Club: `550`
- The Dark Knight: `155`
- Inception: `27205`
- Interstellar: `157336`

**TV Shows:**
- Breaking Bad: `1396` (S1E1)
- Game of Thrones: `1399` (S1E1)
- The Office: `2316` (S1E1)

---

## 📁 Important Files

### For Testing:
- **`OPEN-TEST-PAGE.bat`** - Opens test page in browser
- **`test-player-optimized.html`** - Main test interface
- **`LOCAL-TESTING-GUIDE.md`** - Detailed testing instructions

### For Documentation:
- **`OPTIMIZATION-SUMMARY.md`** - What was optimized
- **`PERFORMANCE-OPTIMIZATION.md`** - Technical details
- **`PROVIDERS-REFERENCE.md`** - Provider information
- **`QUICK-START-OPTIMIZED.md`** - Quick reference

### For Configuration:
- **`.env`** - Your TMDB API key and settings
- **`utils/streamAggregator.js`** - Performance settings

---

## 🔧 Server Control

### Check if Server is Running:
Look for this in your terminal:
```
TMDB Embed REST API listening on http://0.0.0.0:8787
```

### Server Already Running:
✅ You're good to go! Just open the test page.

### Server Not Running:
```bash
cd TMDB-Embed-API
npm start
```

---

## 🎮 How to Use

### 1. Test the API
- Open: http://localhost:8787/test-player-optimized.html
- Click: "Test Movie (Fight Club)"
- See: Streams appear in 2-3 seconds

### 2. Test Caching
- Click: "Test Movie (Fight Club)" again
- See: Response in <100ms (cached!)
- Notice: "From Cache: ✅ YES"

### 3. Try Different Content
- Enter different TMDB IDs
- Test movies and TV shows
- See which providers work best

### 4. Play Streams
- Click any stream in the results
- Video player appears
- Stream plays directly

---

## 📈 Performance Expectations

### First Request (Cold):
- **Time:** 1.5-3 seconds
- **Providers:** All run in parallel
- **Result:** Multiple streams from different sources

### Second Request (Cached):
- **Time:** <100ms (instant!)
- **Source:** Memory cache
- **Result:** Same streams, 20-30x faster

### Provider Speed:
- 🚀 **Fast:** vixsrc, vidzee (1-2s)
- ✓ **Medium:** mp4hydra, 4khdhub (2-3s)
- ⏱️ **Slow:** moviesmod, uhdmovies (3-4s)
- ❌ **Timeout:** showbox (needs cookies)

---

## 🌐 API Endpoints

### Health Check:
```
http://localhost:8787/api/health
```

### Get Movie Streams:
```
http://localhost:8787/api/streams/movie/550
```

### Get TV Streams:
```
http://localhost:8787/api/streams/tv/1396?season=1&episode=1
```

### Cache Stats:
```
http://localhost:8787/api/cache/stats
```

### All Providers:
```
http://localhost:8787/api/providers
```

---

## 🛠️ Troubleshooting

### Problem: Test page won't open
**Solution:** 
- Check server is running
- Look for "listening on http://0.0.0.0:8787" in terminal
- Try: `npm start` in TMDB-Embed-API folder

### Problem: No streams found
**Solution:**
- Try popular content first (Fight Club, Dark Knight)
- Check TMDB ID is correct
- Some content may not be available

### Problem: Slow responses
**Solution:**
- First request is always slower (cold)
- Second request should be fast (cached)
- Check provider timings to see which are slow

### Problem: All providers timeout
**Solution:**
- Check internet connection
- Providers may be temporarily down
- Try again in a few minutes

---

## 📱 Access from Other Devices

### From Phone/Tablet:
1. Find your PC's IP address: `ipconfig`
2. Look for "IPv4 Address" (e.g., 192.168.1.100)
3. On phone, open: `http://192.168.1.100:8787/test-player-optimized.html`

---

## 🎯 Success Checklist

- [ ] Server is running
- [ ] Test page opens in browser
- [ ] "Test Movie" returns streams
- [ ] Response time is <3 seconds
- [ ] Second request is cached (<100ms)
- [ ] Streams can be played

---

## 💡 Pro Tips

1. **Use popular content** - More likely to have streams
2. **Watch performance metrics** - See which providers are fast
3. **Test caching** - Second request should be instant
4. **Try different providers** - Some work better for certain content
5. **Check the logs** - See real-time provider performance

---

## 🚀 What's Next?

### You Can Now:
✅ Search for any movie/TV show by TMDB ID  
✅ Get streaming links in 2-3 seconds  
✅ See performance metrics for each provider  
✅ Play streams directly in browser  
✅ Benefit from 10-minute caching  

### Optional Next Steps:
- Deploy to a server for 24/7 access
- Integrate with your own app
- Customize provider settings
- Add more providers

---

## 📚 Need Help?

- **Testing Guide:** `LOCAL-TESTING-GUIDE.md`
- **Provider Info:** `PROVIDERS-REFERENCE.md`
- **Performance Details:** `PERFORMANCE-OPTIMIZATION.md`
- **Quick Reference:** `QUICK-START-OPTIMIZED.md`

---

## 🎉 You're All Set!

**Your optimized TMDB Embed API is ready to use!**

👉 **Double-click `OPEN-TEST-PAGE.bat` to get started!**

---

**Enjoy your high-performance streaming API!** 🚀🎬
