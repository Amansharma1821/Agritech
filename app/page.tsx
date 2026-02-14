'use client';

import { useState } from 'react';
import MetricCard, { generateRandomData, type SoilData } from './components/MetricCard';
import NPKChart from './components/NPKChart';

export default function Home() {
  const [soilData, setSoilData] = useState<SoilData>(generateRandomData());
  const [chartData, setChartData] = useState([
    { name: 'Reading 1', N: 45, P: 32, K: 38 },
    { name: 'Reading 2', N: 52, P: 38, K: 42 },
    { name: 'Reading 3', N: soilData.nitrogen, P: soilData.phosphorus, K: soilData.potassium },
  ]);

  const handleRefresh = () => {
    const newData = generateRandomData();
    setSoilData(newData);
    
    // Update chart with new reading
    setChartData(prev => [
      prev[1],
      prev[2],
      { name: `Reading ${Date.now() % 100}`, N: newData.nitrogen, P: newData.phosphorus, K: newData.potassium },
    ]);
  };

  return (
    <div className="space-y-8">
      <MetricCard data={soilData} onRefresh={handleRefresh} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NPKChart data={chartData} />
        
        <div className="metric-card animate-fade-in">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-900">System Status</h3>
            <p className="text-sm text-gray-600 mt-1">IoT sensor connectivity</p>
          </div>
          
          <div className="space-y-4">
            {[
              { sensor: 'NPK Sensor', status: 'Active', health: 98 },
              { sensor: 'pH Sensor', status: 'Active', health: 95 },
              { sensor: 'Temperature Sensor', status: 'Active', health: 100 },
              { sensor: 'Humidity Sensor', status: 'Active', health: 92 },
            ].map((item) => (
              <div key={item.sensor} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <div>
                    <p className="font-semibold text-gray-900">{item.sensor}</p>
                    <p className="text-sm text-gray-600">{item.status}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600">{item.health}%</p>
                  <p className="text-xs text-gray-500">Health</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
