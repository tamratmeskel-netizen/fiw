# Run TMDB Embed API 24/7 - Simple Guide for Beginners

## 🎯 Goal
Keep your API running 24/7 on your Windows computer, even if it crashes or restarts.

## 📋 Options (Easiest to Advanced)

### ✅ OPTION 1: PM2 Process Manager (RECOMMENDED - Easiest)

PM2 automatically restarts your app if it crashes and starts on Windows boot.

#### Step 1: Install PM2
```bash
npm install -g pm2
npm install -g pm2-windows-startup
```

#### Step 2: Configure PM2 for Windows Startup
```bash
pm2-startup install
```

#### Step 3: Start Your API with PM2
```bash
cd TMDB-Embed-API
pm2 start apiServer.js --name "tmdb-api"
pm2 save
```

#### Step 4: Verify It's Running
```bash
pm2 status
pm2 logs tmdb-api
```

#### Useful PM2 Commands:
```bash
pm2 status              # Check if running
pm2 logs tmdb-api       # View logs
pm2 restart tmdb-api    # Restart
pm2 stop tmdb-api       # Stop
pm2 delete tmdb-api     # Remove from PM2
pm2 monit               # Real-time monitoring
```

**✅ Done! Your API will now:**
- Start automatically when Windows boots
- Restart automatically if it crashes
- Run in the background

---

### ✅ OPTION 2: Windows Task Scheduler (No Extra Software)

Use Windows built-in Task Scheduler to start the API on boot.

#### Step 1: Create a Startup Script

Create `start-api.bat` in your TMDB-Embed-API folder:

```batch
@echo off
cd /d "%~dp0"
node apiServer.js
pause
```

#### Step 2: Create a Task in Task Scheduler

1. Press `Win + R`, type `taskschd.msc`, press Enter
2. Click "Create Basic Task"
3. Name: "TMDB Embed API"
4. Trigger: "When the computer starts"
5. Action: "Start a program"
6. Program: `C:\Windows\System32\cmd.exe`
7. Arguments: `/c "cd /d C:\Users\jeydak\Desktop\nesc\TMDB-Embed-API && node apiServer.js"`
8. Check "Run whether user is logged on or not"
9. Click Finish

**Note:** Replace the path with your actual project path.

---

### ✅ OPTION 3: NSSM (Non-Sucking Service Manager)

Turn your Node.js app into a Windows Service.

#### Step 1: Download NSSM
- Download from: https://nssm.cc/download
- Extract to a folder (e.g., `C:\nssm`)

#### Step 2: Install as Service
```bash
# Open Command Prompt as Administrator
cd C:\nssm\win64
nssm install TMDBEmbedAPI
```

#### Step 3: Configure in the GUI:
- **Path:** `C:\Program Files\nodejs\node.exe`
- **Startup directory:** `C:\Users\jeydak\Desktop\nesc\TMDB-Embed-API`
- **Arguments:** `apiServer.js`
- **Service name:** TMDBEmbedAPI

#### Step 4: Start the Service
```bash
nssm start TMDBEmbedAPI
```

#### Useful NSSM Commands:
```bash
nssm status TMDBEmbedAPI    # Check status
nssm restart TMDBEmbedAPI   # Restart
nssm stop TMDBEmbedAPI      # Stop
nssm remove TMDBEmbedAPI    # Uninstall
```

---

### ✅ OPTION 4: Docker (Most Reliable)

Run in a Docker container that auto-restarts.

#### Step 1: Install Docker Desktop
- Download: https://www.docker.com/products/docker-desktop
- Install and restart Windows

#### Step 2: Start with Docker Compose
```bash
cd TMDB-Embed-API
docker-compose up -d
```

#### Useful Docker Commands:
```bash
docker-compose ps              # Check status
docker-compose logs -f         # View logs
docker-compose restart         # Restart
docker-compose down            # Stop
docker-compose up -d --build   # Rebuild and start
```

**✅ Done! Docker will:**
- Auto-restart on crash
- Start on Windows boot (if Docker Desktop is set to start on boot)
- Isolate the app in a container

---

## 🎯 RECOMMENDED SETUP (Simplest)

### For Beginners: Use PM2

