import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AgriSense AI - Smart Agriculture Platform",
  description: "IoT-powered Smart Crop Recommendation and Soil Nutrient Optimization System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex-1 lg:ml-64">
            <Header />
            <main className="p-4 sm:p-6">
              {children}
            </main>
            <footer className="bg-white border-t border-gray-200 mt-12 py-6 px-4 sm:px-6">
              <div className="text-center text-gray-600">
                <p className="text-xs sm:text-sm">
                  <span className="font-semibold gradient-text">AgriSense AI</span> - Empowering farmers with intelligent insights
                </p>
                <p className="text-xs mt-2">Developed with ❤️ by <span className="font-semibold text-green-600">Aman</span></p>
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
