/**
 * Complete Estimation Data Structures
 * Based on requirements.md Sections 1-13
 */

import { MaterialGrade, MaterialCostOutput, VolumeCategory } from './materials';
import { MachiningCostOutput } from './machines';

/**
 * Document upload status
 */
export enum DocumentStatus {
  UPLOADED = 'UPLOADED',
  MISSING = 'MISSING',
  PENDING = 'PENDING',
  VALIDATED = 'VALIDATED',
}

/**
 * Mandatory document uploads
 */
export interface MandatoryDocuments {
  /** 2D drawing (PDF/DWG) */
  drawing: {
    status: DocumentStatus;
    fileUrl?: string;
    fileName?: string;
    extractedData?: DrawingExtractedData;
  };
  /** Customer spec sheet */
  specSheet: {
    status: DocumentStatus;
    fileUrl?: string;
    fileName?: string;
    extractedData?: SpecSheetExtractedData;
  };
  /** Email snapshot */
  emailSnapshot: {
    status: DocumentStatus;
    fileUrl?: string;
    fileName?: string;
    extractedData?: EmailExtractedData;
  };
}

/**
 * Data extracted from 2D drawing
 */
export interface DrawingExtractedData {
  /** Overall length in mm */
  length: number;
  /** Overall width in mm */
  width: number;
  /** Overall height in mm */
  height: number;
  /** Surface area in cm² */
  surfaceArea: number;
  /** Weight in kg (if specified) */
  weight?: number;
  /** Material grade (if specified) */
  materialGrade?: MaterialGrade;
  /** Drawing number */
  drawingNumber: string;
  /** Part name */
  partName: string;
}

/**
 * Data extracted from spec sheet
 */
export interface SpecSheetExtractedData {
  /** Standard reference */
  standard: string;
  /** Test types required */
  testTypes: string[];
  /** Tolerance class */
  toleranceClass: string;
  /** Required certifications */
  certifications: string[];
  /** Heat treatment requirement */
  heatTreatmentRequired?: boolean;
  /** Heat treatment type */
  heatTreatmentType?: string;
}

/**
 * Data extracted from email
 */
export interface EmailExtractedData {
  /** Batch size */
  batchSize: number;
  /** Annual volume */
  annualVolume: number;
  /** Application type */
  applicationType: string;
  /** Special conditions/notes */
  specialNotes?: string;
}

/**
 * Casting method
 */
export enum CastingMethod {
  SAND_CASTING = 'SAND_CASTING',
  DIE_CASTING = 'DIE_CASTING',
  GRAVITY_DIE = 'GRAVITY_DIE',
  SQUEEZE_CASTING = 'SQUEEZE_CASTING',
}

/**
 * Casting process configuration
 */
export interface CastingProcessConfig {
  /** Casting method */
  method: CastingMethod;
  /** Whether cores are required (for sand casting) */
  coresRequired?: boolean;
  /** Core details (if required) */
  coreDetails?: CoreDetails;
  /** Number of cavities (for die casting) */
  cavities?: number;
  /** Die material (for gravity die) */
  dieMaterial?: 'DUCTILE_IRON' | 'STEEL';
}

/**
 * Core type
 */
export enum CoreType {
  HOT_BOX = 'HOT_BOX',
  SHELL_CORE = 'SHELL_CORE',
  COMPOSITE_CORE = 'COMPOSITE_CORE',
  CO2_CORE = 'CO2_CORE',
  CERAMIC_CORE = 'CERAMIC_CORE',
  CUSTOM_CORE = 'CUSTOM_CORE',
}

/**
 * Core complexity factor
 */
export enum CoreComplexity {
  SIMPLE_STRAIGHT = 'SIMPLE_STRAIGHT',
  CURVED_ANGLED = 'CURVED_ANGLED',
  MULTI_CAVITY = 'MULTI_CAVITY',
  HIGH_PRECISION = 'HIGH_PRECISION',
}

/**
 * Core details
 */
export interface CoreDetails {
  /** Core type */
  coreType: CoreType;
  /** Core weight per unit in kg */
  coreWeightKg: number;
  /** Annual core tonnage */
  annualCoreTonnage: number;
  /** Core complexity */
  complexity: CoreComplexity;
  /** Volume category for core pricing */
  volumeCategory: VolumeCategory;
  /** Custom core description (if CUSTOM_CORE) */
  customDescription?: string;
}

/**
 * Core cost calculation output
 */
