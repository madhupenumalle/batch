import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Send, Bot, User, Loader2, GraduationCap, BookOpen, Laptop, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { College } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function Chatbot({ darkMode }: { darkMode: boolean }) {
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [colleges, setColleges] = useState<College[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/api/colleges')
      .then(res => res.json())
      .then(data => setColleges(data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const collegeData = JSON.stringify(colleges, null, 2);
      const systemInstruction = `You are an AI College Assistant. You help students find engineering colleges.
      You MUST use the following database of colleges to answer questions. 
      If a user asks about a college in this list, provide its details including the official website link.
      If they ask about a college NOT in this list, politely inform them that your records are currently limited to the colleges in your database.
      
      College Database:
      ${collegeData}`;

      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction,
        }
      });

      // Send previous context
      for (const msg of messages) {
        await chat.sendMessage({ message: msg.text });
      }

      const response = await chat.sendMessage({ message: userMsg });
      
      setMessages(prev => [...prev, { role: 'model', text: response.text || 'Sorry, I could not process that.' }]);
    } catch (err: any) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', text: `Error: ${err.message || 'Failed to connect to AI.'}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`flex flex-col h-full ${darkMode ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-900'}`}>
      <div className={`p-6 border-b ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
        <h1 className="text-2xl font-bold">AI College Assistant</h1>
        <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Ask me about colleges, courses, fees, and placements.</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.length === 0 && (
          <div className="flex-1 flex items-center justify-center h-full py-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col items-center justify-center text-center px-4 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}
            >
              <div className="relative w-48 h-48 mb-8">
                {/* Central Bot */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute inset-0 flex items-center justify-center z-10"
                >
                  <div className="w-24 h-24 bg-gradient-to-tr from-indigo-500 to-violet-500 rounded-3xl shadow-xl flex items-center justify-center transform rotate-3">
                    <Bot className="w-12 h-12 text-white transform -rotate-3" />
                  </div>
                </motion.div>

                {/* Floating Icons */}
                <motion.div
                  animate={{ y: [0, 15, 0], x: [0, 10, 0], rotate: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
                  className="absolute top-0 left-0 bg-blue-100 dark:bg-blue-900/50 p-3 rounded-2xl shadow-lg"
                >
                  <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -15, 0], x: [0, -10, 0], rotate: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-4 right-0 bg-emerald-100 dark:bg-emerald-900/50 p-3 rounded-2xl shadow-lg"
                >
                  <BookOpen className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </motion.div>

                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="absolute top-1/2 -right-4 bg-amber-100 dark:bg-amber-900/50 p-2 rounded-full shadow-lg"
                >
                  <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </motion.div>
                
                <motion.div
                  animate={{ y: [0, 10, 0], rotate: [0, -15, 0] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1.5 }}
                  className="absolute top-4 right-4 bg-pink-100 dark:bg-pink-900/50 p-2.5 rounded-xl shadow-lg"
                >
                  <Laptop className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                </motion.div>
              </div>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={`text-3xl font-extrabold mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}
              >
                Your AI College Guide
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg max-w-md mx-auto leading-relaxed"
              >
                Ask me about engineering colleges, courses, fees, and placements. I'm here to help you find the perfect fit!
              </motion.p>
            </motion.div>
          </div>
        )}
        
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'model' && (
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${darkMode ? 'bg-slate-800' : 'bg-indigo-100'}`}>
                <Bot className="w-5 h-5 text-indigo-600" />
              </div>
            )}
            <div className={`max-w-[80%] rounded-2xl px-5 py-3 ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : `${darkMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-800'} rounded-tl-none`
            }`}>
              <div className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</div>
            </div>
            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-white" />
              </div>
            )}
          </div>
        ))}
        
        {loading && (
          <div className="flex gap-4 justify-start">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${darkMode ? 'bg-slate-800' : 'bg-indigo-100'}`}>
              <Bot className="w-5 h-5 text-indigo-600" />
            </div>
            <div className={`rounded-2xl px-5 py-3 rounded-tl-none flex items-center gap-2 ${darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">Thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className={`p-4 border-t ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
        <form onSubmit={handleSend} className="max-w-4xl mx-auto relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about colleges..."
            className={`w-full rounded-full pl-6 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
              darkMode 
                ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' 
                : 'bg-white border-slate-300 border text-slate-900 placeholder-slate-400 shadow-sm'
            }`}
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition-colors disabled:opacity-50"
          >
            <Send className="w-5 h-5 ml-1" />
          </button>
        </form>
      </div>
    </div>
  );
}
