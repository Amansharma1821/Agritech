'use client';

import { useState } from 'react';

interface CropRequirement {
  crop: string;
  ideal: {
    nitrogen: { min: number; max: number };
    phosphorus: { min: number; max: number };
    potassium: { min: number; max: number };
    ph: { min: number; max: number };
  };
}

const cropRequirements: CropRequirement[] = [
  {
    crop: 'Rice',
    ideal: {
      nitrogen: { min: 80, max: 120 },
      phosphorus: { min: 40, max: 60 },
      potassium: { min: 40, max: 60 },
      ph: { min: 5.5, max: 6.5 },
    },
  },
  {
    crop: 'Wheat',
    ideal: {
      nitrogen: { min: 100, max: 150 },
      phosphorus: { min: 50, max: 70 },
      potassium: { min: 50, max: 70 },
      ph: { min: 6.0, max: 7.5 },
    },
  },
  {
    crop: 'Maize',
    ideal: {
      nitrogen: { min: 120, max: 180 },
      phosphorus: { min: 50, max: 80 },
      potassium: { min: 60, max: 90 },
      ph: { min: 5.8, max: 7.0 },
    },
  },
  {
    crop: 'Cotton',
    ideal: {
      nitrogen: { min: 60, max: 90 },
      phosphorus: { min: 30, max: 50 },
      potassium: { min: 50, max: 80 },
      ph: { min: 6.0, max: 7.5 },
    },
  },
  {
    crop: 'Tomato',
    ideal: {
      nitrogen: { min: 100, max: 140 },
      phosphorus: { min: 80, max: 120 },
      potassium: { min: 100, max: 150 },
      ph: { min: 6.0, max: 6.8 },
    },
  },
];

interface SoilData {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  ph: number;
}

const currentSoil: SoilData = {
  nitrogen: 65,
  phosphorus: 45,
  potassium: 55,
  ph: 6.2,
};

interface NutrientStatus {
  nutrient: string;
  current: number;
  ideal: string;
  status: 'Optimal' | 'Deficient' | 'Excess';
  adjustment: string;
  icon: string;
}

