# 🌾 AgriSense AI - Smart Agriculture Platform

![AgriSense AI](https://img.shields.io/badge/AgriTech-IoT%20Platform-green)
![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-cyan)

An **IoT-powered Smart Crop Recommendation and Soil Nutrient Optimization System** that helps farmers make data-driven decisions using real-time soil data and AI-powered insights.

## ✨ Features

### 🎯 **Dashboard**
- Real-time soil monitoring (NPK, pH, Temperature, Humidity)
- Beautiful metric cards with visual indicators
- Animated NPK trend charts
- Live IoT sensor status monitoring
- Auto-refresh capability

### 🌱 **Crop Recommendation**
- AI-powered crop suggestions based on soil conditions
- Confidence score visualization
- Detailed crop requirements (season, soil type, water needs, growth period)
- Loading animations and smooth transitions

### 📊 **Nutrient Analysis**
- Multi-crop nutrient requirement comparison
- Gap analysis for N, P, K, and pH levels
- Color-coded status indicators (Optimal/Deficient/Excess)
- Actionable fertilizer recommendations
- Expert agricultural insights

### 📱 **Modern UI/UX**
- Clean SaaS-style interface
- Fully responsive (Desktop, Tablet, Mobile)
- Green agriculture theme with soft shadows
- Smooth animations and transitions
- Collapsible sidebar navigation
- Professional typography

## 🚀 Tech Stack

- **Framework:** Next.js 16.1.6 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Charts:** Recharts (optional - prepared for integration)
- **Icons:** Lucide React (optional - prepared for integration)
- **Animations:** Framer Motion (optional - prepared for integration)

## 📦 Installation

1. **Clone the repository**
   ```bash
   cd agrisense-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 🏗️ Project Structure

```
agrisense-ai/
├── app/
│   ├── components/
│   │   ├── Sidebar.tsx          # Responsive sidebar navigation
│   │   ├── Header.tsx           # Top header with live status
│   │   ├── MetricCard.tsx       # Soil data metric cards
│   │   └── NPKChart.tsx         # NPK trend visualization
│   ├── recommendation/
│   │   └── page.tsx             # Crop recommendation page
│   ├── analysis/
│   │   └── page.tsx             # Nutrient analysis page
│   ├── about/
│   │   └── page.tsx             # About/Info page
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Dashboard home page
│   └── globals.css              # Global styles
├── public/                      # Static assets
├── package.json
├── tsconfig.json
└── README.md
```

## 🎨 Design Highlights

- **Color Palette:** Green (#10b981) primary with white backgrounds
- **Typography:** Inter font family for clean, modern look
- **Shadows:** Soft, layered shadows for depth
- **Animations:** Fade-in effects and smooth transitions
- **Cards:** Rounded corners with hover effects
- **Mobile-First:** Responsive breakpoints for all devices

## 📈 Future Enhancements

- [ ] Backend API integration for real IoT sensor data
- [ ] Machine learning model for crop predictions
- [ ] Historical data analysis and reports
- [ ] Weather API integration
- [ ] Multi-language support
- [ ] User authentication and profiles
- [ ] Export data as PDF/CSV
- [ ] Mobile app (React Native)

## 👨‍💻 Developer

**Developed with ❤️ by Aman**

AgriTech enthusiast passionate about leveraging technology to solve real-world agricultural challenges.

## 📄 License

This project is open source and available for educational and commercial use.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Agriculture domain experts for insights

---

**⭐ Star this repo if you found it helpful!**
