# 🔥 SNKRS Monitor

A user-friendly web-based monitor for tracking Nike SNKRS releases in real-time.

## Features

- **Real-time Updates**: Automatically refreshes every 5 minutes to fetch the latest sneaker releases
- **Search Functionality**: Search for shoes by name or SKU
- **Advanced Filtering**: Filter by size category (Men, Women, Boys)
- **Smart Sorting**: Sort releases by name, price, or launch date
- **Stock Tracking**: Visual indicators for stock levels (High, Medium, Low, Out of Stock)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations and hover effects

## Tech Stack

- **Frontend**: React 18 with Hooks
- **Backend**: Node.js + Express
- **Styling**: CSS3 with modern gradients and animations
- **API**: Custom endpoint that fetches from Nike SNKRS API with fallback to mock data

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd no-snkrs-website
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode

To run both the backend server and React frontend concurrently:

```bash
npm run dev
```

This will start:
- Backend API on `http://localhost:3001`
- React frontend on `http://localhost:3000`

### Run Separately

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm start
```

## API Endpoint

### GET /api/snkrs

Fetches the latest SNKRS releases.

**Query Parameters:**
- `region` (optional): Region code (default: "US")

**Response:**
```json
{
  "success": true,
  "count": 6,
  "shoes": [
    {
      "id": "1",
      "name": "Air Jordan 1 Retro High OG",
      "skus": "DZ5485-612",
      "price": "$180",
      "image": "https://...",
      "size": "MEN",
      "launch_date": "2024-01-15",
      "launch_type": "DAN",
      "start_time": "10:00 AM EST",
      "stock": [["HIGH", "US 8: 500+"], ...],
      "made_in": "CHINA",
      "last_fetch_time": "..."
    }
  ],
  "lastUpdated": "2024-01-10T12:00:00.000Z"
}
```

## Deployment

### Build for Production

```bash
npm run build
```

### Deploy to GitHub Pages

```bash
npm run deploy
```

## Features Breakdown

### User Interface
- **Header**: Prominent branding with gradient text effect
- **Controls Panel**: Centralized search, filter, and sort controls
- **Info Bar**: Real-time statistics showing filtered results count and last update time
- **Refresh Button**: Manual refresh option with loading state
- **Card Layout**: Responsive grid of sneaker cards with hover effects

### Sneaker Cards Display
- High-quality product images
- Gender tags (color-coded)
- SKU information
- Pricing details
- Launch dates and times
- Launch type (DAN, FCFS, LEO)
- Stock availability by size
- Country of origin
- Last API update timestamp

### Stock Level Indicators
- **Green (High)**: 200+ units available
- **Yellow (Medium)**: 100-199 units available
- **Red (Low)**: 1-99 units available
- **Gray (OOS)**: Out of stock

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is for educational and personal use only.

## Contributing

Feel free to submit issues and enhancement requests!
