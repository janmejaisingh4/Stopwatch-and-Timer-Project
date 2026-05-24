import { useState, useEffect, useRef } from 'react';
import { toMilliseconds } from '../utils/formatTime';

/**
 * Custom hook for timer/countdown functionality
 * Handles countdown, pause, resume, and completion states
 * @returns {Object} Timer state and control methods
 */
export const useTimer = () => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [remainingTime, setRemainingTime] = useState(0); // Milliseconds
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(0);
  const pausedTimeRef = useRef(0);

  // Effect to manage countdown interval
  useEffect(() => {
    if (isRunning && remainingTime > 0) {
      startTimeRef.current = Date.now();

      intervalRef.current = setInterval(() => {
        const elapsed = Date.now() - startTimeRef.current;
        const newRemainingTime = Math.max(0, pausedTimeRef.current - elapsed);

        setRemainingTime(newRemainingTime);

        // Timer finished
        if (newRemainingTime === 0) {
          setIsRunning(false);
          setIsFinished(true);
          clearInterval(intervalRef.current);
          playCompletionSound();
          showNotification();
        }
      }, 10);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, remainingTime]);

  // Play completion sound
  const playCompletionSound = () => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Play a pleasant beep sound
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (error) {
      console.log('Audio context not available');
    }
  };

  // Show browser notification
  const showNotification = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Timer Complete!', {
        body: 'Your countdown timer has finished.',
        icon: '⏱️',
      });
    }
  };

  // Request notification permission
  const requestNotificationPermission = () => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  };

  // Set initial time
  const setTime = (h, m, s) => {
    setHours(h);
    setMinutes(m);
    setSeconds(s);
    setRemainingTime(toMilliseconds(h, m, s));
    setIsFinished(false);
  };

  // Start the timer
  const start = () => {
    if (!isRunning && remainingTime > 0) {
      pausedTimeRef.current = remainingTime;
      setIsRunning(true);
    }
  };

  // Pause the timer
  const pause = () => {
    if (isRunning) {
      setIsRunning(false);
      pausedTimeRef.current = remainingTime;
    }
  };

  // Resume the timer
  const resume = () => {
    if (!isRunning && remainingTime > 0) {
      setIsRunning(true);
    }
  };

  // Reset the timer
  const reset = () => {
    setIsRunning(false);
    setIsFinished(false);
    setRemainingTime(toMilliseconds(hours, minutes, seconds));
    pausedTimeRef.current = toMilliseconds(hours, minutes, seconds);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  // Clear everything
  const clear = () => {
    setIsRunning(false);
    setIsFinished(false);
    setHours(0);
    setMinutes(0);
    setSeconds(0);
    setRemainingTime(0);
    pausedTimeRef.current = 0;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  return {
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
  };
};
