import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { College } from '../types';
import { ExternalLink, Navigation } from 'lucide-react';

// Fix Leaflet icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function MapBounds({ colleges }: { colleges: College[] }) {
  const map = useMap();
  useEffect(() => {
    if (colleges.length > 0) {
      const bounds = L.latLngBounds(colleges.map(c => [c.latitude, c.longitude]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [colleges, map]);
  return null;
}

export default function CollegeMap({ darkMode }: { darkMode: boolean }) {
  const [colleges, setColleges] = useState<College[]>([]);

  useEffect(() => {
    fetch('/api/colleges')
      .then(res => res.json())
      .then(data => setColleges(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className={`flex flex-col h-full ${darkMode ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-900'}`}>
      <div className={`p-6 border-b ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
        <h1 className="text-2xl font-bold">College Map</h1>
        <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Explore engineering colleges in Konaseema and beyond.</p>
      </div>
      
      <div className="flex-1 relative z-0">
        <MapContainer 
          center={[16.5787, 82.0061]} 
          zoom={10} 
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url={darkMode 
              ? "https://cartodb-basemaps-{s}.global.ssl.fastly.net/dark_all/{z}/{x}/{y}.png"
              : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            }
          />
          <MapBounds colleges={colleges} />
          
          {colleges.map(college => (
            <Marker key={college.id} position={[college.latitude, college.longitude]}>
              <Popup className={darkMode ? 'dark-popup' : ''}>
                <div className="p-2 min-w-[200px]">
                  <h3 className="font-bold text-lg text-indigo-600 mb-1">{college.name}</h3>
                  <p className="text-sm text-slate-600 mb-2 flex items-center gap-1">
                    <Navigation className="w-3 h-3" /> {college.location}, {college.district}
                  </p>
                  
                  <div className="space-y-1.5 text-sm mt-3 border-t pt-2">
                    <p><span className="font-semibold text-slate-700">Courses:</span> {college.courses}</p>
                    <p><span className="font-semibold text-slate-700">Fees:</span> {college.fees}</p>
                    <p><span className="font-semibold text-slate-700">Placement:</span> {college.placement_rate}</p>
                  </div>
                  
                  {college.website && (
                    <div className={`mt-4 pt-3 border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                      <a 
                        href={college.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white py-2.5 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Visit Official Website
                      </a>
                    </div>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
