# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser                              │
│                    http://localhost:3000                     │
└────────────────────────────┬────────────────────────────────┘
                             │
                             │ HTTP Request
                             │ GET /api/snkrs
                             │
┌────────────────────────────▼────────────────────────────────┐
│                    React Frontend                            │
│                      (Port 3000)                             │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  App Component (src/App.js)                        │    │
│  │  ┌──────────────────────────────────────────────┐  │    │
│  │  │ • Search Input                                │  │    │
│  │  │ • Size Filter Dropdown                        │  │    │
│  │  │ • Sort Dropdown                               │  │    │
│  │  │ • Refresh Button                              │  │    │
│  │  └──────────────────────────────────────────────┘  │    │
│  │  ┌──────────────────────────────────────────────┐  │    │
│  │  │ • Shoe Cards Grid                             │  │    │
│  │  │ • Loading Spinner                             │  │    │
│  │  │ • Error Messages                              │  │    │
│  │  └──────────────────────────────────────────────┘  │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  State Management:                                           │
│  • shoes: Array<Shoe>                                        │
│  • loading: boolean                                          │
│  • error: string | null                                      │
│  • searchTerm: string                                        │
│  • filterSize: "ALL" | "MEN" | "WOMEN" | "BOYS"             │
│  • sortBy: "name" | "price" | "launch"                      │
│                                                              │
└────────────────────────────┬────────────────────────────────┘
                             │
                             │ Proxy: http://localhost:3001
                             │ (in development)
                             │
┌────────────────────────────▼────────────────────────────────┐
│                  Express Backend Server                      │
│                      (Port 3001)                             │
│                      server.js                               │
│                                                              │
│  Endpoint: GET /api/snkrs                                    │
│  Query Params: ?region=US (optional)                         │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  1. Attempt to fetch from Nike SNKRS API          │    │
│  │     - https://api.nike.com/product_feed/...        │    │
│  │     - Add proper User-Agent headers                │    │
│  └────────────────────────────────────────────────────┘    │
│                      │                                       │
│                      │ Success?                              │
│                      │                                       │
│         ┌────────────┴────────────┐                         │
│         │                         │                         │
│        YES                        NO                        │
│         │                         │                         │
│         ▼                         ▼                         │
│  ┌────────────┐          ┌────────────────┐                │
│  │ Parse &    │          │ Return Mock    │                │
│  │ Format     │          │ Data (6 shoes) │                │
│  │ Real Data  │          └────────────────┘                │
│  └────────────┘                                             │
│         │                         │                         │
│         └────────────┬────────────┘                         │
│                      │                                       │
│                      ▼                                       │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Format Response:                                  │    │
│  │  {                                                 │    │
│  │    "success": true,                                │    │
│  │    "count": 6,                                     │    │
│  │    "shoes": [...],                                 │    │
│  │    "lastUpdated": "2024-01-10T12:00:00.000Z"      │    │
│  │  }                                                 │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Initial Load
```
User opens app
    ↓
App.js useEffect triggers
    ↓
fetchShoes() called
    ↓
fetch('/api/snkrs')
    ↓
Proxy forwards to http://localhost:3001/api/snkrs
    ↓
Express server processes request
    ↓
Attempts Nike API call
    ↓
Returns data (real or mock)
    ↓
React updates state
    ↓
UI re-renders with shoe cards
```

### 2. Auto-Refresh (Every 5 Minutes)
```
setInterval fires
    ↓
fetchShoes() called again
    ↓
Process repeats from step 3 above
```

### 3. User Interaction
```
User types in search box
    ↓
searchTerm state updates
    ↓
filteredAndSortedShoes recalculated
    ↓
UI re-renders with filtered results
```

## Component Structure

```
App
├── Header
│   ├── app-title
│   └── app-subtitle
│
├── Controls Panel
│   ├── Search Input
│   ├── Size Filter Dropdown
│   ├── Sort Dropdown
│   ├── Refresh Button
│   └── Info Bar
│       ├── Shoe Count
│       └── Last Updated Time
│
└── Main Container
    ├── Loading State
    │   └── Spinner + Message
    │
    ├── Error State
    │   └── Error Message + Retry Button
    │
    └── Shoe Grid
        └── Card (for each shoe)
            ├── Image
            ├── Gender Tag
            ├── Name & SKU
            ├── Price
            ├── Launch Details
            ├── Stock Info
            ├── Made In
            └── Last Update Time
```

## State Management

### Local Component State (React Hooks)
- `useState` for all state management
- `useEffect` for API calls and intervals
- No external state management libraries needed

### State Variables
```javascript
const [shoes, setShoes] = useState([]);              // Array of shoe objects
const [loading, setLoading] = useState(true);        // Loading indicator
const [error, setError] = useState(null);            // Error message
const [searchTerm, setSearchTerm] = useState("");    // Search filter
const [filterSize, setFilterSize] = useState("ALL"); // Size filter
const [sortBy, setSortBy] = useState("name");        // Sort criteria
const [lastUpdated, setLastUpdated] = useState(null);// Last fetch time
```

## Styling Architecture

### CSS Organization (src/App.css)
1. **Reset & Global Styles** (lines 1-13)
2. **Layout Components** (header, controls, container)
3. **Interactive Elements** (buttons, inputs, dropdowns)
4. **Card Design** (shoe cards and hover effects)
5. **Stock Indicators** (color-coded levels)
6. **Responsive Media Queries** (mobile adaptations)

### Design System
- **Primary Colors**: `#667eea` → `#764ba2` (purple gradient)
- **Stock Colors**:
  - High: Green (`rgba(43, 255, 0, 0.3)`)
  - Medium: Yellow (`rgba(255, 251, 0, 0.3)`)
  - Low: Red (`rgba(255, 0, 0, 0.3)`)
  - OOS: Gray (`#e0e0e0`)
- **Typography**: Roboto font family
- **Spacing**: Consistent 10px, 15px, 20px increments
- **Border Radius**: 8px (buttons/cards), 25px (search input)

## API Contract

### Request
```
GET /api/snkrs?region=US
```

### Response
```json
{
  "success": true,
  "count": 6,
  "shoes": [
    {
      "id": "string",
      "name": "string",
      "skus": "string",
      "price": "string",
      "image": "string (url)",
      "size": "MEN" | "WOMEN" | "BOYS",
      "launch_date": "string",
      "launch_type": "DAN" | "FCFS" | "LEO" | "N/A",
      "start_time": "string",
      "duration": "string",
      "publish_date": "string",
      "release_date": "string",
      "stock": [["level", "size: qty"]] | "NO STOCK BITCHES",
      "made_in": "string",
      "last_fetch_time": "string (datetime)"
    }
  ],
  "lastUpdated": "string (ISO 8601)"
}
```

## Development vs Production

### Development Mode
- React dev server on port 3000
- Express API server on port 3001
- Proxy configuration routes `/api/*` requests to backend
- Hot module reloading enabled
- Source maps available

### Production Mode
- Static build in `/build` directory
- API server needs to be deployed separately
- Update fetch URLs to production API endpoint
- Minified and optimized assets
- No source maps

## Deployment Options

1. **GitHub Pages** (Frontend only)
   - Run `npm run deploy`
   - Serves static files
   - Requires separate backend hosting

2. **Full Stack Deployment**
   - Frontend: Netlify, Vercel, GitHub Pages
   - Backend: Heroku, Railway, Render, AWS
   - Update API URLs in production build

3. **Monorepo Deployment**
   - Both on same platform (e.g., Railway)
   - Express serves React build
   - Single deployment process
