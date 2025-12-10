# Quick Start Guide

## Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Application

**Option A: Run Everything (Recommended)**
```bash
npm run dev
```
This starts both the backend server (port 3001) and React frontend (port 3000) simultaneously.

**Option B: Run Separately**

Terminal 1 - Backend:
```bash
npm run server
```

Terminal 2 - Frontend:
```bash
npm start
```

### 3. Open Your Browser
Navigate to: `http://localhost:3000`

## Features to Try

1. **Search**: Type a shoe name or SKU in the search bar
2. **Filter**: Use the dropdown to filter by Men, Women, or Boys
3. **Sort**: Sort shoes by name, price, or launch date
4. **Refresh**: Click the refresh button to manually update data
5. **Auto-refresh**: Data automatically updates every 5 minutes

## Troubleshooting

**Port already in use?**
- Make sure no other apps are running on ports 3000 or 3001
- Kill any existing processes: `killall node`

**API not responding?**
- Check that the backend server is running
- Verify the server log: `cat server.log`

**No shoes displayed?**
- The app falls back to mock data if the Nike API is unavailable
- This is expected behavior and demonstrates the UI with sample data

## Production Build

To create a production build:
```bash
npm run build
```

The build folder will contain optimized static files ready for deployment.

## Deploy to GitHub Pages

```bash
npm run deploy
```

This builds the app and publishes it to your gh-pages branch.

## Need Help?

Check the main README.md for detailed documentation.
