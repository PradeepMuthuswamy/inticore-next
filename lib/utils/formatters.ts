/**
 * Formatting utilities for Indian locale
 * Handles currency, numbers, dates, and other display formatting
 */

/**
 * Formats a number as Indian Rupees (INR)
 * @param amount - The amount to format
 * @param options - Additional Intl.NumberFormat options
 * @returns Formatted currency string (e.g., "₹1,23,456.78")
 * @example formatCurrency(123456.78) // "₹1,23,456.78"
 */
export function formatCurrency(
  amount: number,
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    ...options,
  }).format(amount);
}

/**
 * Formats a number with Indian numbering system (lakhs and crores)
 * @param value - The number to format
 * @param decimals - Number of decimal places (default: 0)
 * @returns Formatted number string (e.g., "1,23,456")
 * @example formatNumber(123456) // "1,23,456"
 */
export function formatNumber(value: number, decimals: number = 0): string {
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Formats weight in kilograms with proper units
 * @param weight - Weight in kg
 * @param showUnit - Whether to include "kg" suffix (default: true)
 * @returns Formatted weight string (e.g., "1,234.50 kg")
 * @example formatWeight(1234.5) // "1,234.50 kg"
 */
export function formatWeight(weight: number, showUnit: boolean = true): string {
  const formatted = formatNumber(weight, 2);
  return showUnit ? `${formatted} kg` : formatted;
}

/**
 * Formats volume in cubic meters with proper units
 * @param volume - Volume in m³
 * @param showUnit - Whether to include "m³" suffix (default: true)
 * @returns Formatted volume string (e.g., "123.45 m³")
 * @example formatVolume(123.45) // "123.45 m³"
 */
export function formatVolume(volume: number, showUnit: boolean = true): string {
  const formatted = formatNumber(volume, 2);
  return showUnit ? `${formatted} m³` : formatted;
}

/**
 * Formats a date in Indian standard format (DD/MM/YYYY)
 * @param date - Date to format (Date object, string, or timestamp)
 * @param format - Format type: 'short' | 'long' | 'medium' (default: 'short')
 * @returns Formatted date string
 * @example formatDate(new Date(), 'short') // "15/10/2025"
 * @example formatDate(new Date(), 'long') // "15 October 2025"
 */
export function formatDate(
  date: Date | string | number,
  format: 'short' | 'medium' | 'long' = 'short'
): string {
  const dateObj = typeof date === 'string' || typeof date === 'number'
    ? new Date(date)
    : date;

  if (isNaN(dateObj.getTime())) {
    return 'Invalid Date';
  }

  switch (format) {
    case 'short':
      return dateObj.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
    case 'medium':
      return dateObj.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    case 'long':
      return dateObj.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      });
    default:
      return dateObj.toLocaleDateString('en-IN');
  }
}

/**
 * Formats a date and time in Indian standard format
 * @param date - Date to format (Date object, string, or timestamp)
 * @param includeSeconds - Whether to include seconds (default: false)
 * @returns Formatted date-time string (e.g., "15/10/2025, 2:30 PM")
 * @example formatDateTime(new Date()) // "15/10/2025, 2:30 PM"
 */
export function formatDateTime(
  date: Date | string | number,
  includeSeconds: boolean = false
): string {
  const dateObj = typeof date === 'string' || typeof date === 'number'
    ? new Date(date)
    : date;

  if (isNaN(dateObj.getTime())) {
    return 'Invalid Date';
  }

  return dateObj.toLocaleString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    ...(includeSeconds && { second: '2-digit' }),
    hour12: true,
  });
}

/**
 * Formats a percentage value
 * @param value - Decimal value to format as percentage (e.g., 0.15 for 15%)
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted percentage string (e.g., "15.00%")
 * @example formatPercentage(0.1534, 2) // "15.34%"
 */
export function formatPercentage(value: number, decimals: number = 2): string {
  return `${(value * 100).toFixed(decimals)}%`;
}

/**
 * Formats phone numbers in Indian format
 * @param phone - Phone number string (10 digits)
 * @returns Formatted phone number (e.g., "+91 98765 43210")
 * @example formatPhoneNumber("9876543210") // "+91 98765 43210"
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');

  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }

  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return `+91 ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
  }

  return phone; // Return original if format is unrecognized
}

/**
 * Formats GST number with proper spacing
 * @param gst - GST number (15 characters)
 * @returns Formatted GST number (e.g., "27AAPFU0939F1ZV")
 * @example formatGSTNumber("27AAPFU0939F1ZV") // "27 AAPFU 0939F 1ZV"
 */
export function formatGSTNumber(gst: string): string {
  const cleaned = gst.replace(/\s/g, '').toUpperCase();

  if (cleaned.length === 15) {
    return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 7)} ${cleaned.slice(7, 12)} ${cleaned.slice(12)}`;
  }

  return gst; // Return original if format is unrecognized
}

/**
 * Formats file size in human-readable format
 * @param bytes - File size in bytes
 * @returns Formatted file size (e.g., "1.23 MB")
 * @example formatFileSize(1234567) // "1.18 MB"
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}
