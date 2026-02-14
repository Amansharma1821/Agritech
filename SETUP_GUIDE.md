# AgriSense AI - Setup Guide

## ✅ Installation Complete!

Your AgriSense AI application is ready to use!

## 🚀 Quick Start

The development server is currently running at:
- **Local:** http://localhost:3001 (or http://localhost:3000)
- **Network:** Check your terminal for the network address

## 📋 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🎯 Application Pages

1. **Dashboard** (`/`)
   - Real-time soil data monitoring
   - NPK trend charts
   - Sensor status

2. **Crop Recommendation** (`/recommendation`)
   - AI-powered crop suggestions
   - Confidence score
   - Crop requirements

3. **Nutrient Analysis** (`/analysis`)
   - Compare soil vs. crop requirements
   - Gap analysis
   - Fertilizer recommendations

4. **About** (`/about`)
   - Project information
   - Features & benefits

## 🔧 Current Features

- ✅ Responsive sidebar navigation (mobile & desktop)
- ✅ Real-time data display with refresh functionality
- ✅ Mock data generation (ready for backend integration)
- ✅ Professional SaaS-style design
- ✅ Smooth animations and transitions
- ✅ Mobile-responsive layout

## 🔌 Backend Integration (Next Steps)

The application currently uses mock data. To integrate with real IoT sensors:

1. Create API routes in `app/api/`
2. Replace mock data functions with API calls
3. Add environment variables for API endpoints
4. Implement WebSocket for real-time updates (optional)

Example API structure:
```
app/api/
├── soil/route.ts        # GET soil data
├── recommend/route.ts   # POST crop recommendation
└── analyze/route.ts     # POST nutrient analysis
```

## 🎨 Customization

### Colors
Edit `app/globals.css` to change the color scheme:
```css
:root {
  --primary-green: #10b981;
  --primary-green-dark: #059669;
  /* Add more custom colors */
}
```

### Crop Data
Edit `app/analysis/page.tsx` to add more crops or modify requirements.

### Mock Data
Edit `app/components/MetricCard.tsx` to adjust data ranges.

## 📱 Mobile Testing

The app is fully responsive. Test on:
- Desktop (1920x1080+)
- Tablet (768x1024)
- Mobile (375x667)

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Kill process on port 3000
npx kill-port 3000
# Or use a different port
npm run dev -- -p 3002
```

**Build errors?**
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 🎉 Enjoy your AgriSense AI Platform!

Developed with ❤️ by Aman
