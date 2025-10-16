/**
 * Material grades with properties and cost multipliers
 * Source: requirements.md Section 2.1
 */

export const MATERIAL_GRADES = {
  A356: {
    code: 'A356',
    name: 'A356 (AlSi7Mg)',
    density: 2.68,
    costMultiplier: 1.0,
    application: 'Automotive parts, pump housings',
    meltingLoss: {
      small: 0.08, // <= 0.5 kg
      medium: 0.065, // 0.5-1 kg
      large: 0.05, // >= 10 kg
    },
  },
  ALSI10MG: {
    code: 'ALSI10MG',
    name: 'ALSi10Mg',
    density: 2.67,
    costMultiplier: 1.15,
    application: 'Structural parts, aerospace',
    meltingLoss: {
      small: 0.08,
      medium: 0.07,
      large: 0.05,
    },
  },
  ALSI9MG: {
    code: 'ALSI9MG',
    name: 'ALSi9Mg',
    density: 2.67,
    costMultiplier: 1.1,
    application: 'General purpose',
    meltingLoss: {
      small: 0.08,
      medium: 0.065,
      large: 0.05,
    },
  },
  ALSI7MG: {
    code: 'ALSI7MG',
    name: 'ALSi7Mg',
    density: 2.67,
    costMultiplier: 1.05,
    application: 'High-strength applications',
    meltingLoss: {
      small: 0.08,
      medium: 0.065,
      large: 0.05,
    },
  },
  ALSI12: {
    code: 'ALSI12',
    name: 'ALSi12',
    density: 2.66,
    costMultiplier: 0.98,
    application: 'High fluidity applications',
    meltingLoss: {
      small: 0.08,
      medium: 0.06,
      large: 0.05,
    },
  },
  LM25: {
    code: 'LM25',
    name: 'LM25 (A356 equivalent)',
    density: 2.68,
    costMultiplier: 0.95,
    application: 'Indian market standard',
    meltingLoss: {
      small: 0.08,
      medium: 0.06,
      large: 0.05,
    },
  },
  LM6: {
    code: 'LM6',
    name: 'LM6 (ALSi5Cu)',
    density: 2.75,
    costMultiplier: 1.25,
    application: 'High-strength applications',
    meltingLoss: {
      small: 0.08,
      medium: 0.07,
      large: 0.06,
    },
  },
} as const;

export type MaterialGradeCode = keyof typeof MATERIAL_GRADES;

/**
 * Melting loss calculation based on component weight
 * Source: requirements.md Section 2.2
 */
export const MELTING_LOSS_MULTIPLIERS = {
  SMALL: 1.087, // 1 / (1 - 0.08)
  MEDIUM_LOW: 1.064, // 1 / (1 - 0.06)
  MEDIUM_HIGH: 1.075, // 1 / (1 - 0.07)
  LARGE: 1.053, // 1 / (1 - 0.05)
} as const;

/**
 * Get melting loss multiplier based on weight
 */
export function getMeltingLossMultiplier(weight: number, precision: 'low' | 'high' = 'low'): number {
  if (weight <= 0.5) return MELTING_LOSS_MULTIPLIERS.SMALL;
  if (weight < 1) {
    return precision === 'low'
      ? MELTING_LOSS_MULTIPLIERS.MEDIUM_LOW
      : MELTING_LOSS_MULTIPLIERS.MEDIUM_HIGH;
  }
  if (weight >= 10) return MELTING_LOSS_MULTIPLIERS.LARGE;
  return MELTING_LOSS_MULTIPLIERS.MEDIUM_HIGH;
}

/**
 * NALCO base premium per kg
 */
export const NALCO_PREMIUM = 15; // ₹/kg

/**
 * Customer specifications standards
 */
export const CUSTOMER_STANDARDS = [
  { code: 'ISO8062', name: 'ISO 8062 (Sand Casting Standards)' },
  { code: 'EN1706', name: 'EN 1706 (Aluminium alloy castings)' },
  { code: 'ASTMB26', name: 'ASTM B26 (Aluminum Casting Quality)' },
  { code: 'CUSTOM', name: 'Customer-specific standard' },
  { code: 'NONE', name: 'No formal standard (default basic inspection)' },
] as const;
