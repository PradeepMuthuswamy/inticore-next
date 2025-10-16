/**
 * Master Table Types and Configurations
 * Based on requirements.md Sections 3, 4, 8, 9, 10, 11, 21
 */

import { VolumeCategory, MaterialGrade } from './materials';
import { MachineType } from './machines';

/**
 * Conversion rate master data by weight range and volume
 */
export interface ConversionRateMaster {
  /** Weight range identifier */
  weightRangeId: string;
  /** Minimum weight in kg */
  minWeightKg: number;
  /** Maximum weight in kg (null for unbounded) */
  maxWeightKg: number | null;
  /** Rate by volume category in ₹/kg */
  ratesByVolume: {
    [VolumeCategory.LOW]: number;
    [VolumeCategory.MODERATE]: number;
    [VolumeCategory.MEDIUM]: number;
    [VolumeCategory.HIGH]: number;
  };
  /** Adjustment conditions */
  adjustments: {
    premiumFinish: number;
    coreRequired: number;
    complexGeometry: number;
    largeMold: number;
  };
}

/**
 * Core rate master data by volume category
 */
export interface CoreRateMaster {
  /** Volume category */
  volumeCategory: VolumeCategory;
  /** Minimum tonnage per year */
  minTonnage: number;
  /** Maximum tonnage per year (null for unbounded) */
  maxTonnage: number | null;
  /** Base rate per kg in ₹ */
  baseRatePerKg: number;
  /** Adjustment conditions */
  adjustments: {
    highComplexity?: number;
    undercuts?: number;
    multiCavityDies?: number;
    newTooling?: number;
  };
}

/**
 * Heat treatment rate master data
 */
export interface HeatTreatmentRateMaster {
  /** Volume category */
  volumeCategory: VolumeCategory;
  /** Minimum tonnage per year */
  minTonnage: number;
  /** Maximum tonnage per year (null for unbounded) */
  maxTonnage: number | null;
  /** Base rate per kg in ₹ */
  baseRatePerKg: number;
  /** Type multipliers */
  typeMultipliers: {
    T6: number;
    T5: number;
    T4: number;
    CUSTOM: number;
  };
}

/**
 * Shot blasting rate master data
 */
export interface ShotBlastingRateMaster {
  /** Volume category */
  volumeCategory: VolumeCategory;
  /** Minimum tonnage per year */
  minTonnage: number;
  /** Maximum tonnage per year (null for unbounded) */
  maxTonnage: number | null;
  /** Base rate per kg in ₹ */
  baseRatePerKg: number;
  /** Media cost factors */
  mediaFactors: {
    STEEL_SHOT: number;
    STEEL_GRIT: number;
    ALUMINUM_OXIDE: number;
    CERAMIC_MEDIA: number;
  };
}

/**
 * Machine rate master data
 */
export interface MachineRateMaster {
  /** Machine type */
  machineType: MachineType;
  /** Machine code */
  machineCode: string;
  /** Display name */
  displayName: string;
  /** Hourly rate in ₹ */
  hourlyRate: number;
  /** Capacity range in mm */
  capacityRange: {
    minMm: number;
    maxMm: number;
  };
  /** Last updated timestamp */
  lastUpdated: Date;
  /** Update frequency in days */
  updateFrequencyDays: number;
}

/**
 * Packing standard master data
 */
export interface PackingStandardMaster {
  /** Packing type */
  packingType: 'DOMESTIC' | 'EXPORT';
  /** Parcel/pallet type */
  parcelType: string;
  /** Weight range in kg */
  weightRange: {
    minKg: number;
    maxKg: number | null;
  };
  /** Base cost in ₹ */
  baseCost: number;
  /** Capacity (units per box/pallet) */
  capacity: {
    min: number;
    max: number;
  };
  /** Regional premium percentages */
  regionalPremiums?: {
    EU: number;
    USA: number;
    JAPAN: number;
    OTHER: number;
  };
}

/**
 * Transportation rate master data
 */
export interface TransportationRateMaster {
  /** Transportation type */
  transportationType: 'DOMESTIC' | 'INTERNATIONAL';
  /** Mode */
  mode: string;
  /** Route/region */
  route: string;
  /** Rate per kg in ₹ */
  ratePerKg: number;
  /** Minimum charge in ₹ */
  minimumCharge?: number;
  /** Applicable conditions */
  conditions?: string;
}

/**
 * Testing rate master data
 */
export interface TestingRateMaster {
  /** Test type */
  testType: string;
  /** Test method */
  testMethod: string;
  /** Unit of measurement */
  unit: 'PER_PART' | 'PER_BATCH' | 'PER_AREA' | 'PER_COUPON';
  /** Base rate in ₹ */
  baseRate: number;
  /** Setup cost in ₹ (if applicable) */
  setupCost?: number;
  /** Frequency options */
  frequencyOptions: string[];
}

/**
 * Surface treatment rate master data
 */
export interface SurfaceTreatmentRateMaster {
  /** Treatment type */
  treatmentType: string;
  /** Unit of measurement */
  unit: 'PER_SQ_FT' | 'PER_SQ_IN' | 'PER_PART';
  /** Base rate in ₹ */
  baseRate: number;
  /** Color premiums */
  colorPremiums?: {
    STANDARD: number;
    CUSTOM: number;
    METALLIC: number;
  };
  /** Thickness multipliers */
  thicknessMultipliers?: {
    THIN: number;
    STANDARD: number;
    HEAVY: number;
  };
}

/**
 * Overhead percentage master data
 */
