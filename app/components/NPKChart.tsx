'use client';

import { useState } from 'react';

interface ChartData {
  name: string;
  N: number;
  P: number;
  K: number;
}

export default function NPKChart({ data }: { data: ChartData[] }) {
  const [mounted, setMounted] = useState(true);

  const maxValue = Math.max(...data.flatMap(d => [d.N, d.P, d.K]));

  return (
    <div className="metric-card animate-fade-in">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900">NPK Trend Analysis</h3>
        <p className="text-sm text-gray-600 mt-1">Real-time nutrient levels over time</p>
      </div>

      <div className="space-y-6">
        {data.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between text-sm font-medium text-gray-700">
              <span>{item.name}</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-blue-600 w-12">N</span>
                <div className="flex-1 h-8 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-end pr-3 text-white text-sm font-semibold transition-all duration-1000"
                    style={{ width: `${(item.N / maxValue) * 100}%` }}
                  >
                    {item.N}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-purple-600 w-12">P</span>
                <div className="flex-1 h-8 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-end pr-3 text-white text-sm font-semibold transition-all duration-1000"
                    style={{ width: `${(item.P / maxValue) * 100}%` }}
                  >
                    {item.P}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-orange-600 w-12">K</span>
                <div className="flex-1 h-8 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-end pr-3 text-white text-sm font-semibold transition-all duration-1000"
                    style={{ width: `${(item.K / maxValue) * 100}%` }}
                  >
                    {item.K}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
            <span className="text-gray-700 font-medium">Nitrogen (N)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full"></div>
            <span className="text-gray-700 font-medium">Phosphorus (P)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"></div>
            <span className="text-gray-700 font-medium">Potassium (K)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
