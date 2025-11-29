import React, { useEffect, useRef } from 'react';
import { TRANSLATIONS, toBanglaDigits } from '../utils/translations';
import { Language } from '../types';

interface MapComponentProps {
    location: { lat: number; lng: number; name: string };
    lang: Language;
}

export const MapComponent: React.FC<MapComponentProps> = ({ location, lang }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Load Leaflet from window
    const L = window.L;
    if (!L) return;

    // Cleanup previous map
    if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current).setView([location.lat, location.lng], 13);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Custom Marker Icons
    const getIcon = (colorClass: string) => L.divIcon({
        className: 'custom-div-icon',
        html: `<div class="w-4 h-4 rounded-full border-2 border-white shadow-md ${colorClass}"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8]
    });

    // User Marker
    L.marker([location.lat, location.lng], {
        icon: getIcon('bg-blue-600')
    }).addTo(map).bindPopup(`<div class="font-sans font-bold text-blue-700">Your Farm</div>`).openPopup();

    // Mock Neighbors / Risk Zones
    const crops = ["Rice", "Potato", "Tomato", "Chili"];
    for (let i = 0; i < 15; i++) {
        const latOffset = (Math.random() - 0.5) * 0.04;
        const lngOffset = (Math.random() - 0.5) * 0.04;
        const risk = Math.random() > 0.6 ? 'High' : (Math.random() > 0.3 ? 'Medium' : 'Low');
        const color = risk === 'High' ? 'bg-red-600' : (risk === 'Medium' ? 'bg-yellow-500' : 'bg-green-600');
        const crop = crops[Math.floor(Math.random() * crops.length)];
        
        const riskLabel = risk === 'High' ? t.risk_high : (risk === 'Medium' ? t.risk_medium : t.risk_low);
        const timeAgo = lang === 'bn' ? toBanglaDigits(Math.floor(Math.random() * 59) + 1) : Math.floor(Math.random() * 59) + 1;

        const popupContent = `
          <div class="font-sans p-1 min-w-[120px]">
            <p class="text-xs text-gray-500 font-bold mb-1">${t.crop_type}: <span class="text-gray-800">${crop}</span></p>
            <p class="text-sm font-bold mb-1">${t.risk_level}: <span class="${risk === 'High' ? 'text-red-600' : (risk === 'Medium' ? 'text-yellow-600' : 'text-green-600')}">${riskLabel}</span></p>
            <p class="text-[10px] text-gray-400 text-right">${t.last_update}: ${timeAgo} m ago</p>
          </div>
        `;

        L.marker([location.lat + latOffset, location.lng + lngOffset], {
            icon: getIcon(color)
        }).addTo(map).bindPopup(popupContent);
    }

    mapInstanceRef.current = map;

    // Fix map rendering issues by invalidating size after mount
    setTimeout(() => {
        map.invalidateSize();
    }, 250);

    return () => {
        if (mapInstanceRef.current) {
            mapInstanceRef.current.remove();
            mapInstanceRef.current = null;
        }
    };
  }, [location, lang]);

  return (
    <div className="relative w-full h-full flex flex-col">
       <div ref={mapContainerRef} className="absolute inset-0 z-0 bg-gray-100" />
       
       {/* Map Overlay Legend */}
       <div className="absolute bottom-6 left-4 right-4 bg-white/95 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-gray-200 z-[400]">
            <h4 className="font-bold text-gray-700 text-xs mb-2 border-b pb-1 flex justify-between">
              <span>{t.risk_level}</span>
              <span className="text-gray-400 font-normal">{t.crop_type}</span>
            </h4>
            <div className="flex justify-between items-center text-xs font-bold">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 border border-white shadow"></div>
                <span className="text-gray-600">{t.risk_low}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500 border border-white shadow"></div>
                <span className="text-gray-600">{t.risk_medium}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-600 border border-white shadow"></div>
                <span className="text-gray-600">{t.risk_high}</span>
              </div>
            </div>
          </div>
    </div>
  );
};