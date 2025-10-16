/**
 * Surface treatment rates and configurations
 * Source: requirements.md Section 8
 */

/**
 * Powder coating configuration
 */
export const POWDER_COATING = {
  COLORS: {
    STANDARD: {
      code: 'STANDARD',
      label: 'Standard colors (white, black, gray)',
      premium: 1.0,
    },
    CUSTOM: {
      code: 'CUSTOM',
      label: 'Custom color',
      premium: 1.1,
    },
    METALLIC: {
      code: 'METALLIC',
      label: 'Metallic/Special effects',
      premium: 1.2,
    },
  },
  THICKNESS: {
    THIN: {
      code: 'THIN',
      label: 'Thin coat (50-75 microns)',
      rate: 40, // ₹/ft²
    },
    STANDARD: {
      code: 'STANDARD',
      label: 'Standard coat (75-100 microns)',
      rate: 50, // ₹/ft²
    },
    HEAVY: {
      code: 'HEAVY',
      label: 'Heavy coat (100-150 microns)',
      rate: 70, // ₹/ft²
    },
  },
  PREP_METHODS: {
    LIGHT_CLEANING: {
      code: 'LIGHT_CLEANING',
      label: 'Light cleaning only',
      factor: 1.0,
    },
    ABRASIVE_BLASTING: {
      code: 'ABRASIVE_BLASTING',
      label: 'Abrasive blasting prep',
      factor: 1.2, // ₹5-10/ft² additional
    },
    CHEMICAL_CONVERSION: {
      code: 'CHEMICAL_CONVERSION',
      label: 'Chemical conversion coating',
      factor: 1.4, // ₹15-20/ft² additional
    },
  },
} as const;

/**
 * Anodizing configuration
 */
export const ANODIZING = {
  TYPES: {
    NORMAL: {
      code: 'NORMAL',
      label: 'Normal Anodizing',
      rate: 0.15, // ₹/in²
      thickness: '10-25 microns',
      application: 'General protective finish',
    },
    HARD: {
      code: 'HARD',
      label: 'Hard Anodizing',
      rate: 0.45, // ₹/in²
      thickness: '25-50 microns',
      application: 'Wear-resistant applications',
    },
  },
  COLORS: {
    NATURAL: {
      code: 'NATURAL',
      label: 'Natural/Clear',
      premium: 1.0,
    },
    COLORED: {
      code: 'COLORED',
      label: 'Colored (Black, Red, Gold, etc.)',
      premium: 1.25,
    },
    CUSTOM: {
      code: 'CUSTOM',
      label: 'Custom color',
      premium: 1.5,
    },
  },
  SPECIAL_CONDITIONS: {
    MASKING: {
      code: 'MASKING',
      label: 'Partial coating (masking required)',
      premium: 1.15,
    },
    CRITICAL_WEAR: {
      code: 'CRITICAL_WEAR',
      label: 'Critical wear surfaces',
      premium: 1.1,
    },
  },
} as const;

/**
 * Painting configuration
 */
export const PAINTING = {
  TYPES: {
    POLYESTER: {
      code: 'POLYESTER',
      label: 'Single-component polyester',
      additionalCost: 0, // Included in powder coating cost
    },
    EPOXY: {
      code: 'EPOXY',
      label: 'Two-component epoxy',
      additionalCost: 15, // ₹/ft²
    },
    MARINE_AEROSPACE: {
      code: 'MARINE_AEROSPACE',
      label: 'Specialized marine/aerospace paint',
      additionalCost: 30, // ₹/ft²
    },
  },
  COATS: {
    SINGLE: {
      code: 'SINGLE',
      label: 'Single coat',
      multiplier: 1.0,
    },
    DOUBLE: {
      code: 'DOUBLE',
      label: 'Two coats',
      multiplier: 1.7,
    },
    TRIPLE: {
      code: 'TRIPLE',
      label: 'Three coats (primer + 2 finish)',
      multiplier: 2.2,
    },
  },
} as const;

/**
 * Plating configuration
 */
export const PLATING = {
  TYPES: {
    NICKEL: {
      code: 'NICKEL',
      label: 'Nickel plating',
      rate: 1.5, // ₹/in²
    },
    CHROME: {
      code: 'CHROME',
      label: 'Chrome plating',
      rate: 2.0, // ₹/in²
    },
    GOLD: {
      code: 'GOLD',
      label: 'Gold plating (specialty)',
      rate: 5.0, // ₹/in²
    },
  },
  THICKNESS: {
    THIN: {
      code: 'THIN',
      label: 'Thin (5-10 microns)',
      multiplier: 1.0,
    },
    STANDARD: {
      code: 'STANDARD',
      label: 'Standard (10-25 microns)',
      multiplier: 1.2,
    },
    HEAVY: {
      code: 'HEAVY',
      label: 'Heavy (25-50 microns)',
      multiplier: 1.8,
    },
  },
} as const;

