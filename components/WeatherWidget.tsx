import React, { useState } from 'react';
import { CloudRain, Wind, Droplets, MapPin, Thermometer, Cloud, ArrowLeft } from 'lucide-react';
import { WeatherData, Language } from '../types';
import { TRANSLATIONS, toBanglaDigits } from '../utils/translations';
import { motion, AnimatePresence } from 'framer-motion';

interface WeatherWidgetProps {
  data: WeatherData;
  lang: Language;
  onLocationChange: (loc: string) => void;
  availableLocations: string[];
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ data, lang, onLocationChange, availableLocations }) => {
  const t = TRANSLATIONS[lang];
  const [selectedMetric, setSelectedMetric] = useState<'temp' | 'humidity' | 'rain' | null>(null);

  const renderValue = (val: number) => lang === 'bn' ? toBanglaDigits(val) : val;

  // Expanded View
  if (selectedMetric) {
    const titles = { temp: t.temp, humidity: t.humidity, rain: t.rain };
    const units = { temp: "°C", humidity: "%", rain: "%" };
    const colors = { temp: "bg-red-500", humidity: "bg-blue-500", rain: "bg-gray-600" };
    const days = Array.from({length: 7}, (_, i) => { 
        const d = new Date(); 
        d.setDate(d.getDate() + i); 
        return d.toLocaleDateString('en-US', { weekday: 'short' }); 
    });
    
    // Simulate varied forecast data based on metric
    const forecastData = data.forecast.map((val: number) => { 
      let visualVal = val; 
      if (selectedMetric === 'rain') visualVal = Math.max(0, Math.min(100, data.rain + (Math.random() * 20 - 10))); 
      if (selectedMetric === 'humidity') visualVal = Math.max(0, Math.min(100, data.humidity + (Math.random() * 10 - 5))); 
      return Math.floor(visualVal); 
    });

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-4 shadow-lg mb-6 border border-gray-100"
        >
            <button onClick={() => setSelectedMetric(null)} className="flex items-center gap-2 text-gray-600 mb-4 font-bold text-sm hover:bg-gray-50 p-2 rounded-lg">
                <ArrowLeft size={16} /> {t.back}
            </button>
            <h2 className="text-2xl font-bold text-harvest-800 mb-1">{titles[selectedMetric]}</h2>
            <p className="text-gray-500 mb-6 flex items-center gap-2 text-xs">
                 <MapPin size={12}/> {t[data.location] || data.location} • {t.next_7_days}
            </p>
            <div className="space-y-3">
                {days.map((day, i) => (
                    <motion.div 
                        initial={{ x: -10, opacity: 0 }} 
                        animate={{ x: 0, opacity: 1 }} 
                        transition={{ delay: i * 0.05 }} 
                        key={i} 
                        className="bg-gray-50 p-3 rounded-xl flex items-center gap-4"
                    >
                        <span className="w-12 font-bold text-gray-400 text-sm">{day}</span>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }} 
                                animate={{ width: `${forecastData[i]}%` }} 
                                className={`h-full ${colors[selectedMetric]}`}
                            />
                        </div>
                        <span className="w-12 font-bold text-right text-sm">
                            {renderValue(forecastData[i])}{units[selectedMetric]}
                        </span>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
  }

  // Condensed Widget
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-gray-700 flex items-center gap-2 text-sm">
            <Cloud size={18} className="text-blue-500"/> {t.weather}
        </h3>
        <div className="relative group">
          <span className="font-bold text-gray-500 bg-gray-50 px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer hover:bg-gray-100 transition-colors">
            <MapPin size={12}/> {t[data.location] || data.location}
          </span>
          <select 
            value={data.location} 
            onChange={(e) => onLocationChange(e.target.value)} 
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
          >
            {availableLocations.map(div => <option key={div} value={div}>{t[div] || div}</option>)}
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-3">
        <button onClick={() => setSelectedMetric('temp')} className="text-left bg-red-50 p-3 rounded-xl hover:bg-red-100 transition active:scale-95">
            <div className="flex items-center gap-1 text-red-500 mb-1 text-xs font-bold"><Thermometer size={14} /> {t.temp}</div>
            <p className="text-lg font-bold text-gray-800">{renderValue(data.temp)}°C</p>
        </button>
        <button onClick={() => setSelectedMetric('humidity')} className="text-left bg-blue-50 p-3 rounded-xl hover:bg-blue-100 transition active:scale-95">
            <div className="flex items-center gap-1 text-blue-500 mb-1 text-xs font-bold"><Droplets size={14} /> {t.humidity}</div>
            <p className="text-lg font-bold text-gray-800">{renderValue(data.humidity)}%</p>
        </button>
        <button onClick={() => setSelectedMetric('rain')} className="text-left bg-gray-100 p-3 rounded-xl hover:bg-gray-200 transition active:scale-95">
            <div className="flex items-center gap-1 text-gray-600 mb-1 text-xs font-bold"><CloudRain size={14} /> {t.rain}</div>
            <p className="text-lg font-bold text-gray-800">{renderValue(data.rain)}%</p>
        </button>
      </div>
    </div>
  );
};