import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook for stopwatch functionality
 * Handles timing, pausing, resuming, and lap tracking
 * @returns {Object} Stopwatch state and control methods
 */
export const useStopwatch = () => {
  const [time, setTime] = useState(0); // Milliseconds
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(0);
  const pausedTimeRef = useRef(0);

  // Effect to manage stopwatch interval
  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now() - pausedTimeRef.current;

      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTimeRef.current);
      }, 10); // Update every 10ms for smooth updates
    } else {
      // Clear interval and save paused time
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  // Start the stopwatch
  const start = () => {
    if (!isRunning) {
      setIsRunning(true);
    }
  };

  // Pause the stopwatch
  const pause = () => {
    if (isRunning) {
      setIsRunning(false);
      pausedTimeRef.current = time;
    }
  };

  // Resume the stopwatch
  const resume = () => {
    if (!isRunning && time > 0) {
      setIsRunning(true);
    }
  };

  // Reset the stopwatch
  const reset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
    pausedTimeRef.current = 0;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  // Add a lap record
  const addLap = () => {
    if (time > 0) {
      const lapTime = time - (laps.length > 0 ? laps[laps.length - 1].totalTime : 0);
      setLaps([
        ...laps,
        {
          id: laps.length + 1,
          lapTime,
          totalTime: time,
        },
      ]);
    }
  };

  // Clear all laps
  const clearLaps = () => {
    setLaps([]);
  };

  return {
    time,
    isRunning,
    laps,
    start,
    pause,
    resume,
    reset,
    addLap,
    clearLaps,
  };
};
