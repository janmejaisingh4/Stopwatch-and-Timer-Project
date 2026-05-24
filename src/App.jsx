import React, { useState } from 'react';
import Stopwatch from './components/Stopwatch';
import Timer from './components/Timer';

/**
 * App Component
 * Main application component with tabbed interface for Stopwatch and Timer
 */
function App() {
  const [activeTab, setActiveTab] = useState('stopwatch');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Tab Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/20 border-b border-white/10">
        <div className="w-full px-2 sm:px-4">
          <div className="flex gap-1 sm:gap-2 md:gap-4 p-2 sm:p-3 md:p-4 justify-center flex-wrap">
            {/* Stopwatch Tab */}
            <button
              onClick={() => setActiveTab('stopwatch')}
              className={`
                px-3 sm:px-4 md:px-8 py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm md:text-base lg:text-lg
                transition-all duration-300 transform hover:scale-105 whitespace-nowrap
                ${
                  activeTab === 'stopwatch'
                    ? 'bg-gradient-to-r from-blue-500/30 to-cyan-500/30 text-blue-300 border-2 border-blue-500/50 shadow-lg shadow-blue-500/30'
                    : 'bg-white/5 text-gray-400 border-2 border-white/10 hover:bg-white/10 hover:text-gray-300'
                }
              `}
            >
              ⏱ <span className="hidden sm:inline">Stopwatch</span>
            </button>

            {/* Timer Tab */}
            <button
              onClick={() => setActiveTab('timer')}
              className={`
                px-3 sm:px-4 md:px-8 py-2 sm:py-3 md:py-4 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm md:text-base lg:text-lg
                transition-all duration-300 transform hover:scale-105 whitespace-nowrap
                ${
                  activeTab === 'timer'
                    ? 'bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-purple-300 border-2 border-purple-500/50 shadow-lg shadow-purple-500/30'
                    : 'bg-white/5 text-gray-400 border-2 border-white/10 hover:bg-white/10 hover:text-gray-300'
                }
              `}
            >
              ⏰ <span className="hidden sm:inline">Timer</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Tab Content */}
      <div className="transition-all duration-300">
        {activeTab === 'stopwatch' && <Stopwatch />}
        {activeTab === 'timer' && <Timer />}
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/30 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-6 md:py-8 text-center text-gray-400 text-xs md:text-sm">
          <p>⏱ Stopwatch & Timer App • Built with React + Tailwind CSS</p>
          <p className="mt-2 text-gray-500">
            Accurate timing for all your needs • No ads • Fully responsive
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