export default function AnalysisPage() {
  const [selectedCrop, setSelectedCrop] = useState('Rice');
  const [analysis, setAnalysis] = useState<NutrientStatus[]>([]);

  const analyzeNutrients = () => {
    const crop = cropRequirements.find(c => c.crop === selectedCrop);
    if (!crop) return;

    const results: NutrientStatus[] = [
      {
        nutrient: 'Nitrogen (N)',
        current: currentSoil.nitrogen,
        ideal: `${crop.ideal.nitrogen.min}-${crop.ideal.nitrogen.max} kg/ha`,
        status: currentSoil.nitrogen < crop.ideal.nitrogen.min ? 'Deficient' : 
                currentSoil.nitrogen > crop.ideal.nitrogen.max ? 'Excess' : 'Optimal',
        adjustment: currentSoil.nitrogen < crop.ideal.nitrogen.min 
          ? `Add ${crop.ideal.nitrogen.min - currentSoil.nitrogen} kg/ha Nitrogen`
          : currentSoil.nitrogen > crop.ideal.nitrogen.max
          ? `Reduce by ${currentSoil.nitrogen - crop.ideal.nitrogen.max} kg/ha`
          : 'No adjustment needed',
        icon: '🔵',
      },
      {
        nutrient: 'Phosphorus (P)',
        current: currentSoil.phosphorus,
        ideal: `${crop.ideal.phosphorus.min}-${crop.ideal.phosphorus.max} kg/ha`,
        status: currentSoil.phosphorus < crop.ideal.phosphorus.min ? 'Deficient' : 
                currentSoil.phosphorus > crop.ideal.phosphorus.max ? 'Excess' : 'Optimal',
        adjustment: currentSoil.phosphorus < crop.ideal.phosphorus.min 
          ? `Add ${crop.ideal.phosphorus.min - currentSoil.phosphorus} kg/ha Phosphorus`
          : currentSoil.phosphorus > crop.ideal.phosphorus.max
          ? `Reduce by ${currentSoil.phosphorus - crop.ideal.phosphorus.max} kg/ha`
          : 'No adjustment needed',
        icon: '🟣',
      },
      {
        nutrient: 'Potassium (K)',
        current: currentSoil.potassium,
        ideal: `${crop.ideal.potassium.min}-${crop.ideal.potassium.max} kg/ha`,
        status: currentSoil.potassium < crop.ideal.potassium.min ? 'Deficient' : 
                currentSoil.potassium > crop.ideal.potassium.max ? 'Excess' : 'Optimal',
        adjustment: currentSoil.potassium < crop.ideal.potassium.min 
          ? `Add ${crop.ideal.potassium.min - currentSoil.potassium} kg/ha Potassium`
          : currentSoil.potassium > crop.ideal.potassium.max
          ? `Reduce by ${currentSoil.potassium - crop.ideal.potassium.max} kg/ha`
          : 'No adjustment needed',
        icon: '🟠',
      },
      {
        nutrient: 'pH Level',
        current: currentSoil.ph,
        ideal: `${crop.ideal.ph.min}-${crop.ideal.ph.max}`,
        status: currentSoil.ph < crop.ideal.ph.min ? 'Deficient' : 
                currentSoil.ph > crop.ideal.ph.max ? 'Excess' : 'Optimal',
        adjustment: currentSoil.ph < crop.ideal.ph.min 
          ? `Add lime to increase pH by ${(crop.ideal.ph.min - currentSoil.ph).toFixed(1)}`
          : currentSoil.ph > crop.ideal.ph.max
          ? `Add sulfur to decrease pH by ${(currentSoil.ph - crop.ideal.ph.max).toFixed(1)}`
          : 'No adjustment needed',
        icon: '🟢',
      },
    ];

    setAnalysis(results);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="page-header">Crop Nutrient Analysis</h1>
        <p className="page-subtitle">Compare current soil levels with optimal crop requirements</p>
      </div>

      <div className="metric-card">
        <div className="max-w-2xl mx-auto space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Crop
            </label>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all outline-none text-gray-900 font-medium"
            >
              {cropRequirements.map((crop) => (
                <option key={crop.crop} value={crop.crop}>
                  {crop.crop}
                </option>
              ))}
            </select>
          </div>

          <button onClick={analyzeNutrients} className="btn-primary w-full">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Analyze Nutrient Gap
          </button>
        </div>
      </div>

      {analysis.length > 0 && (
        <div className="space-y-6 animate-fade-in">
          <div className="metric-card">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Analysis Results for <span className="gradient-text">{selectedCrop}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {analysis.map((item) => (
                <div
                  key={item.nutrient}
                  className="p-6 bg-gray-50 rounded-xl border-2 border-gray-100 hover:border-green-200 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{item.icon}</span>
                      <div>
                        <h4 className="font-bold text-gray-900">{item.nutrient}</h4>
                        <p className="text-sm text-gray-600">Current: {item.current}</p>
                      </div>
                    </div>
                    <span
                      className={`status-badge ${
                        item.status === 'Optimal'
                          ? 'status-optimal'
                          : item.status === 'Deficient'
                          ? 'status-deficient'
                          : 'status-excess'
                      }`}
                    >
                      {item.status === 'Optimal' && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                      {item.status === 'Deficient' && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      )}
                      {item.status === 'Excess' && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                      )}
                      {item.status}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 bg-white rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Ideal Range</p>
                      <p className="font-semibold text-gray-900">{item.ideal}</p>
                    </div>

                    <div className={`p-3 rounded-lg ${
                      item.status === 'Optimal' ? 'bg-green-50' :
                      item.status === 'Deficient' ? 'bg-red-50' : 'bg-orange-50'
                    }`}>
                      <p className="text-xs text-gray-600 mb-1">Recommendation</p>
                      <p className={`font-semibold ${
                        item.status === 'Optimal' ? 'text-green-700' :
                        item.status === 'Deficient' ? 'text-red-700' : 'text-orange-700'
                      }`}>
                        {item.adjustment}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="metric-card bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
              </div>
              <div>
                <h4 className="font-bold text-green-900 mb-2">💡 Expert Recommendations</h4>
                <ul className="space-y-2 text-sm text-green-800">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">•</span>
                    <span>Apply fertilizers in split doses for better nutrient absorption</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">•</span>
                    <span>Conduct soil testing every 6 months for accurate monitoring</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">•</span>
                    <span>Use organic matter to improve soil structure and nutrient retention</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">•</span>
                    <span>Maintain proper irrigation to prevent nutrient leaching</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
