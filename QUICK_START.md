# AgriMitra - Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Start Docker Desktop
1. Open Docker Desktop application
2. Wait for Docker to fully start (green icon in system tray)

### Step 2: Deploy Application
Open PowerShell in the project directory and run:

```powershell
docker compose up -d --build
```

Or use the quick start script:
```powershell
.\start.ps1
```

### Step 3: Access Application
- **Frontend:** http://localhost
- **Backend API:** http://localhost:8000
- **API Documentation:** http://localhost:8000/docs

---

## 🎯 That's It!

The entire application is now running. You can:
- Browse to http://localhost to use the app
- Test all features:
  - Crop Advisory
  - Disease Detection
  - Weather Information
  - Farming Recommendations

---

## 🛑 To Stop

```powershell
docker compose down
```

Or use the stop script:
```powershell
.\stop.ps1
```

---

## 📋 Verify Installation

Check if containers are running:
```powershell
docker compose ps
```

You should see:
- `agrimitra-frontend` - running on port 80
- `agrimitra-backend` - running on port 8000

---

## 🔍 View Logs

```powershell
# All logs
docker compose logs -f

# Backend only
docker compose logs -f backend

# Frontend only
docker compose logs -f frontend
```

---

## 🆘 Troubleshooting

### Docker Desktop Not Running?
**Error:** "Cannot connect to Docker daemon"
**Solution:** Start Docker Desktop and wait for it to initialize

### Port Already in Use?
**Error:** "Port 80 is already allocated"
**Solution:** 
```powershell
# Check what's using the port
netstat -ano | findstr :80

# Stop the conflicting service or change port in docker-compose.yml
```

### Build Fails?
**Solution:**
```powershell
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker compose build --no-cache
docker compose up -d
```

---

## 📚 More Information

- **Full Documentation:** See README.md
- **Deployment Guide:** See DEPLOYMENT_GUIDE.md
- **Project Details:** See PROJECT_SUMMARY.md

---

## ✨ Features Available

✅ Dashboard with overview
✅ Crop Advisory with 8 crops
✅ Disease Detection (image upload)
✅ Weather Information
✅ Farming Recommendations
✅ About page

---

## 🌍 Deploy to AWS EC2

See README.md "AWS EC2 Deployment" section for detailed instructions.

Quick summary:
1. Launch Ubuntu EC2 instance
2. Install Docker and Docker Compose
3. Upload project files
4. Run `docker compose up -d --build`
5. Access via EC2 public IP

---

**Happy Farming! 🌾**
