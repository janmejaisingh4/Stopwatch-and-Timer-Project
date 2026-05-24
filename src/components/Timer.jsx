import React, { useState, useEffect } from 'react';
import { useTimer } from '../hooks/useTimer';
import { formatTimeFromComponents } from '../utils/formatTime';
import TimeDisplay from './TimeDisplay';
import ControlButtons from './ControlButtons';

/**
 * Timer Component
 * Provides countdown timer functionality with custom input and notifications
 */
export const Timer = () => {
  const {
    hours,
    minutes,
    seconds,
    remainingTime,
    isRunning,
    isFinished,
    setTime,
    start,
    pause,
    resume,
    reset,
    clear,
    requestNotificationPermission,
  } = useTimer();

  const [inputHours, setInputHours] = useState(0);
  const [inputMinutes, setInputMinutes] = useState(0);
  const [inputSeconds, setInputSeconds] = useState(0);
  const [error, setError] = useState('');
  const [notificationEnabled, setNotificationEnabled] = useState(false);

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window) {
      requestNotificationPermission();
      setNotificationEnabled(Notification.permission === 'granted');
    }
  }, [requestNotificationPermission]);

  // Validate and set time
  const handleSetTime = () => {
    setError('');

    const h = parseInt(inputHours, 10) || 0;
    const m = parseInt(inputMinutes, 10) || 0;
    const s = parseInt(inputSeconds, 10) || 0;

    // Validation
    if (h < 0 || h > 99) {
      setError('Hours must be between 0 and 99');
      return;
    }
    if (m < 0 || m > 59) {
      setError('Minutes must be between 0 and 59');
      return;
    }
    if (s < 0 || s > 59) {
      setError('Seconds must be between 0 and 59');
      return;
    }
    if (h === 0 && m === 0 && s === 0) {
      setError('Please set a time greater than 0');
      return;
    }

    setTime(h, m, s);
    setError('');
  };

  // Format display time
  const displayTime =
    remainingTime > 0
      ? formatTimeFromComponents(
          Math.floor(remainingTime / 3600000),
          Math.floor((remainingTime % 3600000) / 60000),
          Math.floor((remainingTime % 60000) / 1000)
        )
      : formatTimeFromComponents(hours, minutes, seconds);

  // Control buttons configuration
  const controlButtons = [
    {
      id: 'start',
      label: 'Start',
      icon: '▶',
      variant: 'success',
      onClick: start,
      disabled: isRunning || remainingTime === 0,
      disabledReason: isRunning ? 'Already running' : 'Set time first',
    },
    {
      id: 'pause',
      label: 'Pause',
      icon: '⏸',
      variant: 'warning',
      onClick: pause,
      disabled: !isRunning,
      disabledReason: 'Timer not running',
    },
    {
      id: 'resume',
      label: 'Resume',
      icon: '▶',
      variant: 'success',
      onClick: resume,
      disabled: isRunning || remainingTime === 0,
      disabledReason: isRunning ? 'Already running' : 'Nothing to resume',
    },
    {
      id: 'reset',
      label: 'Reset',
      icon: '🔄',
      variant: 'danger',
      onClick: reset,
      disabled: remainingTime === 0 || !isFinished ? false : true,
      disabledReason: 'Nothing to reset',
      secondary: true,
    },
    {
      id: 'clear',
      label: 'Clear',
      icon: '🗑',
      variant: 'secondary',
      onClick: clear,
      disabled: remainingTime === 0 && !isFinished,
      disabledReason: 'Nothing to clear',
      secondary: true,
    },
  ];

  const primaryButtons = controlButtons.filter((btn) => !btn.secondary);
  const secondaryButtons = controlButtons.filter((btn) => btn.secondary);

  const canSetTime = !isRunning;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8 lg:p-10 xl:p-12">
      <div className="max-w-2xl lg:max-w-4xl xl:max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-2 lg:mb-4">⏱ Timer</h1>
          <p className="text-gray-400 text-sm md:text-base lg:text-lg">
            Set a countdown and track your time
          </p>
        </div>

        {/* Time Input Section */}
        {remainingTime === 0 && !isFinished && (
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-6 md:p-8 lg:p-10 shadow-2xl mb-8 lg:mb-12 animate-slide-up">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-6 lg:mb-8">Set Time</h2>

            {/* Input fields */}
            <div className="grid grid-cols-3 gap-3 md:gap-4 lg:gap-6 mb-6 lg:mb-8">
              {/* Hours */}
              <div className="flex flex-col">
                <label className="text-xs md:text-sm lg:text-base text-gray-400 font-semibold mb-2 uppercase">
                  Hours
                </label>
                <input
                  type="number"
                  min="0"
                  max="99"
                  value={inputHours}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10) || 0;
                    setInputHours(Math.min(99, Math.max(0, val)));
                  }}
                  disabled={!canSetTime}
                  className="w-full px-4 lg:px-6 py-3 lg:py-4 rounded-lg bg-white/5 border border-white/20 text-white text-center text-lg lg:text-xl font-semibold focus:outline-none focus:border-blue-400 focus:bg-white/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              {/* Minutes */}
              <div className="flex flex-col">
                <label className="text-xs md:text-sm lg:text-base text-gray-400 font-semibold mb-2 uppercase">
                  Minutes
                </label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={inputMinutes}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10) || 0;
                    setInputMinutes(Math.min(59, Math.max(0, val)));
                  }}
                  disabled={!canSetTime}
                  className="w-full px-4 lg:px-6 py-3 lg:py-4 rounded-lg bg-white/5 border border-white/20 text-white text-center text-lg lg:text-xl font-semibold focus:outline-none focus:border-blue-400 focus:bg-white/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              {/* Seconds */}
              <div className="flex flex-col">
                <label className="text-xs md:text-sm lg:text-base text-gray-400 font-semibold mb-2 uppercase">
                  Seconds
                </label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={inputSeconds}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10) || 0;
                    setInputSeconds(Math.min(59, Math.max(0, val)));
                  }}
                  disabled={!canSetTime}
                  className="w-full px-4 lg:px-6 py-3 lg:py-4 rounded-lg bg-white/5 border border-white/20 text-white text-center text-lg lg:text-xl font-semibold focus:outline-none focus:border-blue-400 focus:bg-white/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-red-400 text-sm animate-slide-up">
                ⚠️ {error}
              </div>
            )}

            {/* Notification permission */}
            {!notificationEnabled && 'Notification' in window && (
              <div className="mb-6 p-4 rounded-lg bg-blue-500/20 border border-blue-500/50 text-blue-300 text-sm">
                ℹ️ Enable notifications for timer alerts
              </div>
            )}

            {/* Set button */}
            <button
              onClick={handleSetTime}
              disabled={!canSetTime}
              className="w-full px-6 lg:px-8 py-4 lg:py-5 xl:py-6 rounded-xl lg:rounded-2xl font-semibold text-base lg:text-lg bg-gradient-to-r from-blue-500/30 to-purple-500/30 hover:from-blue-500/40 hover:to-purple-500/40 text-blue-300 hover:text-blue-200 border-2 border-blue-500/50 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Set Time & Get Ready
            </button>
          </div>
        )}

        {/* Time Display */}
        <TimeDisplay time={displayTime} isRunning={isRunning} isFinished={isFinished} />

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

        {/* Finished state message */}
        {isFinished && (
          <div className="backdrop-blur-md bg-red-500/20 border border-red-500/50 rounded-3xl p-6 md:p-8 lg:p-10 text-center animate-pulse">
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-red-400 mb-2 lg:mb-4">🎉 Timer Finished!</h3>
            <p className="text-red-300 text-sm md:text-base lg:text-lg">
              Your countdown has completed. Click "Clear" to set a new timer.
            </p>
          </div>
        )}

        {/* Info message */}
        {remainingTime > 0 && !isRunning && !isFinished && (
          <div className="text-center text-gray-400 text-sm md:text-base lg:text-lg">
            💡 Press "Start" to begin the countdown
          </div>
        )}
      </div>
    </div>
  );
};

export default Timer;
