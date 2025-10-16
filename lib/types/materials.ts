/**
 * Material Types and Definitions
 * Based on requirements.md Section 2 & 5
 */

/**
 * Aluminum alloy material grades available for casting
 */
export enum MaterialGrade {
  A356 = 'A356',
  A_L_SI_7_MG = 'ALSi7Mg',
  A_L_SI_10_MG = 'ALSi10Mg',
  A_L_SI_9_MG = 'ALSi9Mg',
  A_L_SI_12 = 'ALSi12',
  LM25 = 'LM25',
  LM6 = 'LM6',
}

/**
 * Material grade properties including density, cost multiplier and typical applications
 */
export interface MaterialGradeProperties {
  /** Material grade identifier */
  grade: MaterialGrade;
  /** Density in g/cm³ */
  density: number;
  /** Cost multiplier relative to A356 baseline (1.0x) */
  costMultiplier: number;
  /** Typical applications for this material grade */
  typicalApplications: string[];
  /** Material description */
  description: string;
}

/**
 * Melting loss percentage based on component weight ranges
 */
export interface MeltingLoss {
  /** Minimum weight in kg for this range */
  minWeight: number;
  /** Maximum weight in kg for this range (null for unbounded) */
  maxWeight: number | null;
  /** Melting loss percentage (e.g., 0.08 for 8%) */
  lossPercentage: number;
  /** Applied multiplier: 1 ÷ (1 - lossPercentage) */
  appliedMultiplier: number;
  /** Reason for this melting loss rate */
  reason: string;
}

/**
 * Precision level affecting melting loss for medium-weight components
 */
export enum PrecisionLevel {
  LOWER = 'LOWER',
  HIGHER = 'HIGHER',
}

/**
 * Raw material rate configuration
 */
export interface MaterialRateConfig {
  /** Material grade */
  grade: MaterialGrade;
  /** Base NALCO/LME rate in ₹/kg */
  nalcoBaseRate: number;
  /** Premium added to NALCO rate in ₹/kg */
  premiumPerKg: number;
  /** Final rate per kg (nalcoBaseRate + premiumPerKg) */
  finalRatePerKg: number;
  /** Last update timestamp */
  lastUpdated: Date;
  /** Whether this is a manual override (admin only) */
  isManualOverride: boolean;
  /** User who made the override (if applicable) */
  overrideBy?: string;
}

/**
 * Material cost calculation input
 */
export interface MaterialCostInput {
  /** Finished weight in kg */
  finishedWeight: number;
  /** Selected material grade */
  materialGrade: MaterialGrade;
  /** Melting loss percentage (from weight-based lookup) */
  meltingLossPercentage: number;
  /** Material rate per kg */
  ratePerKg: number;
  /** Material cost multiplier */
  materialMultiplier: number;
  /** Precision level for medium weights (optional) */
  precisionLevel?: PrecisionLevel;
}

/**
 * Material cost calculation output
 */
export interface MaterialCostOutput {
  /** Finished weight in kg */
  finishedWeight: number;
  /** As-cast weight including melting loss in kg */
  asCastWeight: number;
  /** Melting loss percentage applied */
  meltingLossPercentage: number;
  /** Material rate per kg */
  ratePerKg: number;
  /** Material cost multiplier */
  materialMultiplier: number;
  /** Total material cost per unit in ₹ */
  totalMaterialCost: number;
}

/**
 * Standard material specifications
 */
export enum MaterialStandard {
  ISO_8062 = 'ISO_8062',
  EN_1706 = 'EN_1706',
  ASTM_B26 = 'ASTM_B26',
  CUSTOM = 'CUSTOM',
  NO_FORMAL_STANDARD = 'NO_FORMAL_STANDARD',
}

/**
 * Material specification details
 */
export interface MaterialSpecification {
  /** Standard identifier */
  standard: MaterialStandard;
  /** Custom standard description (if CUSTOM) */
  customDescription?: string;
  /** Test types required */
  testTypesRequired: string[];
  /** Tolerance class */
  toleranceClass: string;
  /** Required certifications */
  certifications: string[];
}

/**
 * Material inventory tracking
 */
export interface MaterialInventory {
  /** Material grade */
  grade: MaterialGrade;
  /** Current stock in kg */
  currentStockKg: number;
  /** Inventory holding period in months */
  holdingPeriodMonths: number;
  /** Monthly carrying cost percentage (e.g., 0.015 for 1.5%) */
  monthlyCarryingCostPercentage: number;
  /** Average monthly consumption in kg */
  monthlyConsumptionKg: number;
  /** Reorder point in kg */
  reorderPointKg: number;
}

/**
 * Material properties master data
 */
export interface MaterialMasterData {
  /** Material grade properties */
  gradeProperties: MaterialGradeProperties[];
  /** Melting loss configurations by weight range */
  meltingLossConfigs: MeltingLoss[];
  /** Current material rates */
  materialRates: MaterialRateConfig[];
  /** Supported standards */
  supportedStandards: MaterialStandard[];
}

/**
 * Volume category for material pricing
 */
export enum VolumeCategory {
  LOW = 'LOW',
  MODERATE = 'MODERATE',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

/**
 * Volume threshold configuration
 */
export interface VolumeThreshold {
  /** Category identifier */
  category: VolumeCategory;
  /** Minimum tonnage per year */
  minTonnage: number;
  /** Maximum tonnage per year (null for unbounded) */
  maxTonnage: number | null;
  /** Description of this category */
  description: string;
}