export interface OverheadPercentageMaster {
  /** Volume category */
  volumeCategory: VolumeCategory;
  /** Minimum tonnage per year */
  minTonnage: number;
  /** Maximum tonnage per year (null for unbounded) */
  maxTonnage: number | null;
  /** Base overhead percentage */
  basePercentage: number;
  /** Adjustment conditions */
  adjustments: {
    dedicatedLine?: number;
    sharedFacility?: number;
    newTooling?: number;
    repeatOrder?: number;
    firstTime?: number;
    veryLowVolume?: number;
    partOfFamily?: number;
  };
}

/**
 * Scrap allowance master data
 */
export interface ScrapAllowanceMaster {
  /** Criticality level */
  criticalityLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  /** Base scrap percentage */
  basePercentage: number;
  /** Adjustment conditions */
  adjustments: {
    castingHighRejection?: number;
    machiningHighRejection?: number;
    complexGeometry?: number;
    simpleGeometry?: number;
    highVolume?: number;
    lowVolume?: number;
  };
  /** Description */
  description: string;
}

/**
 * Rejection rate master data
 */
export interface RejectionRateMaster {
  /** Process stage */
  stage: 'CASTING' | 'MACHINING';
  /** Risk level */
  riskLevel: 'VERY_HIGH' | 'HIGH' | 'MEDIUM' | 'LOW';
  /** Rejection percentage */
  rejectionPercentage: number;
  /** Applied multiplier: 1 ÷ (1 - rejectionPercentage) */
  appliedMultiplier: number;
  /** Conditions for this risk level */
  conditions: string[];
}

/**
 * Inventory carrying cost master data
 */
export interface InventoryCarryingCostMaster {
  /** Inventory type */
  inventoryType: 'WIP' | 'RAW_MATERIAL' | 'FINISHED_GOODS';
  /** Average cycle time in days */
  averageCycleTimeDays?: number;
  /** Holding period in months */
  holdingPeriodMonths?: number;
  /** Safety stock in weeks */
  safetyStockWeeks?: number;
  /** Monthly carrying cost percentage */
  monthlyCarryingCostPercentage: number;
  /** Description */
  description: string;
}

/**
 * Furnace capacity factor master data
 */
export interface FurnaceCapacityFactorMaster {
  /** Batch size range */
  batchSizeRange: {
    min: number;
    max: number | null;
  };
  /** Capacity factor multiplier */
  capacityFactor: number;
  /** Reason for this factor */
  reason: string;
}

/**
 * Surface area factor master data
 */
export interface SurfaceAreaFactorMaster {
  /** Surface area range in cm² */
  surfaceAreaRange: {
    min: number;
    max: number | null;
  };
  /** Area factor multiplier */
  areaFactor: number;
  /** Reason for this factor */
  reason: string;
}

/**
 * Rate card update frequency
 */
export enum UpdateFrequency {
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
  QUARTERLY = 'QUARTERLY',
  ANNUAL = 'ANNUAL',
}

/**
 * Rate card metadata
 */
export interface RateCardMetadata {
  /** Rate card name */
  rateCardName: string;
  /** Last updated timestamp */
  lastUpdated: Date;
  /** Update frequency */
  updateFrequency: UpdateFrequency;
  /** Next scheduled update */
  nextScheduledUpdate: Date;
  /** Updated by user */
  updatedBy: string;
  /** Version number */
  version: string;
}

/**
 * Master data validation rule
 */
export interface MasterDataValidationRule {
  /** Field name */
  fieldName: string;
  /** Validation type */
  validationType: 'REQUIRED' | 'RANGE' | 'FORMAT' | 'CUSTOM';
  /** Validation parameters */
  validationParams?: {
    min?: number;
    max?: number;
    format?: string;
    customRule?: string;
  };
  /** Error message */
  errorMessage: string;
}

/**
 * Complete master data configuration
 */
export interface MasterDataConfiguration {
  /** Conversion rates */
  conversionRates: ConversionRateMaster[];
  /** Core rates */
  coreRates: CoreRateMaster[];
  /** Heat treatment rates */
  heatTreatmentRates: HeatTreatmentRateMaster[];
  /** Shot blasting rates */
  shotBlastingRates: ShotBlastingRateMaster[];
  /** Machine rates */
  machineRates: MachineRateMaster[];
  /** Packing standards */
  packingStandards: PackingStandardMaster[];
  /** Transportation rates */
  transportationRates: TransportationRateMaster[];
  /** Testing rates */
  testingRates: TestingRateMaster[];
  /** Surface treatment rates */
  surfaceTreatmentRates: SurfaceTreatmentRateMaster[];
  /** Overhead percentages */
  overheadPercentages: OverheadPercentageMaster[];
  /** Scrap allowances */
  scrapAllowances: ScrapAllowanceMaster[];
  /** Rejection rates */
  rejectionRates: RejectionRateMaster[];
  /** Inventory carrying costs */
  inventoryCarryingCosts: InventoryCarryingCostMaster[];
  /** Metadata */
  metadata: RateCardMetadata;
}

/**
 * Master data update log
 */
export interface MasterDataUpdateLog {
  /** Log ID */
  logId: string;
  /** Rate card name */
  rateCardName: string;
  /** Field updated */
  fieldUpdated: string;
  /** Old value */
  oldValue: unknown;
  /** New value */
  newValue: unknown;
  /** Update reason */
  reason: string;
  /** Updated by user */
  updatedBy: string;
  /** Update timestamp */
  updatedAt: Date;
  /** Affected estimations count */
  affectedEstimations?: number;
}