export interface CoreCostOutput {
  /** Core details */
  coreDetails: CoreDetails;
  /** Base rate per kg in ₹ */
  baseRatePerKg: number;
  /** Complexity multiplier */
  complexityMultiplier: number;
  /** Additional adjustments */
  adjustments: number;
  /** Core cost per unit in ₹ */
  coreCostPerUnit: number;
}

/**
 * Heat treatment type
 */
export enum HeatTreatmentType {
  T6 = 'T6',
  T5 = 'T5',
  T4 = 'T4',
  CUSTOM = 'CUSTOM',
}

/**
 * Heat treatment configuration
 */
export interface HeatTreatmentConfig {
  /** Whether heat treatment is required */
  required: boolean;
  /** Heat treatment type */
  type?: HeatTreatmentType;
  /** Custom heat treatment schedule (if CUSTOM) */
  customSchedule?: {
    temperature: number;
    timeHours: number;
    description: string;
  };
  /** Batch size */
  batchSize?: number;
  /** Volume category */
  volumeCategory?: VolumeCategory;
}

/**
 * Heat treatment cost output
 */
export interface HeatTreatmentCostOutput {
  /** Configuration */
  config: HeatTreatmentConfig;
  /** Base rate per kg in ₹ */
  baseRatePerKg: number;
  /** Type multiplier */
  typeMultiplier: number;
  /** Furnace capacity factor */
  furnaceCapacityFactor: number;
  /** Heat treatment cost per unit in ₹ */
  htCostPerUnit: number;
}

/**
 * Surface finish requirement
 */
export enum SurfaceFinish {
  AS_CAST = 'AS_CAST',
  CLEAN_POLISHED = 'CLEAN_POLISHED',
  MEDIUM = 'MEDIUM',
}

/**
 * Shot blasting media
 */
export enum BlastingMedia {
  STEEL_SHOT = 'STEEL_SHOT',
  STEEL_GRIT = 'STEEL_GRIT',
  ALUMINUM_OXIDE = 'ALUMINUM_OXIDE',
  CERAMIC_MEDIA = 'CERAMIC_MEDIA',
}

/**
 * Shot blasting configuration
 */
export interface ShotBlastingConfig {
  /** Whether shot blasting is required */
  required: boolean;
  /** Surface finish requirement */
  surfaceFinish?: SurfaceFinish;
  /** Blasting media */
  media?: BlastingMedia;
  /** Component weight in kg */
  componentWeight?: number;
  /** Surface area in cm² */
  surfaceArea?: number;
  /** Volume category */
  volumeCategory?: VolumeCategory;
}

/**
 * Shot blasting cost output
 */
export interface ShotBlastingCostOutput {
  /** Configuration */
  config: ShotBlastingConfig;
  /** Base rate per kg in ₹ */
  baseRatePerKg: number;
  /** Media factor */
  mediaFactor: number;
  /** Surface area factor */
  surfaceAreaFactor: number;
  /** Blasting cost per unit in ₹ */
  blastingCostPerUnit: number;
}

/**
 * Conversion cost configuration
 */
export interface ConversionCostConfig {
  /** Component weight in kg */
  componentWeight: number;
  /** Annual quantity */
  annualQuantity: number;
  /** Annual tonnage */
  annualTonnage: number;
  /** Volume category */
  volumeCategory: VolumeCategory;
  /** Geometry complexity */
  geometryComplexity?: 'SIMPLE' | 'COMPLEX';
  /** Whether core is required */
  coreRequired?: boolean;
  /** Whether premium finish is required */
  premiumFinish?: boolean;
}

/**
 * Conversion cost output
 */
export interface ConversionCostOutput {
  /** Configuration */
  config: ConversionCostConfig;
  /** Base rate per kg in ₹ */
  baseRatePerKg: number;
  /** Adjustments in ₹/kg */
  adjustments: number;
  /** Final rate per kg in ₹ */
  finalRatePerKg: number;
  /** Conversion cost per unit in ₹ */
  conversionCostPerUnit: number;
}

/**
 * Complete estimation input
 */
