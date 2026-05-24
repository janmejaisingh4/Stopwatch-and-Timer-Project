/**
 * Formats milliseconds into HH:MM:SS:MS format
 * @param {number} totalMs - Total milliseconds
 * @returns {string} Formatted time string
 */
export const formatTime = (totalMs) => {
  const totalSeconds = Math.floor(totalMs / 1000);
  const milliseconds = Math.floor((totalMs % 1000) / 10); // Convert to centiseconds
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(milliseconds).padStart(2, '0')}`;
};

/**
 * Formats time components into HH:MM:SS format
 * @param {number} hours - Hours value
 * @param {number} minutes - Minutes value
 * @param {number} seconds - Seconds value
 * @returns {string} Formatted time string
 */
export const formatTimeFromComponents = (hours = 0, minutes = 0, seconds = 0) => {
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

/**
 * Validates time input values
 * @param {number} hours - Hours value
 * @param {number} minutes - Minutes value
 * @param {number} seconds - Seconds value
 * @returns {boolean} True if valid
 */
export const isValidTimeInput = (hours = 0, minutes = 0, seconds = 0) => {
  return (
    hours >= 0 && hours <= 99 &&
    minutes >= 0 && minutes <= 59 &&
    seconds >= 0 && seconds <= 59 &&
    (hours > 0 || minutes > 0 || seconds > 0)
  );
};

/**
 * Converts time components to milliseconds
 * @param {number} hours - Hours value
 * @param {number} minutes - Minutes value
 * @param {number} seconds - Seconds value
 * @returns {number} Total milliseconds
 */
export const toMilliseconds = (hours = 0, minutes = 0, seconds = 0) => {
  return (hours * 3600 + minutes * 60 + seconds) * 1000;
};
