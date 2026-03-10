import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router';
import { GraduationCap, MessageSquare, Map, Search, LogOut, Moon, Sun, Sparkles } from 'lucide-react';
import Chatbot from '../components/Chatbot';
import CollegeMap from '../components/CollegeMap';
import CollegeSearch from '../components/CollegeSearch';
import CourseRecommender from '../components/CourseRecommender';

export default function Dashboard({ setAuth }: { setAuth: (auth: boolean) => void }) {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState<{username: string, role: string} | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuth(false);
    navigate('/login');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const navItems = [
    { path: '/dashboard', label: 'AI Chat', icon: MessageSquare },
    { path: '/dashboard/map', label: 'College Map', icon: Map },
    { path: '/dashboard/search', label: 'Search', icon: Search },
    { path: '/dashboard/recommender', label: 'Course Recommender', icon: Sparkles },
  ];

  return (
    <div className={`flex h-screen ${darkMode ? 'dark bg-slate-900' : 'bg-slate-50'}`}>
      {/* Sidebar */}
      <div className={`w-64 flex-shrink-0 border-r ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'} flex flex-col`}>
        <div className={`h-16 flex items-center justify-between px-6 border-b ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-900'}`}>AI Guide</span>
          </div>
          <button onClick={toggleDarkMode} className={`p-1.5 rounded-lg ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}>
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path === '/dashboard' && location.pathname === '/dashboard/');
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400' 
                    : `${darkMode ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : ''}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={`p-4 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
          <div className={`px-3 py-2 mb-2 text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            {user?.username}
          </div>
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10`}
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`flex-1 overflow-hidden flex flex-col ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
        <Routes>
          <Route path="/" element={<Chatbot darkMode={darkMode} />} />
          <Route path="/map" element={<CollegeMap darkMode={darkMode} />} />
          <Route path="/search" element={<CollegeSearch darkMode={darkMode} />} />
          <Route path="/recommender" element={<CourseRecommender darkMode={darkMode} />} />
        </Routes>
      </div>
    </div>
  );
}
