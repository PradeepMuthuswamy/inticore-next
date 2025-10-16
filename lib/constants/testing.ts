/**
 * Testing and inspection rates
 * Source: requirements.md Section 9
 */

/**
 * Leak testing methods and rates
 * Source: requirements.md Section 9.2
 */
export const LEAK_TESTING = {
  MANUAL: {
    code: 'MANUAL',
    label: 'Manual submersion test',
    hourlyRate: 200,
    partsPerHour: 2,
    unitCost: 100, // ₹200/hr ÷ 2 parts/hour
    fixtureCost: 0,
  },
  PNEUMATIC: {
    code: 'PNEUMATIC',
    label: 'Pneumatic pressure test',
    hourlyRate: 250,
    partsPerHour: 4,
    setupCost: 1000,
    unitCost: 62.5, // ₹250/hr ÷ 4 parts/hour (excluding setup)
    fixtureCost: {
      custom: { min: 5000, max: 20000 },
      standard: { min: 2000, max: 5000 },
    },
  },
  AUTOMATED: {
    code: 'AUTOMATED',
    label: 'Automated line (HYTRO system)',
    hourlyRate: 300,
    partsPerHour: 5, // Average of 4-6
    equipmentCost: 2000,
    unitCost: 60, // ₹300/hr ÷ 5 parts/hour
  },
  HYDROSTATIC: {
    code: 'HYDROSTATIC',
    label: 'High-pressure hydrostatic',
    hourlyRate: 300,
    partsPerHour: 1,
    equipmentCost: 2000,
    unitCost: 300, // ₹300/hr ÷ 1 part/hour
  },
} as const;

/**
 * Radiography testing
 * Source: requirements.md Section 9.3
 */
export const RADIOGRAPHY = {
  CONVENTIONAL_XRAY: {
    code: 'CONVENTIONAL_XRAY',
    label: 'X-ray (conventional)',
    ratePerIn2: 25, // ₹/in²
    setupCost: 5000,
  },
  DIGITAL: {
    code: 'DIGITAL',
    label: 'Digital radiography',
    ratePerIn2: 30, // ₹/in²
    setupCost: 2000,
  },
  SPOT: {
    code: 'SPOT',
    label: 'Spot radiography (sample-based)',
    fixedCostPerBatch: 1000,
    description: 'Used for high-volume production, statistical QA',
  },
} as const;

/**
 * Radiography frequency options
 */
export const RADIOGRAPHY_FREQUENCY = {
  FULL: {
    code: 'FULL',
    label: '100% radiography',
    coverage: 1.0,
  },
  SAMPLE_10: {
    code: 'SAMPLE_10',
    label: '10% sample',
    coverage: 0.1,
  },
  SPOT_CHECK: {
    code: 'SPOT_CHECK',
    label: 'Spot check only',
    fixedCost: { min: 500, max: 1000 },
  },
} as const;

/**
 * Dye Penetrant Test (DPT)
 * Source: requirements.md Section 9.4
 */
export const DYE_PENETRANT_TEST = {
  FULL_SURFACE: {
    code: 'FULL_SURFACE',
    label: 'Full surface DPT',
    ratePerFt2: 5, // ₹/ft²
    coverage: 1.0,
  },
  PARTIAL: {
    code: 'PARTIAL',
    label: 'Partial/critical areas only',
    ratePerFt2: 5, // ₹/ft²
    coverage: 0.4, // 30-50%, using 40% average
  },
  SAMPLE_10: {
    code: 'SAMPLE_10',
    label: 'Sample-based (10%)',
    ratePerFt2: 5, // ₹/ft²
    coverage: 0.1,
  },
} as const;

/**
 * DPT frequency options
 */
export const DPT_FREQUENCY = {
  EVERY_PIECE: {
    code: 'EVERY_PIECE',
    label: 'Every piece',
    multiplier: 1.0,
  },
  SAMPLING_10: {
    code: 'SAMPLING_10',
    label: '10% sampling',
    multiplier: 0.1,
  },
  FIRST_OFF_ONLY: {
    code: 'FIRST_OFF_ONLY',
    label: 'First-off only',
    fixedCostPerBatch: 500,
  },
} as const;

/**
 * Chemical testing
 * Source: requirements.md Section 9.5
 */
export const CHEMICAL_TEST = {
  IN_HOUSE: {
    code: 'IN_HOUSE',
    label: 'In-house spectrometry',
    costPerPart: 150, // Average of ₹100-₹200
  },
  THIRD_PARTY: {
    code: 'THIRD_PARTY',
    label: 'Third-party lab test',
    costPerPart: 400, // Average of ₹300-₹500
  },
  BATCH_COMPOSITE: {
    code: 'BATCH_COMPOSITE',
    label: 'Batch composite test',
    costPerBatch: 3500, // Average of ₹2,000-₹5,000
  },
} as const;

/**
 * Chemical test frequency options
 */
