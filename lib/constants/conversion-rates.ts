/**
 * Conversion cost matrix based on volume and weight
 * Source: requirements.md Section 3
 */

export type VolumeCategory = 'LOW' | 'MODERATE' | 'MEDIUM' | 'HIGH';
export type WeightRange = 'SMALL' | 'MEDIUM_SMALL' | 'MEDIUM_LARGE' | 'LARGE';

/**
 * Volume categories based on annual tonnage
 */
export const VOLUME_CATEGORIES = {
  LOW: {
    code: 'LOW',
    label: 'Low Volume (<2T)',
    minTonnage: 0,
    maxTonnage: 2,
  },
  MODERATE: {
    code: 'MODERATE',
    label: 'Moderate (2-5T)',
    minTonnage: 2,
    maxTonnage: 5,
  },
  MEDIUM: {
    code: 'MEDIUM',
    label: 'Medium (5-10T)',
    minTonnage: 5,
    maxTonnage: 10,
  },
  HIGH: {
    code: 'HIGH',
    label: 'High (>10T)',
    minTonnage: 10,
    maxTonnage: Infinity,
  },
} as const;

/**
 * Weight ranges for conversion rate lookup
 */
export const WEIGHT_RANGES = {
  SMALL: {
    code: 'SMALL',
    label: '< 0.5 kg',
    minWeight: 0,
    maxWeight: 0.5,
  },
  MEDIUM_SMALL: {
    code: 'MEDIUM_SMALL',
    label: '0.5-1 kg',
    minWeight: 0.5,
    maxWeight: 1,
  },
  MEDIUM_LARGE: {
    code: 'MEDIUM_LARGE',
    label: '1-5 kg',
    minWeight: 1,
    maxWeight: 5,
  },
  LARGE: {
    code: 'LARGE',
    label: '> 5 kg',
    minWeight: 5,
    maxWeight: Infinity,
  },
} as const;

/**
 * Conversion cost matrix (₹/kg)
 * Source: requirements.md Section 3.3
 */
export const CONVERSION_RATES = {
  SMALL: {
    LOW: 200,
    MODERATE: 180,
    MEDIUM: 160,
    HIGH: 140,
  },
  MEDIUM_SMALL: {
    LOW: 180,
    MODERATE: 160,
    MEDIUM: 140,
    HIGH: 120,
  },
  MEDIUM_LARGE: {
    LOW: 160,
    MODERATE: 140,
    MEDIUM: 120,
    HIGH: 100,
  },
  LARGE: {
    LOW: 140,
    MODERATE: 120,
    MEDIUM: 100,
    HIGH: 90,
  },
} as const;

/**
 * Conversion rate premiums based on conditions
 */
export const CONVERSION_PREMIUMS = {
  PREMIUM_FINISH: 20, // ₹/kg for premium finish (< 0.5 kg parts)
  CORE_REQUIRED: 15, // ₹/kg for parts requiring cores (0.5-1 kg)
  COMPLEX_GEOMETRY: 30, // ₹/kg for complex geometry (1-5 kg)
  LARGE_MOLD_DISCOUNT: -10, // ₹/kg discount for large molds (> 5 kg)
} as const;

/**
 * Core costing rates based on volume
 * Source: requirements.md Section 4
 */
export const CORE_RATES = {
  HIGH: {
    volumeCategory: 'HIGH',
    baseRate: 18, // ₹/kg
    conditions: [
      { condition: 'High complexity', premium: 5 },
    ],
  },
  MEDIUM: {
    volumeCategory: 'MEDIUM',
    baseRate: 20, // ₹/kg
    conditions: [
      { condition: 'Requires undercuts', premium: 8 },
    ],
  },
  MODERATE: {
    volumeCategory: 'MODERATE',
    baseRate: 25, // ₹/kg
    conditions: [
      { condition: 'Multi-cavity dies', discount: 3 },
    ],
  },
  LOW: {
    volumeCategory: 'LOW',
    baseRate: 32, // ₹/kg (average of 30-35)
    conditions: [
      { condition: 'New tooling required', premium: 10 },
    ],
  },
} as const;

/**
 * Core complexity factors
 */
export const CORE_COMPLEXITY_FACTORS = {
  SIMPLE: {
    label: 'Simple/Straight core',
    multiplier: 1.0,
  },
  CURVED: {
    label: 'Curved/Angled core',
    multiplier: 1.15,
  },
  MULTI_CAVITY: {
    label: 'Multi-cavity core',
    multiplier: 1.25,
  },
  HIGH_PRECISION: {
    label: 'High-precision core',
    multiplier: 1.35,
  },
} as const;

/**
 * Core types
 */
export const CORE_TYPES = [
  { code: 'HOT_BOX', name: 'Hot Box Core', description: 'High precision, high cost' },
  { code: 'SHELL', name: 'Shell Core', description: 'Standard production' },
  { code: 'COMPOSITE', name: 'Composite Core', description: 'Multiple materials' },
  { code: 'CO2', name: 'CO2 Core', description: 'Rapid setting' },
  { code: 'CERAMIC', name: 'Ceramic Core', description: 'High-temperature applications' },
  { code: 'CUSTOM', name: 'Custom Core', description: 'Application-specific' },
] as const;

