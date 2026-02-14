'use client';

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
      <div className="px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="ml-0 lg:ml-0">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-900">Welcome to AgriSense AI</h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              IoT-powered Smart Crop Recommendation & Soil Nutrient Optimization
            </p>
          </div>
          
          <div className="hidden sm:flex items-center gap-4">
            {/* Real-time indicator */}
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-green-50 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs sm:text-sm font-medium text-green-700">Live Data</span>
            </div>

            {/* User avatar */}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-300">
              <div className="text-right hidden md:block">
                <p className="text-sm font-semibold text-gray-900">Aman</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center shadow-md">
                <span className="text-white font-semibold text-sm">A</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
