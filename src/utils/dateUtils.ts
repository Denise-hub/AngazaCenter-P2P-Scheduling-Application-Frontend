import { formatInTimeZone, zonedTimeToUtc, utcToZonedTime } from 'date-fns-tz';
import { format as formatDate } from 'date-fns';

/**
 * Convert UTC time to local timezone for display
 */
export const formatToLocalTime = (
  utcTime: string | Date,
  timezone: string,
  formatStr = 'h:mm a'
): string => {
  const date = typeof utcTime === 'string' ? new Date(utcTime) : utcTime;
  return formatInTimeZone(date, timezone, formatStr);
};

/**
 * Convert local time to UTC for storage
 */
export const convertToUTC = (localTime: Date, timezone: string): Date => {
  return zonedTimeToUtc(localTime, timezone);
};

/**
 * Get current time in specified timezone
 */
export const getCurrentTimeInTimezone = (timezone: string): Date => {
  return utcToZonedTime(new Date(), timezone);
};

/**
 * Format date with timezone abbreviation
 */
export const formatWithTimezone = (
  date: Date | string,
  timezone: string,
  dateFormat = 'MMM dd, yyyy h:mm a'
): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const formatted = formatInTimeZone(dateObj, timezone, dateFormat);
  const tzAbbr = getTimezoneAbbreviation(timezone);
  return `${formatted} (${tzAbbr})`;
};

/**
 * Get timezone abbreviation (simplified version)
 */
export const getTimezoneAbbreviation = (timezone: string): string => {
  const date = new Date();
  const formatter = new Intl.DateTimeFormat('en', {
    timeZone: timezone,
    timeZoneName: 'short',
  });
  const parts = formatter.formatToParts(date);
  const tzName = parts.find((part) => part.type === 'timeZoneName');
  return tzName?.value || timezone;
};

/**
 * Check if date is a holiday
 */
export const isHoliday = (date: Date, holidays: string[]): boolean => {
  const dateStr = formatDate(date, 'yyyy-MM-dd');
  return holidays.includes(dateStr);
};

/**
 * Check if date is a training day for Member School
 */
export const isTrainingDay = (date: Date, trainingDays: number[]): boolean => {
  const dayOfWeek = date.getDay();
  return trainingDays.includes(dayOfWeek);
};
