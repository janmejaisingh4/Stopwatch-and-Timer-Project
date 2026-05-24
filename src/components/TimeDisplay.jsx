import React from 'react';

/**
 * TimeDisplay Component
 * Displays formatted time with glassmorphism styling
 * @param {string} time - Formatted time string (HH:MM:SS:MS or HH:MM:SS)
 * @param {boolean} isFinished - Whether timer has finished (optional)
 * @param {boolean} isRunning - Whether timer/stopwatch is running (optional)
 */
export const TimeDisplay = ({ time, isFinished = false, isRunning = false }) => {
  return (
    <div className="relative w-full max-w-md lg:max-w-2xl xl:max-w-3xl mx-auto mb-12 lg:mb-16">
      {/* Glassmorphism card background */}
      <div
        className={`backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-8 md:p-12 lg:p-16 xl:p-20 shadow-2xl transition-all duration-300 ${
          isFinished ? 'animate-pulse bg-red-500/10 border-red-500/30' : ''
        }`}
      >
        {/* Time display */}
        <div
          className={`text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold font-mono text-center tracking-wider transition-all duration-300 ${
            isFinished
              ? 'text-red-400'
              : isRunning
              ? 'text-green-400 drop-shadow-lg'
              : 'text-blue-400'
          }`}
          style={{
            textShadow: isRunning
              ? '0 0 20px rgba(74, 222, 128, 0.5)'
              : isFinished
              ? '0 0 20px rgba(248, 113, 113, 0.5)'
              : '0 0 15px rgba(96, 165, 250, 0.3)',
          }}
        >
          {time}
        </div>

        {/* Status indicator */}
        {isRunning && (
          <div className="flex items-center justify-center mt-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-green-400 font-medium">Running</span>
            </div>
          </div>
        )}

        {isFinished && (
          <div className="flex items-center justify-center mt-4">
            <span className="text-sm text-red-400 font-bold animate-pulse">
              ⏱️ Time's Up!
            </span>
          </div>
        )}
      </div>

      {/* Decorative blur elements */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
};

export default TimeDisplay;