export interface EstimationInput {
  /** Estimation unique identifier */
  estimationId: string;
  /** Creation timestamp */
  createdAt: Date;
  /** Created by user */
  createdBy: string;
  /** Mandatory documents */
  documents: MandatoryDocuments;
  /** Part details */
  partDetails: {
    partName: string;
    drawingNumber: string;
    finishedWeight: number;
    materialGrade: MaterialGrade;
    annualVolume: number;
    batchSize: number;
  };
  /** Casting process */
  castingProcess: CastingProcessConfig;
  /** Heat treatment */
  heatTreatment: HeatTreatmentConfig;
  /** Shot blasting */
  shotBlasting: ShotBlastingConfig;
  /** Machining details */
  machining: {
    required: boolean;
    operations?: import('./machines').MachiningOperation[];
    leakTestingRequired?: boolean;
  };
  /** Surface treatment */
  surfaceTreatment: import('./quote').SurfaceTreatmentConfig;
  /** Testing and inspection */
  testingInspection: import('./quote').TestingInspectionConfig;
  /** Part criticality */
  partCriticality: import('./quote').CriticalityLevel;
  /** Packaging */
  packaging: import('./quote').PackagingConfig;
  /** Transportation */
  transportation: import('./quote').TransportationConfig;
  /** Additional notes */
  notes?: string;
}

/**
 * Estimation calculation summary
 */
export interface EstimationCalculationSummary {
  /** Material cost */
  materialCost: MaterialCostOutput;
  /** Conversion cost */
  conversionCost: ConversionCostOutput;
  /** Core cost (if applicable) */
  coreCost?: CoreCostOutput;
  /** Heat treatment cost (if applicable) */
  heatTreatmentCost?: HeatTreatmentCostOutput;
  /** Shot blasting cost (if applicable) */
  shotBlastingCost?: ShotBlastingCostOutput;
  /** Machining cost (if applicable) */
  machiningCost?: MachiningCostOutput;
  /** Surface treatment cost (if applicable) */
  surfaceTreatmentCost?: number;
  /** Testing cost */
  testingCost: number;
  /** Subtotal before adjustments in ₹ */
  subtotal: number;
}

/**
 * Estimation adjustments
 */
export interface EstimationAdjustments {
  /** Scrap allowance percentage */
  scrapAllowancePercentage: number;
  /** Scrap burden in ₹ */
  scrapBurden: number;
  /** Cost after scrap in ₹ */
  costAfterScrap: number;
  /** Overhead percentage */
  overheadPercentage: number;
  /** Overhead cost in ₹ */
  overheadCost: number;
  /** Cost after overhead in ₹ */
  costAfterOverhead: number;
  /** Inventory carrying cost in ₹ */
  inventoryCarryingCost: number;
  /** Packing cost in ₹ */
  packingCost: number;
  /** Transportation cost in ₹ */
  transportationCost: number;
}

/**
 * Complete estimation output
 */
export interface EstimationOutput {
  /** Estimation input reference */
  estimationInput: EstimationInput;
  /** Calculation summary */
  calculationSummary: EstimationCalculationSummary;
  /** Adjustments */
  adjustments: EstimationAdjustments;
  /** Total cost per unit in ₹ */
  totalCostPerUnit: number;
  /** Margin percentage */
  marginPercentage: number;
  /** Margin amount in ₹ */
  marginAmount: number;
  /** Selling price per unit in ₹ */
  sellingPrice: number;
  /** Volume scenarios */
  volumeScenarios?: VolumeScenario[];
  /** Calculation timestamp */
  calculatedAt: Date;
  /** Status */
  status: EstimationStatus;
}

/**
 * Estimation status
 */
export enum EstimationStatus {
  DRAFT = 'DRAFT',
  CALCULATED = 'CALCULATED',
  UNDER_REVIEW = 'UNDER_REVIEW',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  ISSUED = 'ISSUED',
}

/**
 * Volume scenario for sensitivity analysis
 */
export interface VolumeScenario {
  /** Scenario name */
  scenarioName: string;
  /** Annual volume */
  annualVolume: number;
  /** Total cost per unit in ₹ */
  totalCostPerUnit: number;
  /** Selling price per unit in ₹ */
  sellingPrice: number;
  /** Percentage difference from base */
  percentageDifference: number;
  /** Description */
  description: string;
}

/**
 * Estimation validation errors
 */
export interface EstimationValidationError {
  /** Field with error */
  field: string;
  /** Error message */
  message: string;
  /** Error code */
  code: string;
  /** Severity */
  severity: 'ERROR' | 'WARNING' | 'INFO';
}

/**
 * Estimation validation result
 */
export interface EstimationValidationResult {
  /** Whether validation passed */
  isValid: boolean;
  /** List of errors/warnings */
  errors: EstimationValidationError[];
  /** Warnings count */
  warningsCount: number;
  /** Errors count */
  errorsCount: number;
}
