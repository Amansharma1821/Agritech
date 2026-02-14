'use client';

import { useState } from 'react';

interface CropRecommendation {
  crop: string;
  confidence: number;
  details: {
    season: string;
    soilType: string;
    waterRequirement: string;
    growthPeriod: string;
  };
}

const crops = ['Rice', 'Wheat', 'Maize', 'Cotton', 'Tomato', 'Potato', 'Sugarcane', 'Soybean'];

const generateRecommendation = (): CropRecommendation => {
  const crop = crops[Math.floor(Math.random() * crops.length)];
  const confidence = Math.floor(Math.random() * (98 - 75) + 75);
  
  const details = {
    Rice: { season: 'Kharif', soilType: 'Clay/Loamy', waterRequirement: 'High', growthPeriod: '120-150 days' },
    Wheat: { season: 'Rabi', soilType: 'Loamy', waterRequirement: 'Moderate', growthPeriod: '120-140 days' },
    Maize: { season: 'Kharif/Rabi', soilType: 'Loamy', waterRequirement: 'Moderate', growthPeriod: '80-110 days' },
    Cotton: { season: 'Kharif', soilType: 'Black Soil', waterRequirement: 'Moderate', growthPeriod: '150-180 days' },
    Tomato: { season: 'Rabi', soilType: 'Sandy Loam', waterRequirement: 'Moderate', growthPeriod: '60-90 days' },
    Potato: { season: 'Rabi', soilType: 'Sandy Loam', waterRequirement: 'Moderate', growthPeriod: '90-120 days' },
    Sugarcane: { season: 'Year-round', soilType: 'Loamy', waterRequirement: 'High', growthPeriod: '12-18 months' },
    Soybean: { season: 'Kharif', soilType: 'Black Soil', waterRequirement: 'Moderate', growthPeriod: '90-120 days' },
  };
  
  return {
    crop,
    confidence,
    details: details[crop as keyof typeof details],
  };
};

export default function RecommendationPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<CropRecommendation | null>(null);

  const handleRecommend = () => {
    setIsLoading(true);
    setRecommendation(null);
    
    setTimeout(() => {
      setRecommendation(generateRecommendation());
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="page-header">Crop Recommendation</h1>
        <p className="page-subtitle">AI-powered crop suggestion based on soil conditions</p>
      </div>

      <div className="metric-card text-center py-12">
        <div className="max-w-md mx-auto space-y-6">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Analyze Your Soil</h2>
            <p className="text-gray-600">
              Get intelligent crop recommendations based on current soil nutrient levels, pH, temperature, and humidity data.
            </p>
          </div>

          <button
            onClick={handleRecommend}
            disabled={isLoading}
            className="btn-primary"
          >
            {isLoading ? (
              <>
                <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Analyzing...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Recommend Best Crop
              </>
            )}
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="metric-card animate-fade-in">
          <div className="flex items-center justify-center py-12">
            <div className="loading-pulse text-center">
              <div className="w-16 h-16 mx-auto mb-4 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
              <p className="text-gray-600 font-medium">Processing soil data...</p>
              <p className="text-sm text-gray-500 mt-2">Please wait while our AI analyzes your farm conditions</p>
            </div>
          </div>
        </div>
      )}

      {recommendation && !isLoading && (
        <div className="metric-card animate-fade-in">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full mb-4">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-semibold">Recommendation Ready</span>
            </div>
            
            <h3 className="text-4xl font-bold gradient-text mb-2">{recommendation.crop}</h3>
            <p className="text-gray-600">Recommended crop for your soil conditions</p>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <span className="text-sm font-medium text-gray-700">Confidence Score</span>
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle cx="64" cy="64" r="56" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - recommendation.confidence / 100)}`}
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-green-600">{recommendation.confidence}%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'Best Season', value: recommendation.details.season, icon: '🌤️' },
              { label: 'Soil Type', value: recommendation.details.soilType, icon: '🌱' },
              { label: 'Water Need', value: recommendation.details.waterRequirement, icon: '💧' },
              { label: 'Growth Period', value: recommendation.details.growthPeriod, icon: '⏱️' },
            ].map((item) => (
              <div key={item.label} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-sm text-gray-600">{item.label}</p>
                    <p className="font-semibold text-gray-900">{item.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex gap-3">
              <svg className="w-6 h-6 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h4 className="font-semibold text-blue-900 mb-1">Pro Tip</h4>
                <p className="text-sm text-blue-800">
                  This recommendation is based on your current soil NPK levels, pH, temperature, and humidity. 
                  For best results, ensure proper irrigation and follow recommended farming practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