export const CHEMICAL_TEST_FREQUENCY = {
  EVERY_PIECE: {
    code: 'EVERY_PIECE',
    label: 'Every piece',
    multiplier: 1.0,
  },
  FIRST_MID_LAST: {
    code: 'FIRST_MID_LAST',
    label: 'First-off, mid-lot, last-off',
    testsPerBatch: 3,
  },
  BATCH_CERTIFICATION: {
    code: 'BATCH_CERTIFICATION',
    label: 'Batch certification (one test)',
    testsPerBatch: 1,
  },
} as const;

/**
 * Mechanical testing
 * Source: requirements.md Section 9.6
 */
export const MECHANICAL_TEST = {
  TENSILE: {
    code: 'TENSILE',
    label: 'Tensile test',
    costPerCoupon: 1500, // Average of ₹1,000-₹2,000
    sampling: 0.2, // 1 coupon per 5 parts (1/5 = 0.2)
  },
  HARDNESS: {
    code: 'HARDNESS',
    label: 'Hardness test',
    costPerPart: 750, // Average of ₹500-₹1,000
    sampling: 0.15, // 10-20% of parts, using 15%
  },
  BOTH: {
    code: 'BOTH',
    label: 'Both tensile + hardness',
    // Calculated separately using both tests above
  },
} as const;

/**
 * Other NDT methods
 * Source: requirements.md Section 9.7
 */
export const OTHER_NDT = {
  ULTRASONIC: {
    code: 'ULTRASONIC',
    label: 'Ultrasonic testing',
    costPerPart: 75, // Average of ₹50-₹100
  },
  EDDY_CURRENT: {
    code: 'EDDY_CURRENT',
    label: 'Eddy current testing',
    costPerPart: 37.5, // Average of ₹25-₹50
  },
  THERMAL_IMAGING: {
    code: 'THERMAL_IMAGING',
    label: 'Thermal imaging',
    fixedCostPerBatch: 200,
  },
  NONE: {
    code: 'NONE',
    label: 'None',
    costPerPart: 0,
  },
} as const;

/**
 * Part criticality levels
 * Source: requirements.md Section 14
 */
export const PART_CRITICALITY = {
  HIGH: {
    code: 'HIGH',
    label: 'High Critical',
    scrapAllowance: 0.05, // 5%
    inspectionFactor: 1.0, // 100% inspection
    description: 'Safety-critical, aerospace/defense',
    mandatoryTests: ['LEAK_TESTING', 'RADIOGRAPHY', 'MECHANICAL'],
  },
  MEDIUM: {
    code: 'MEDIUM',
    label: 'Medium Critical',
    scrapAllowance: 0.04, // 4%
    inspectionFactor: 0.75, // 50-75% inspection
    description: 'Industrial/automotive (non-safety)',
    mandatoryTests: [],
  },
  LOW: {
    code: 'LOW',
    label: 'Low Critical',
    scrapAllowance: 0.03, // 3%
    inspectionFactor: 0.25, // 10-25% inspection
    description: 'General industrial, non-structural',
    mandatoryTests: [],
  },
} as const;

/**
 * Rejection rate assumptions
 * Source: requirements.md Section 15
 */
export const REJECTION_RATES = {
  CASTING: {
    VERY_HIGH: {
      code: 'VERY_HIGH',
      label: 'Very High Risk (10%)',
      rate: 0.1,
      multiplier: 1.111,
      description: 'New process, unproven parameters, difficult alloy',
    },
    HIGH: {
      code: 'HIGH',
      label: 'High Risk (8%)',
      rate: 0.08,
      multiplier: 1.087,
      description: 'Complex casting, tight tolerances, medium-volume',
    },
    MEDIUM: {
      code: 'MEDIUM',
      label: 'Medium Risk (5%)',
      rate: 0.05,
      multiplier: 1.053,
      description: 'Standard production, established process',
    },
    LOW: {
      code: 'LOW',
      label: 'Low Risk (3%)',
      rate: 0.03,
      multiplier: 1.031,
      description: 'Proven process, simple geometry',
    },
  },
  MACHINING: {
    VERY_HIGH: {
      code: 'VERY_HIGH',
      label: 'Very High Risk (10%)',
      rate: 0.1,
      multiplier: 1.111,
      description: 'New operation, untested tooling',
    },
    HIGH: {
      code: 'HIGH',
      label: 'High Risk (8%)',
      rate: 0.08,
      multiplier: 1.087,
      description: 'Multi-axis, tight tolerances',
    },
    MEDIUM: {
      code: 'MEDIUM',
      label: 'Medium Risk (5%)',
      rate: 0.05,
      multiplier: 1.053,
      description: 'Standard operations, established process',
    },
    LOW: {
      code: 'LOW',
      label: 'Low Risk (3%)',
      rate: 0.03,
      multiplier: 1.031,
      description: 'Simple operations, proven setup',
    },
  },
} as const;

/**
 * Calculate leak testing cost
 */