1. **Install PM2:**
   ```bash
   npm install -g pm2
   npm install -g pm2-windows-startup
   pm2-startup install
   ```

2. **Start Your API:**
   ```bash
   cd TMDB-Embed-API
   pm2 start apiServer.js --name "tmdb-api"
   pm2 save
   ```

3. **Verify:**
   ```bash
   pm2 status
   ```

4. **Access Your API:**
   - Open browser: http://localhost:8787

**That's it! Your API is now running 24/7.**

---

## 🔧 Troubleshooting

### API Not Starting After Reboot?

**PM2:**
```bash
pm2 resurrect
pm2 save
```

**Task Scheduler:**
- Open Task Scheduler
- Right-click your task → Run
- Check if it starts

**NSSM:**
```bash
nssm status TMDBEmbedAPI
nssm start TMDBEmbedAPI
```

**Docker:**
```bash
docker-compose up -d
```

### Check If API Is Running

```bash
# Test the API
curl http://localhost:8787/api/health

# Or open in browser
http://localhost:8787/api/health
```

### View Logs

**PM2:**
```bash
pm2 logs tmdb-api
pm2 logs tmdb-api --lines 100
```

**Docker:**
```bash
docker-compose logs -f
```

**Manual (if running in terminal):**
- Just look at the terminal window

---

## 🌐 Access from Other Devices

### On Your Local Network:

1. **Find Your Computer's IP:**
   ```bash
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., 192.168.1.100)

2. **Access from other devices:**
   ```
   http://192.168.1.100:8787
   ```

### From the Internet (Advanced):

You'll need to:
1. Set up port forwarding on your router (Port 8787)
2. Use a dynamic DNS service (like No-IP or DuckDNS)
3. Or use a tunnel service (like ngrok, Cloudflare Tunnel)

**For ngrok (easiest):**
```bash
# Install ngrok from https://ngrok.com
ngrok http 8787
```

This gives you a public URL like: `https://abc123.ngrok.io`

---

## 📊 Monitoring Your API

### PM2 Dashboard (Web UI):
```bash
pm2 install pm2-server-monit
```
Then visit: http://localhost:9615

### Simple Status Check:
```bash
# Windows - Create check-api.bat
@echo off
curl http://localhost:8787/api/health
pause
```

Double-click `check-api.bat` to check if API is running.

---

## 🔄 Updating Your API

### With PM2:
```bash
cd TMDB-Embed-API
git pull  # If using git
pm2 restart tmdb-api
```

### With Docker:
```bash
cd TMDB-Embed-API
git pull  # If using git
docker-compose down
docker-compose up -d --build
```

### With Task Scheduler/NSSM:
1. Stop the service/task
2. Update files
3. Start the service/task again

---

## 💡 Pro Tips

1. **Keep Windows Awake:**
   - Go to Settings → System → Power & Sleep
   - Set "When plugged in, PC goes to sleep after" to "Never"

2. **Disable Windows Updates Auto-Restart:**
   - Settings → Update & Security → Windows Update → Advanced Options
   - Turn off "Restart this device as soon as possible"

3. **Monitor Disk Space:**
   - Logs can grow large over time
   - PM2 automatically rotates logs
   - Check `C:\Users\YourName\.pm2\logs\`

4. **Backup Your .env File:**
   - Your TMDB API key is in there
   - Keep a backup copy somewhere safe

5. **Set Up Notifications:**
   ```bash
   # PM2 can send notifications on crashes
   pm2 install pm2-discord  # For Discord
   pm2 install pm2-slack    # For Slack
   ```

---

## 🎉 Quick Start Summary

**Absolute Simplest Way:**

```bash
# 1. Install PM2
npm install -g pm2 pm2-windows-startup

# 2. Setup Windows startup
pm2-startup install

# 3. Start your API
cd TMDB-Embed-API
pm2 start apiServer.js --name "tmdb-api"
pm2 save

# 4. Done! Check status
pm2 status
```

**Your API is now running 24/7!** 🚀

Access it at: http://localhost:8787

---

## 📞 Need Help?

- Check logs: `pm2 logs tmdb-api`
- Check status: `pm2 status`
- Restart: `pm2 restart tmdb-api`
- Test API: http://localhost:8787/api/health

**Everything working? Enjoy your 24/7 streaming API!** 🎬
