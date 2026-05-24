import React, { useState } from 'react';
import { useStopwatch } from '../hooks/useStopwatch';
import { formatTime } from '../utils/formatTime';
import TimeDisplay from './TimeDisplay';
import ControlButtons from './ControlButtons';

/**
 * Stopwatch Component
 * Provides stopwatch functionality with start, pause, resume, reset, and lap recording
 */
export const Stopwatch = () => {
  const { time, isRunning, laps, start, pause, resume, reset, addLap, clearLaps } =
    useStopwatch();
  const [showLaps, setShowLaps] = useState(true);

  // Format display time
  const displayTime = formatTime(time);

  // Control buttons configuration
  const controlButtons = [
    {
      id: 'start',
      label: 'Start',
      icon: '▶',
      variant: 'success',
      onClick: start,
      disabled: isRunning,
      disabledReason: 'Stopwatch already running',
    },
    {
      id: 'pause',
      label: 'Pause',
      icon: '⏸',
      variant: 'warning',
      onClick: pause,
      disabled: !isRunning,
      disabledReason: 'Stopwatch not running',
    },
    {
      id: 'resume',
      label: 'Resume',
      icon: '▶',
      variant: 'success',
      onClick: resume,
      disabled: isRunning || time === 0,
      disabledReason: isRunning ? 'Already running' : 'Nothing to resume',
    },
    {
      id: 'lap',
      label: 'Lap',
      icon: '📍',
      variant: 'default',
      onClick: addLap,
      disabled: !isRunning,
      disabledReason: 'Stopwatch not running',
    },
    {
      id: 'reset',
      label: 'Reset',
      icon: '🔄',
      variant: 'danger',
      onClick: reset,
      disabled: time === 0 && laps.length === 0,
      disabledReason: 'Nothing to reset',
      secondary: true,
    },
    {
      id: 'clear-laps',
      label: 'Clear Laps',
      icon: '🗑',
      variant: 'secondary',
      onClick: clearLaps,
      disabled: laps.length === 0,
      disabledReason: 'No laps to clear',
      secondary: true,
    },
  ];

  // Separate buttons by type
  const primaryButtons = controlButtons.filter((btn) => !btn.secondary).map((btn) => ({
    ...btn,
    variant: btn.variant || 'default',
  }));

  const secondaryButtons = controlButtons.filter((btn) => btn.secondary).map((btn) => ({
    ...btn,
    variant: btn.variant || 'secondary',
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8 lg:p-10 xl:p-12">
      <div className="max-w-2xl lg:max-w-4xl xl:max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-2 lg:mb-4">⏱ Stopwatch</h1>
          <p className="text-gray-400 text-sm md:text-base lg:text-lg">
            Track your time accurately with lap records
          </p>
        </div>

        {/* Time Display */}
        <TimeDisplay time={displayTime} isRunning={isRunning} />

        {/* Control Buttons */}
        <div className="mb-8 lg:mb-12">
          <div className="flex flex-col gap-4 lg:gap-6">
            <ControlButtons buttons={primaryButtons} />
            {secondaryButtons.length > 0 && (
              <div className="mt-2">
                <ControlButtons buttons={secondaryButtons} />
              </div>
            )}
          </div>
        </div>

        {/* Laps Section */}
        {laps.length > 0 && (
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-6 md:p-8 lg:p-10 shadow-2xl animate-slide-up">
            {/* Toggle button */}
            <button
              onClick={() => setShowLaps(!showLaps)}
              className="w-full flex items-center justify-between mb-4 hover:opacity-80 transition-opacity"
            >
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
                📍 Lap Records ({laps.length})
              </h2>
              <span className="text-gray-400 text-2xl">
                {showLaps ? '▼' : '▶'}
              </span>
            </button>

            {/* Laps list */}
            {showLaps && (
              <div className="space-y-2 max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
                {/* Headers */}
                <div className="grid grid-cols-3 gap-4 mb-3 pb-3 border-b border-white/10 sticky top-0 bg-slate-800/50 px-2">
                  <span className="text-xs md:text-sm font-semibold text-gray-400 uppercase">
                    Lap
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-gray-400 uppercase text-right">
                    Lap Time
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-gray-400 uppercase text-right">
                    Total
                  </span>
                </div>

                {/* Lap items */}
                {laps.map((lap, index) => (
                  <div
                    key={lap.id}
                    className="grid grid-cols-3 gap-4 p-3 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 transition-colors"
                  >
                    <span className="text-sm md:text-base font-semibold text-blue-400">
                      #{lap.id}
                    </span>
                    <span className="text-sm md:text-base font-mono text-gray-300 text-right">
                      {formatTime(lap.lapTime)}
                    </span>
                    <span className="text-sm md:text-base font-mono text-gray-400 text-right">
                      {formatTime(lap.totalTime)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Empty state */}
        {laps.length === 0 && time > 0 && (
          <div className="text-center text-gray-500 text-sm md:text-base">
            💡 Press "Lap" while running to record lap times
          </div>
        )}
      </div>
    </div>
  );
};

export default Stopwatch;