/**
 * Heat treatment rates based on volume
 * Source: requirements.md Section 5
 */
export const HEAT_TREATMENT_RATES = {
  HIGH: 20, // ₹/kg for >10T/year
  MEDIUM: 30, // ₹/kg for 5-10T/year
  MODERATE: 25, // ₹/kg for 2-5T/year
  LOW: 37.5, // ₹/kg average of 35-40 for <2T/year
} as const;

/**
 * Heat treatment type multipliers
 */
export const HEAT_TREATMENT_TYPES = {
  T6: {
    code: 'T6',
    name: 'T6 (Solution Heat Treated + Aged)',
    description: 'Full cycle: 520°C + aging',
    multiplier: 1.0,
    timeCycle: '18-24 hours',
    application: 'A356, ALSi7Mg',
  },
  T5: {
    code: 'T5',
    name: 'T5 (As-cast + Aged)',
    description: 'Aging only at 155°C',
    multiplier: 0.6,
    timeCycle: '4-8 hours',
    application: 'Less demanding applications',
  },
  T4: {
    code: 'T4',
    name: 'T4 (Solution Heat Treated)',
    description: '520°C soak only',
    multiplier: 1.15,
    timeCycle: '12-16 hours',
    application: 'Maximum ductility',
  },
  CUSTOM: {
    code: 'CUSTOM',
    name: 'Custom HT Schedule',
    description: 'User-defined temperature and time',
    multiplier: 1.3,
    timeCycle: 'Variable',
    application: 'Special requirements',
  },
} as const;

/**
 * Furnace capacity factors
 */
export const FURNACE_CAPACITY_FACTORS = {
  LARGE_BATCH: {
    label: 'Large batch (>500 units)',
    multiplier: 0.9,
  },
  MEDIUM_BATCH: {
    label: 'Medium batch (100-500 units)',
    multiplier: 1.0,
  },
  SMALL_BATCH: {
    label: 'Small batch (<100 units)',
    multiplier: 1.25,
  },
} as const;

/**
 * Shot blasting rates based on volume
 * Source: requirements.md Section 6
 */
export const SHOT_BLASTING_RATES = {
  HIGH: {
    volumeCategory: 'HIGH',
    minRate: 10,
    maxRate: 15,
    baseRate: 12, // ₹/kg for steel shot (reusable)
  },
  MEDIUM: {
    volumeCategory: 'MEDIUM',
    baseRate: 20, // ₹/kg
  },
  LOW: {
    volumeCategory: 'LOW',
    baseRate: 25, // ₹/kg
  },
} as const;

/**
 * Blasting media factors
 */
export const BLASTING_MEDIA = {
  STEEL_SHOT: {
    code: 'STEEL_SHOT',
    name: 'Steel Shot',
    factor: 1.0,
    reusability: '10-15 uses',
    bestFor: 'Heavy contaminant removal',
  },
  STEEL_GRIT: {
    code: 'STEEL_GRIT',
    name: 'Steel Grit',
    factor: 1.05,
    reusability: '8-12 uses',
    bestFor: 'Fast removal, smooth finish',
  },
  ALUMINUM_OXIDE: {
    code: 'ALUMINUM_OXIDE',
    name: 'Aluminum Oxide',
    factor: 1.15,
    reusability: '5-8 uses',
    bestFor: 'Fine finish, aerospace',
  },
  CERAMIC_MEDIA: {
    code: 'CERAMIC_MEDIA',
    name: 'Ceramic Media',
    factor: 1.25,
    reusability: '3-5 uses',
    bestFor: 'Precision parts, medical',
  },
} as const;

/**
 * Surface area factors for blasting
 */
export const SURFACE_AREA_FACTORS = {
  SMALL: {
    label: 'Small surface (<100 cm²)',
    multiplier: 0.8,
  },
  MEDIUM: {
    label: 'Medium surface (100-500 cm²)',
    multiplier: 1.0,
  },
  LARGE: {
    label: 'Large surface (>500 cm²)',
    multiplier: 1.2,
  },
} as const;

/**
 * Get volume category based on annual tonnage
 */
export function getVolumeCategory(annualTonnage: number): VolumeCategory {
  if (annualTonnage < 2) return 'LOW';
  if (annualTonnage < 5) return 'MODERATE';
  if (annualTonnage < 10) return 'MEDIUM';
  return 'HIGH';
}

/**
 * Get weight range based on component weight
 */
export function getWeightRange(weight: number): WeightRange {
  if (weight < 0.5) return 'SMALL';
  if (weight < 1) return 'MEDIUM_SMALL';
  if (weight < 5) return 'MEDIUM_LARGE';
  return 'LARGE';
}

/**
 * Get conversion rate for given weight and volume
 */
export function getConversionRate(weight: number, annualTonnage: number): number {
  const weightRange = getWeightRange(weight);
  const volumeCategory = getVolumeCategory(annualTonnage);
  return CONVERSION_RATES[weightRange][volumeCategory];
}

/**
 * Calculate annual tonnage
 */
export function calculateAnnualTonnage(annualQuantity: number, componentWeight: number): number {
  return (annualQuantity * componentWeight) / 1000;
}
