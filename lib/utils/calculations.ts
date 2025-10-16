/**
 * Calculation utilities for freight and logistics
 * Handles volume categories, weight ranges, pricing calculations, and measurements
 */

/**
 * Volume category type definition
 */
export type VolumeCategory =
  | 'Less than 2 cubic meters'
  | '2-5 cubic meters'
  | '5-10 cubic meters'
  | '10-20 cubic meters'
  | 'More than 20 cubic meters';

/**
 * Weight range type definition
 */
export type WeightRange =
  | 'Less than 500 kg'
  | '500-1000 kg'
  | '1000-2000 kg'
  | '2000-5000 kg'
  | 'More than 5000 kg';

/**
 * Determines the volume category based on cubic meters
 * @param volume - Volume in cubic meters (m³)
 * @returns The appropriate volume category
 * @example getVolumeCategory(3.5) // "2-5 cubic meters"
 */
export function getVolumeCategory(volume: number): VolumeCategory {
  if (volume < 2) return 'Less than 2 cubic meters';
  if (volume >= 2 && volume < 5) return '2-5 cubic meters';
  if (volume >= 5 && volume < 10) return '5-10 cubic meters';
  if (volume >= 10 && volume < 20) return '10-20 cubic meters';
  return 'More than 20 cubic meters';
}

/**
 * Determines the weight range category
 * @param weight - Weight in kilograms (kg)
 * @returns The appropriate weight range
 * @example getWeightRange(750) // "500-1000 kg"
 */
export function getWeightRange(weight: number): WeightRange {
  if (weight < 500) return 'Less than 500 kg';
  if (weight >= 500 && weight < 1000) return '500-1000 kg';
  if (weight >= 1000 && weight < 2000) return '1000-2000 kg';
  if (weight >= 2000 && weight < 5000) return '2000-5000 kg';
  return 'More than 5000 kg';
}

/**
 * Calculates volume from dimensions (L x W x H)
 * @param length - Length in meters
 * @param width - Width in meters
 * @param height - Height in meters
 * @returns Volume in cubic meters (m³)
 * @example calculateVolume(2, 1.5, 1) // 3.0
 */
export function calculateVolume(
  length: number,
  width: number,
  height: number
): number {
  return length * width * height;
}

/**
 * Calculates volumetric weight (used when volume is more significant than actual weight)
 * @param volume - Volume in cubic meters (m³)
 * @param factor - Volumetric factor (default: 250 kg/m³ for road freight)
 * @returns Volumetric weight in kilograms (kg)
 * @example calculateVolumetricWeight(2.5) // 625
 */
export function calculateVolumetricWeight(
  volume: number,
  factor: number = 250
): number {
  return volume * factor;
}

/**
 * Determines the chargeable weight (higher of actual or volumetric weight)
 * @param actualWeight - Actual weight in kg
 * @param volume - Volume in m³
 * @param volumetricFactor - Volumetric factor (default: 250)
 * @returns Chargeable weight in kg
 * @example getChargeableWeight(400, 2.5) // 625 (volumetric weight is higher)
 */
export function getChargeableWeight(
  actualWeight: number,
  volume: number,
  volumetricFactor: number = 250
): number {
  const volumetricWeight = calculateVolumetricWeight(volume, volumetricFactor);
  return Math.max(actualWeight, volumetricWeight);
}

/**
 * Calculates GST amount
 * @param baseAmount - Base amount before tax
 * @param gstRate - GST rate as decimal (e.g., 0.18 for 18%)
 * @returns GST amount
 * @example calculateGST(10000, 0.18) // 1800
 */
export function calculateGST(baseAmount: number, gstRate: number): number {
  return baseAmount * gstRate;
}

/**
 * Calculates total amount including GST
 * @param baseAmount - Base amount before tax
 * @param gstRate - GST rate as decimal (e.g., 0.18 for 18%)
 * @returns Total amount including GST
 * @example calculateTotalWithGST(10000, 0.18) // 11800
 */
export function calculateTotalWithGST(
  baseAmount: number,
  gstRate: number
): number {
  return baseAmount + calculateGST(baseAmount, gstRate);
}

/**
 * Calculates distance-based freight charge
 * @param distance - Distance in kilometers
 * @param ratePerKm - Rate per kilometer
 * @param minimumCharge - Minimum charge (default: 0)
 * @returns Calculated freight charge
 * @example calculateFreightCharge(150, 25, 1000) // 3750
 */
export function calculateFreightCharge(
  distance: number,
  ratePerKm: number,
  minimumCharge: number = 0
): number {
  const calculatedCharge = distance * ratePerKm;
  return Math.max(calculatedCharge, minimumCharge);
}

/**
 * Calculates distance between two coordinates using Haversine formula
 * @param lat1 - Latitude of first point
 * @param lon1 - Longitude of first point
 * @param lat2 - Latitude of second point
 * @param lon2 - Longitude of second point
 * @returns Distance in kilometers
 * @example calculateDistance(28.7041, 77.1025, 19.0760, 72.8777) // ~1140 km (Delhi to Mumbai)
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 100) / 100; // Round to 2 decimal places
}

/**
 * Helper function to convert degrees to radians
 * @param degrees - Angle in degrees
 * @returns Angle in radians
 */
function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Calculates percentage of a value
 * @param value - The base value
 * @param percentage - Percentage as decimal (e.g., 0.15 for 15%)
 * @returns Calculated percentage amount
 * @example calculatePercentage(10000, 0.15) // 1500
 */
export function calculatePercentage(value: number, percentage: number): number {
  return value * percentage;
}