export function calculateLeakTestingCost(
  method: keyof typeof LEAK_TESTING,
  batchSize: number,
  annualQuantity: number
): number {
  if (method === 'MANUAL') {
    return LEAK_TESTING.MANUAL.unitCost;
  }

  if (method === 'PNEUMATIC') {
    const setupCostPerUnit = LEAK_TESTING.PNEUMATIC.setupCost / batchSize;
    return LEAK_TESTING.PNEUMATIC.unitCost + setupCostPerUnit;
  }

  if (method === 'AUTOMATED') {
    const equipmentCostPerUnit = LEAK_TESTING.AUTOMATED.equipmentCost / annualQuantity;
    return LEAK_TESTING.AUTOMATED.unitCost + equipmentCostPerUnit;
  }

  if (method === 'HYDROSTATIC') {
    const equipmentCostPerUnit = LEAK_TESTING.HYDROSTATIC.equipmentCost / annualQuantity;
    return LEAK_TESTING.HYDROSTATIC.unitCost + equipmentCostPerUnit;
  }

  return 0;
}

/**
 * Calculate radiography cost
 */
export function calculateRadiographyCost(
  surfaceAreaIn2: number,
  method: keyof typeof RADIOGRAPHY,
  frequency: keyof typeof RADIOGRAPHY_FREQUENCY,
  batchSize: number
): number {
  if (method === 'SPOT') {
    return RADIOGRAPHY.SPOT.fixedCostPerBatch / batchSize;
  }

  const methodConfig = RADIOGRAPHY[method];
  const frequencyConfig = RADIOGRAPHY_FREQUENCY[frequency];

  if ('fixedCost' in frequencyConfig) {
    const avgCost = (frequencyConfig.fixedCost.min + frequencyConfig.fixedCost.max) / 2;
    return avgCost / batchSize;
  }

  const areaCost = surfaceAreaIn2 * methodConfig.ratePerIn2 * frequencyConfig.coverage;
  const setupCostPerUnit = methodConfig.setupCost / batchSize;

  return areaCost + setupCostPerUnit;
}

/**
 * Calculate DPT cost
 */
export function calculateDPTCost(
  surfaceAreaFt2: number,
  coverage: keyof typeof DYE_PENETRANT_TEST,
  frequency: keyof typeof DPT_FREQUENCY
): number {
  const coverageConfig = DYE_PENETRANT_TEST[coverage];
  const frequencyConfig = DPT_FREQUENCY[frequency];

  if ('fixedCostPerBatch' in frequencyConfig) {
    // First-off only
    return 0; // Would be divided by batch size in actual calculation
  }

  return surfaceAreaFt2 * coverageConfig.ratePerFt2 * coverageConfig.coverage * frequencyConfig.multiplier;
}

/**
 * Calculate chemical test cost
 */
export function calculateChemicalTestCost(
  testType: keyof typeof CHEMICAL_TEST,
  frequency: keyof typeof CHEMICAL_TEST_FREQUENCY,
  batchSize: number
): number {
  if (testType === 'BATCH_COMPOSITE') {
    return CHEMICAL_TEST.BATCH_COMPOSITE.costPerBatch / batchSize;
  }

  if (frequency === 'FIRST_MID_LAST') {
    const costPerPart = testType === 'IN_HOUSE'
      ? CHEMICAL_TEST.IN_HOUSE.costPerPart
      : CHEMICAL_TEST.THIRD_PARTY.costPerPart;
    const costPerBatch = costPerPart * CHEMICAL_TEST_FREQUENCY.FIRST_MID_LAST.testsPerBatch;
    return costPerBatch / batchSize;
  }

  if (frequency === 'BATCH_CERTIFICATION') {
    const costPerPart = testType === 'IN_HOUSE'
      ? CHEMICAL_TEST.IN_HOUSE.costPerPart
      : CHEMICAL_TEST.THIRD_PARTY.costPerPart;
    return costPerPart / batchSize;
  }

  // EVERY_PIECE
  const costPerPart = testType === 'IN_HOUSE'
    ? CHEMICAL_TEST.IN_HOUSE.costPerPart
    : CHEMICAL_TEST.THIRD_PARTY.costPerPart;
  return costPerPart * CHEMICAL_TEST_FREQUENCY.EVERY_PIECE.multiplier;
}

/**
 * Calculate mechanical test cost
 */
export function calculateMechanicalTestCost(
  testType: keyof typeof MECHANICAL_TEST,
  batchSize: number
): number {
  if (testType === 'TENSILE') {
    const testConfig = MECHANICAL_TEST.TENSILE;
    const couponsNeeded = Math.ceil(batchSize * testConfig.sampling);
    return (couponsNeeded * testConfig.costPerCoupon) / batchSize;
  }

  if (testType === 'HARDNESS') {
    const testConfig = MECHANICAL_TEST.HARDNESS;
    return testConfig.costPerPart * testConfig.sampling;
  }

  if (testType === 'BOTH') {
    const tensileCost = calculateMechanicalTestCost('TENSILE', batchSize);
    const hardnessCost = calculateMechanicalTestCost('HARDNESS', batchSize);
    return tensileCost + hardnessCost;
  }

  return 0;
}
