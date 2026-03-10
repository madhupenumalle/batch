import React, { useEffect, useState } from 'react';
import { Search, MapPin, BookOpen, DollarSign, Award, ExternalLink } from 'lucide-react';
import { College } from '../types';

export default function CollegeSearch({ darkMode }: { darkMode: boolean }) {
  const [colleges, setColleges] = useState<College[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/colleges')
      .then(res => res.json())
      .then(data => setColleges(data))
      .catch(err => console.error(err));
  }, []);

  const filtered = colleges.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.location.toLowerCase().includes(search.toLowerCase()) ||
    c.district.toLowerCase().includes(search.toLowerCase()) ||
    c.courses.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`flex flex-col h-full ${darkMode ? 'bg-slate-900 text-slate-200' : 'bg-slate-50 text-slate-900'}`}>
      <div className={`p-6 border-b ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
        <h1 className="text-2xl font-bold mb-2">Search Colleges</h1>
        <div className="relative max-w-2xl">
          <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`} />
          <input
            type="text"
            placeholder="Search by name, location, district, or course..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
              darkMode 
                ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' 
                : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
            }`}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(college => (
            <div key={college.id} className={`rounded-2xl border p-6 flex flex-col transition-all hover:-translate-y-1 hover:shadow-lg ${
              darkMode ? 'bg-slate-800 border-slate-700 hover:border-indigo-500/50' : 'bg-white border-slate-200 hover:border-indigo-200 shadow-sm'
            }`}>
              <h3 className="text-lg font-bold mb-2 text-indigo-600 dark:text-indigo-400">{college.name}</h3>
              
              <div className="space-y-3 mb-6 flex-1">
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className={`w-4 h-4 mt-0.5 shrink-0 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} />
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{college.location}, {college.district}</span>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <BookOpen className={`w-4 h-4 mt-0.5 shrink-0 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} />
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{college.courses}</span>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <DollarSign className={`w-4 h-4 mt-0.5 shrink-0 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} />
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{college.fees}</span>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <Award className={`w-4 h-4 mt-0.5 shrink-0 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} />
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Placement: {college.placement_rate}</span>
                </div>
              </div>

              {college.website && (
                <div className={`mt-auto pt-4 border-t ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                  <a 
                    href={college.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      darkMode 
                        ? 'bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20' 
                        : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                    }`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit Official Website
                  </a>
                  <p className="text-xs text-center mt-2 opacity-60 truncate px-2" title={college.website}>
                    {college.website}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {filtered.length === 0 && (
          <div className={`text-center py-12 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
            <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No colleges found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
