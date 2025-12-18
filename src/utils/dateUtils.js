/**
 * Date utility functions for birthday unlock logic
 */

// Target birthday date - 6 January 2025 at midnight
const BIRTHDAY_DATE = new Date('2025-01-06T00:00:00');

/**
 * Check if the birthday date has been reached
 * @returns {boolean} True if current date >= birthday date
 */
export const isBirthdayUnlocked = () => {
    const now = new Date();
    return now >= BIRTHDAY_DATE;
};

/**
 * Get the target birthday date
 * @returns {Date} The birthday date object
 */
export const getBirthdayDate = () => BIRTHDAY_DATE;

/**
 * Calculate remaining time until birthday
 * @returns {Object} Object with days, hours, minutes, seconds
 */
export const getTimeUntilBirthday = () => {
    const now = new Date();
    const difference = BIRTHDAY_DATE - now;

    if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds, total: difference };
};

/**
 * Format a number with leading zero if needed
 * @param {number} num - Number to format
 * @returns {string} Formatted number string
 */
export const formatNumber = (num) => {
    return num.toString().padStart(2, '0');
};

/**
 * Get a formatted countdown string
 * @returns {string} Formatted countdown string
 */
export const getFormattedCountdown = () => {
    const { days, hours, minutes, seconds } = getTimeUntilBirthday();
    return `${days}d ${formatNumber(hours)}h ${formatNumber(minutes)}m ${formatNumber(seconds)}s`;
};