/**
 * Surface treatment types enum
 */
export const SURFACE_TREATMENT_TYPES = [
  { code: 'NONE', label: 'No coating (As-is)' },
  { code: 'POWDER_COATING', label: 'Powder Coating' },
  { code: 'ANODIZING_NORMAL', label: 'Anodizing (Normal)' },
  { code: 'ANODIZING_HARD', label: 'Hard Anodizing' },
  { code: 'PAINTING', label: 'Painting' },
  { code: 'PLATING', label: 'Plating (Nickel/Chrome)' },
  { code: 'CUSTOM', label: 'Custom (Manual entry)' },
] as const;

/**
 * Calculate powder coating cost
 */
export function calculatePowderCoatingCost(
  surfaceAreaFt2: number,
  thickness: keyof typeof POWDER_COATING.THICKNESS,
  color: keyof typeof POWDER_COATING.COLORS,
  prepMethod: keyof typeof POWDER_COATING.PREP_METHODS
): number {
  const thicknessRate = POWDER_COATING.THICKNESS[thickness].rate;
  const colorPremium = POWDER_COATING.COLORS[color].premium;
  const prepFactor = POWDER_COATING.PREP_METHODS[prepMethod].factor;

  return surfaceAreaFt2 * thicknessRate * colorPremium * prepFactor;
}

/**
 * Calculate anodizing cost
 */
export function calculateAnodizingCost(
  surfaceAreaIn2: number,
  type: keyof typeof ANODIZING.TYPES,
  color: keyof typeof ANODIZING.COLORS,
  specialConditions?: {
    masking?: boolean;
    criticalWear?: boolean;
  }
): number {
  const typeRate = ANODIZING.TYPES[type].rate;
  const colorPremium = ANODIZING.COLORS[color].premium;

  let totalPremium = colorPremium;
  if (specialConditions?.masking) {
    totalPremium *= ANODIZING.SPECIAL_CONDITIONS.MASKING.premium;
  }
  if (specialConditions?.criticalWear) {
    totalPremium *= ANODIZING.SPECIAL_CONDITIONS.CRITICAL_WEAR.premium;
  }

  return surfaceAreaIn2 * typeRate * totalPremium;
}

/**
 * Calculate painting cost
 */
export function calculatePaintingCost(
  surfaceAreaFt2: number,
  paintType: keyof typeof PAINTING.TYPES,
  coats: keyof typeof PAINTING.COATS,
  baseRate: number = 50, // ₹/ft² base rate
  prepPremium: number = 1.0
): number {
  const additionalCost = PAINTING.TYPES[paintType].additionalCost;
  const coatMultiplier = PAINTING.COATS[coats].multiplier;

  return surfaceAreaFt2 * (baseRate + additionalCost) * coatMultiplier * prepPremium;
}

/**
 * Calculate plating cost
 */
export function calculatePlatingCost(
  surfaceAreaIn2: number,
  platingType: keyof typeof PLATING.TYPES,
  thickness: keyof typeof PLATING.THICKNESS
): number {
  const typeRate = PLATING.TYPES[platingType].rate;
  const thicknessMultiplier = PLATING.THICKNESS[thickness].multiplier;

  return surfaceAreaIn2 * typeRate * thicknessMultiplier;
}

/**
 * Unit conversion helpers
 */
export const UNIT_CONVERSIONS = {
  CM2_TO_FT2: 0.00107639, // 1 cm² = 0.00107639 ft²
  CM2_TO_IN2: 0.155, // 1 cm² = 0.155 in²
  FT2_TO_IN2: 144, // 1 ft² = 144 in²
  FT2_TO_CM2: 929.03, // 1 ft² = 929.03 cm²
  IN2_TO_CM2: 6.4516, // 1 in² = 6.4516 cm²
  IN2_TO_FT2: 0.00694444, // 1 in² = 0.00694444 ft²
} as const;

/**
 * Convert cm² to ft²
 */
export function cm2ToFt2(cm2: number): number {
  return cm2 * UNIT_CONVERSIONS.CM2_TO_FT2;
}

/**
 * Convert cm² to in²
 */
export function cm2ToIn2(cm2: number): number {
  return cm2 * UNIT_CONVERSIONS.CM2_TO_IN2;
}
