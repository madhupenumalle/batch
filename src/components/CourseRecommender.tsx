import React, { useState } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { BookOpen, Target, Lightbulb, Sparkles, GraduationCap, Briefcase, ChevronRight, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Recommendation {
  courseName: string;
  reason: string;
  careerOpportunities: string[];
}

export default function CourseRecommender({ darkMode }: { darkMode?: boolean }) {
  const [subjects, setSubjects] = useState('');
  const [interests, setInterests] = useState('');
  const [goals, setGoals] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Recommendation[] | null>(null);
  const [error, setError] = useState('');

  const handleGetRecommendations = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjects || !interests || !goals) {
      setError('Please fill in all fields to get the best recommendations.');
      return;
    }

    setLoading(true);
    setError('');
    setRecommendations(null);

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are an expert academic counselor. Based on the following student profile, recommend the top 3 most suitable engineering courses (e.g., Computer Science, Mechanical, Electronics, etc.).
        
        Favorite Subjects: ${subjects}
        Interests & Hobbies: ${interests}
        Career Goals: ${goals}
        
        Provide the response as a JSON array of objects, where each object has 'courseName', 'reason' (explaining why it fits their profile), and 'careerOpportunities' (an array of 3 specific job roles).`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                courseName: { type: Type.STRING, description: 'The name of the engineering course' },
                reason: { type: Type.STRING, description: 'Why this course is a good fit' },
                careerOpportunities: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'List of 3 specific job roles'
                }
              },
              required: ['courseName', 'reason', 'careerOpportunities']
            }
          }
        }
      });

      if (response.text) {
        const data = JSON.parse(response.text) as Recommendation[];
        setRecommendations(data);
      } else {
        throw new Error('No response received from the AI.');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred while fetching recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`flex flex-col h-full overflow-y-auto ${darkMode ? 'bg-slate-900 text-slate-200' : 'bg-slate-50 text-slate-900'}`}>
      <div className={`p-6 border-b ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
        <h1 className="text-2xl font-bold mb-2">Course Recommender</h1>
        <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          Tell us about your interests, strengths, and goals. Our AI counselor will analyze your profile and recommend the best engineering courses for your future.
        </p>
      </div>

      <div className="flex-1 p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          {/* Input Form */}
          <div className={`lg:col-span-5 rounded-2xl shadow-sm border p-6 sm:p-8 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
            <form onSubmit={handleGetRecommendations} className="space-y-6">
              <div>
                <label htmlFor="subjects" className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                  <BookOpen className="w-4 h-4 text-indigo-500" />
                  Favorite Subjects
                </label>
                <textarea
                  id="subjects"
                  rows={3}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all resize-none placeholder:text-slate-400"
                  placeholder="e.g., Mathematics, Physics, Computer Science..."
                  value={subjects}
                  onChange={(e) => setSubjects(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="interests" className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  Interests & Hobbies
                </label>
                <textarea
                  id="interests"
                  rows={3}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all resize-none placeholder:text-slate-400"
                  placeholder="e.g., Coding, building robots, designing graphics, solving puzzles..."
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="goals" className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                  <Target className="w-4 h-4 text-emerald-500" />
                  Career Goals
                </label>
                <textarea
                  id="goals"
                  rows={3}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all resize-none placeholder:text-slate-400"
                  placeholder="e.g., I want to be a software engineer, work in AI, or build sustainable energy solutions..."
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                />
              </div>

              {error && (
                <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm border border-red-100">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing Profile...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Get AI Recommendations
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Results Area */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!recommendations && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 bg-slate-100/50 rounded-2xl border border-slate-200 border-dashed"
                >
                  <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Ready to discover your path?</h3>
                  <p className={`max-w-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Fill out your profile on the left and our AI will suggest the best engineering courses tailored just for you.
                  </p>
                </motion.div>
              )}

              {loading && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center p-8"
                >
                  <div className="relative w-20 h-20 mb-6">
                    <div className={`absolute inset-0 border-4 rounded-full ${darkMode ? 'border-indigo-900' : 'border-indigo-100'}`}></div>
                    <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                    <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-indigo-600 animate-pulse" />
                  </div>
                  <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>AI is analyzing your profile...</h3>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Matching your interests with engineering disciplines.</p>
                </motion.div>
              )}

              {recommendations && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <h3 className={`text-xl font-bold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    <Target className="w-6 h-6 text-indigo-600" />
                    Your Top Recommendations
                  </h3>
                  
                  <div className="space-y-4">
                    {recommendations.map((rec, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`rounded-2xl p-6 shadow-sm border hover:shadow-md transition-shadow relative overflow-hidden ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}
                      >
                        <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
                        
                        <div className="flex items-start justify-between mb-3">
                          <h4 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{rec.courseName}</h4>
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${darkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-50 text-indigo-700'}`}>
                            #{index + 1}
                          </span>
                        </div>
                        
                        <p className={`text-sm leading-relaxed mb-5 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                          {rec.reason}
                        </p>
                        
                        <div>
                          <h5 className={`text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            <Briefcase className="w-3.5 h-3.5" />
                            Career Opportunities
                          </h5>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {rec.careerOpportunities.map((career, i) => (
                              <li key={i} className={`flex items-center gap-2 text-sm px-3 py-2 rounded-lg border ${darkMode ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-100 text-slate-700'}`}>
                                <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0" />
                                <span className="truncate" title={career}>{career}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
