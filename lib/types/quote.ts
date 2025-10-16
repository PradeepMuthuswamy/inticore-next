/**
 * Quote and Cost Breakdown Types
 * Based on requirements.md Sections 8, 9, 13-18, 20, 22
 */

import { MaterialGrade, VolumeCategory } from './materials';
import { EstimationOutput } from './estimation';
import { LeakTestMethod } from './machines';

/**
 * Surface treatment type
 */
export enum SurfaceTreatmentType {
  NONE = 'NONE',
  POWDER_COATING = 'POWDER_COATING',
  ANODIZING = 'ANODIZING',
  HARD_ANODIZING = 'HARD_ANODIZING',
  PAINTING = 'PAINTING',
  PLATING = 'PLATING',
  CUSTOM = 'CUSTOM',
}

/**
 * Powder coating color category
 */
export enum PowderCoatingColor {
  STANDARD = 'STANDARD',
  CUSTOM = 'CUSTOM',
  METALLIC = 'METALLIC',
}

/**
 * Powder coating thickness
 */
export enum PowderCoatingThickness {
  THIN = 'THIN',
  STANDARD = 'STANDARD',
  HEAVY = 'HEAVY',
}

/**
 * Powder coating prep method
 */
export enum PowderCoatingPrep {
  LIGHT_CLEANING = 'LIGHT_CLEANING',
  ABRASIVE_BLASTING = 'ABRASIVE_BLASTING',
  CHEMICAL_CONVERSION = 'CHEMICAL_CONVERSION',
}

/**
 * Powder coating configuration
 */
export interface PowderCoatingConfig {
  /** Color category */
  colorCategory: PowderCoatingColor;
  /** Custom color description (if CUSTOM) */
  customColorDescription?: string;
  /** Coating thickness */
  thickness: PowderCoatingThickness;
  /** Prep method */
  prepMethod: PowderCoatingPrep;
  /** Surface area in sq ft */
  surfaceAreaSqFt: number;
}

/**
 * Anodizing type
 */
export enum AnodizingType {
  NORMAL = 'NORMAL',
  HARD = 'HARD',
}

/**
 * Anodizing color
 */
export enum AnodizingColor {
  NATURAL = 'NATURAL',
  COLORED = 'COLORED',
  CUSTOM = 'CUSTOM',
}

/**
 * Anodizing configuration
 */
export interface AnodizingConfig {
  /** Anodizing type */
  type: AnodizingType;
  /** Color */
  color: AnodizingColor;
  /** Custom color description (if CUSTOM) */
  customColorDescription?: string;
  /** Surface area in sq inches */
  surfaceAreaSqIn: number;
  /** Whether masking is required */
  maskingRequired: boolean;
  /** Critical wear surfaces flag */
  criticalWearSurfaces: boolean;
}

/**
 * Paint type
 */
export enum PaintType {
  POLYESTER = 'POLYESTER',
  EPOXY = 'EPOXY',
  SPECIALTY = 'SPECIALTY',
}

/**
 * Painting configuration
 */
export interface PaintingConfig {
  /** Paint type */
  paintType: PaintType;
  /** Number of coats */
  numberOfCoats: number;
  /** Surface area in sq ft */
  surfaceAreaSqFt: number;
  /** Prep method */
  prepMethod: PowderCoatingPrep;
}

/**
 * Plating type
 */
export enum PlatingType {
  NICKEL = 'NICKEL',
  CHROME = 'CHROME',
  GOLD = 'GOLD',
}

/**
 * Plating thickness
 */
export enum PlatingThickness {
  THIN = 'THIN',
  STANDARD = 'STANDARD',
  HEAVY = 'HEAVY',
}

/**
 * Plating configuration
 */
export interface PlatingConfig {
  /** Plating type */
  platingType: PlatingType;
  /** Thickness */
  thickness: PlatingThickness;
  /** Surface area in sq inches */
  surfaceAreaSqIn: number;
}

/**
 * Surface treatment configuration (can have multiple treatments)
 */
export interface SurfaceTreatmentConfig {
  /** List of treatments to apply */
  treatments: {
    type: SurfaceTreatmentType;
    config: PowderCoatingConfig | AnodizingConfig | PaintingConfig | PlatingConfig;
    customDescription?: string;
  }[];
}

/**
 * Test type
 */
export enum TestType {
  LEAK_TESTING = 'LEAK_TESTING',
  RADIOGRAPHY = 'RADIOGRAPHY',
  DYE_PENETRANT = 'DYE_PENETRANT',
  CHEMICAL_TEST = 'CHEMICAL_TEST',
  MECHANICAL_TEST = 'MECHANICAL_TEST',
  ULTRASONIC = 'ULTRASONIC',
  EDDY_CURRENT = 'EDDY_CURRENT',
  THERMAL_IMAGING = 'THERMAL_IMAGING',
}

// LeakTestMethod is imported from './machines' to avoid duplication

/**
 * Radiography method
 */
export enum RadiographyMethod {
  CONVENTIONAL_XRAY = 'CONVENTIONAL_XRAY',
  DIGITAL_RADIOGRAPHY = 'DIGITAL_RADIOGRAPHY',
  SPOT_RADIOGRAPHY = 'SPOT_RADIOGRAPHY',
}

/**
 * Radiography frequency
 */
export enum RadiographyFrequency {
  FULL_100 = 'FULL_100',
  SAMPLE_10 = 'SAMPLE_10',
  SPOT_CHECK = 'SPOT_CHECK',
}

/**
 * DPT coverage
 */
export enum DPTCoverage {
  FULL_SURFACE = 'FULL_SURFACE',
  PARTIAL_CRITICAL = 'PARTIAL_CRITICAL',
  SAMPLE_10 = 'SAMPLE_10',
}

/**
 * DPT frequency
 */
export enum DPTFrequency {
  EVERY_PIECE = 'EVERY_PIECE',
  SAMPLE_10 = 'SAMPLE_10',
  FIRST_OFF_ONLY = 'FIRST_OFF_ONLY',
}

/**
 * Chemical test type
 */
export enum ChemicalTestType {
  IN_HOUSE_SPECTROMETRY = 'IN_HOUSE_SPECTROMETRY',
  THIRD_PARTY_LAB = 'THIRD_PARTY_LAB',
  BATCH_COMPOSITE = 'BATCH_COMPOSITE',
}

/**
 * Chemical test frequency
 */
export enum ChemicalTestFrequency {
  EVERY_PIECE = 'EVERY_PIECE',
  FIRST_MID_LAST = 'FIRST_MID_LAST',
  BATCH_CERTIFICATION = 'BATCH_CERTIFICATION',
}

/**
 * Mechanical test type
 */
export enum MechanicalTestType {
  TENSILE = 'TENSILE',
  HARDNESS = 'HARDNESS',
  BOTH = 'BOTH',
}

/**
 * Testing and inspection configuration
 */
export interface TestingInspectionConfig {
  /** List of tests to perform */
  tests: {
    testType: TestType;
    config: unknown; // Specific config based on test type
  }[];
  /** Overall inspection percentage (e.g., 100%, 50%, 10%) */
  inspectionPercentage: number;
}

/**
 * Criticality level
 */
export enum CriticalityLevel {
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
}

/**
 * Packaging type
 */
export enum PackagingType {
  DOMESTIC = 'DOMESTIC',
  EXPORT = 'EXPORT',
}

/**
 * Parcel type for domestic packaging
 */
export enum ParcelType {
  CORRUGATED_BOX = 'CORRUGATED_BOX',
  CORRUGATED_WOODEN_BRACE = 'CORRUGATED_WOODEN_BRACE',
  WOODEN_CRATE = 'WOODEN_CRATE',
}

/**
 * Pallet type for export packaging
 */
export enum PalletType {
  EURO_PALLET = 'EURO_PALLET',
  STANDARD_PALLET = 'STANDARD_PALLET',
  CUSTOM_PALLET = 'CUSTOM_PALLET',
}

/**
 * Export destination regions
 */
export enum ExportDestination {
  EU = 'EU',
  USA = 'USA',
  JAPAN = 'JAPAN',
  OTHER = 'OTHER',
}

/**
 * Packaging configuration
 */
export interface PackagingConfig {
  /** Packaging type */
  packagingType: PackagingType;
  /** Parcel type (for domestic) */
  parcelType?: ParcelType;
  /** Pallet type (for export) */
  palletType?: PalletType;
  /** Export destination (for export) */
  exportDestination?: ExportDestination;
  /** Units per package */
  unitsPerPackage: number;
  /** Package cost in ₹ */
  packageCost: number;
  /** Special packaging requirements */
  specialRequirements?: string;
}

/**
 * Transportation mode
 */
export enum TransportationMode {
  WITHIN_STATE = 'WITHIN_STATE',
  INTER_STATE = 'INTER_STATE',
  REMOTE_LOCATION = 'REMOTE_LOCATION',
  AIR_FREIGHT = 'AIR_FREIGHT',
  SEA_FREIGHT_FCL = 'SEA_FREIGHT_FCL',
  SEA_FREIGHT_LCL = 'SEA_FREIGHT_LCL',
}

/**
 * Transportation configuration
 */
export interface TransportationConfig {
  /** Transportation mode */
  mode: TransportationMode;
  /** Rate per kg in ₹ */
  ratePerKg: number;
  /** Total weight in kg */
  totalWeightKg: number;
  /** Destination details */
  destinationDetails?: string;
}

/**
 * Cost breakdown by category
 */
export interface CostBreakdown {
  /** Material cost in ₹ */
  materialCost: number;
  /** Conversion cost in ₹ */
  conversionCost: number;
  /** Core cost in ₹ (if applicable) */
  coreCost?: number;
  /** Heat treatment cost in ₹ (if applicable) */
  heatTreatmentCost?: number;
  /** Shot blasting cost in ₹ (if applicable) */
  shotBlastingCost?: number;
  /** Machining cost in ₹ (if applicable) */
  machiningCost?: number;
  /** Surface treatment cost in ₹ (if applicable) */
  surfaceTreatmentCost?: number;
  /** Testing cost in ₹ */
  testingCost: number;
  /** Subtotal before adjustments in ₹ */
  subtotal: number;
  /** Scrap allowance in ₹ */
  scrapAllowance: number;
  /** Cost after scrap in ₹ */
  costAfterScrap: number;
  /** Overhead in ₹ */
  overhead: number;
  /** Cost after overhead in ₹ */
  costAfterOverhead: number;
  /** Inventory carrying cost in ₹ */
  inventoryCarryingCost: number;
  /** Packing cost in ₹ */
  packingCost: number;
  /** Transportation cost in ₹ */
  transportationCost: number;
  /** Total cost per unit in ₹ */
  totalCostPerUnit: number;
}

/**
 * Cost percentage summary
 */
export interface CostPercentageSummary {
  /** Material cost percentage */
  materialPercentage: number;
  /** Manufacturing cost percentage */
  manufacturingPercentage: number;
  /** Quality/Service percentage */
  qualityServicePercentage: number;
  /** Logistics percentage */
  logisticsPercentage: number;
}

/**
 * Quote status
 */
export enum QuoteStatus {
  DRAFT = 'DRAFT',
  UNDER_REVIEW = 'UNDER_REVIEW',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  ISSUED = 'ISSUED',
  ACCEPTED = 'ACCEPTED',
  DECLINED = 'DECLINED',
  EXPIRED = 'EXPIRED',
}

/**
 * Quote document
 */
export interface QuoteDocument {
  /** Quote unique identifier */
  quoteId: string;
  /** Quote reference number */
  quoteReference: string;
  /** Creation date */
  createdAt: Date;
  /** Issued date (if issued) */
  issuedAt?: Date;
  /** Validity period in days */
  validityDays: number;
  /** Expiry date */
  expiryDate: Date;
  /** Created by user */
  createdBy: string;
  /** Quote status */
  status: QuoteStatus;
  /** Estimation output reference */
  estimationOutput: EstimationOutput;
  /** Customer information */
  customer: {
    name: string;
    contactPerson?: string;
    email?: string;
    phone?: string;
    address?: string;
  };
  /** Part summary */
  partSummary: {
    partName: string;
    drawingNumber: string;
    material: MaterialGrade;
    finishedWeight: number;
    asCastWeight: number;
    annualVolume: number;
    batchSize: number;
    heatTreatment?: string;
    surfaceTreatment?: string;
    testing?: string;
  };
  /** Cost breakdown */
  costBreakdown: CostBreakdown;
  /** Cost percentage summary */
  costPercentageSummary: CostPercentageSummary;
  /** Pricing */
  pricing: {
    costPerUnit: number;
    marginPercentage: number;
    marginAmount: number;
    sellingPrice: number;
    totalOrderValue: number;
  };
  /** Volume pricing tiers (if applicable) */
  volumePricingTiers?: {
    volume: number;
    pricePerUnit: number;
    totalValue: number;
  }[];
  /** Terms and conditions */
  termsAndConditions: {
    paymentTerms: string;
    deliveryTerms: string;
    leadTimeWeeks: number;
    warranty: string;
    toolingCost?: string;
    additionalTerms?: string[];
  };
  /** Assumptions */
  assumptions: string[];
  /** Special notes */
  specialNotes?: string;
  /** DFM suggestions (if any) */
  dfmSuggestions?: {
    suggestion: string;
    potentialSavings: number;
  }[];
}

/**
 * Quote approval chain
 */
export interface QuoteApprovalChain {
  /** Quote ID */
  quoteId: string;
  /** Current approval level */
  currentLevel: number;
  /** Required approvals */
  requiredApprovals: {
    level: number;
    role: string;
    approverName?: string;
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    approvedAt?: Date;
    comments?: string;
  }[];
  /** Overall status */
  overallStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
  /** Escalation triggered */
  escalationTriggered: boolean;
  /** Escalation date */
  escalationDate?: Date;
}

/**
 * Customer communication template data
 */
export interface CustomerCommunicationTemplate {
  /** Subject line */
  subject: string;
  /** Email body sections */
  body: {
    greeting: string;
    introduction: string;
    quoteSummary: string;
    costBreakdownTable: string;
    specialNotes: string;
    volumePricing?: string;
    dfmSuggestions?: string;
    closing: string;
    signature: string;
  };
  /** Attachments */
  attachments?: {
    fileName: string;
    fileUrl: string;
  }[];
}

/**
 * First-off part configuration
 */
export interface FirstOffPartConfig {
  /** Whether this is a first-off part */
  isFirstOff: boolean;
  /** Trial run casting cost in ₹ */
  trialRunCastingCost?: number;
  /** Trial run machining cost in ₹ */
  trialRunMachiningCost?: number;
  /** Enhanced testing cost in ₹ */
  enhancedTestingCost?: number;
  /** Engineering review cost in ₹ */
  engineeringReviewCost?: number;
  /** Total first-off premium in ₹ */
  totalFirstOffPremium?: number;
  /** Whether to amortize over future orders */
  amortizeOverFutureOrders: boolean;
}

/**
 * Prototype/sample part configuration
 */
export interface PrototypeConfig {
  /** Whether this is a prototype */
  isPrototype: boolean;
  /** Quantity (typically 1-10) */
  quantity?: number;
  /** Purpose */
  purpose?: string;
  /** Relaxed tolerances flag */
  relaxedTolerances?: boolean;
  /** Special pricing method applied */
  specialPricingApplied?: boolean;
}

/**
 * Quote comparison
 */
export interface QuoteComparison {
  /** Current quote ID */
  currentQuoteId: string;
  /** Previous/similar quote ID */
  comparisonQuoteId: string;
  /** Comparison summary */
  summary: {
    currentCost: number;
    comparisonCost: number;
    costDifference: number;
    percentageDifference: number;
    reasonForDifference: string;
  };
  /** Detailed differences */
  detailedDifferences: {
    category: string;
    currentValue: number;
    comparisonValue: number;
    difference: number;
    explanation: string;
  }[];
  /** Recommendation */
  recommendation: string;
}

/**
 * Quote audit trail entry
 */
export interface QuoteAuditTrailEntry {
  /** Entry ID */
  entryId: string;
  /** Quote ID */
  quoteId: string;
  /** Timestamp */
  timestamp: Date;
  /** User */
  user: string;
  /** Action performed */
  action: string;
  /** Field changed (if applicable) */
  fieldChanged?: string;
  /** Old value */
  oldValue?: unknown;
  /** New value */
  newValue?: unknown;
  /** Comments */
  comments?: string;
}

/**
 * Cost variance analysis (post-production)
 */
export interface CostVarianceAnalysis {
  /** Quote ID */
  quoteId: string;
  /** Analysis date */
  analysisDate: Date;
  /** Quoted values vs actual values */
  variances: {
    category: string;
    quotedCost: number;
    actualCost: number;
    variance: number;
    variancePercentage: number;
    rootCause?: string;
    correctiveAction?: string;
  }[];
  /** Overall variance */
  overallVariance: {
    totalQuotedCost: number;
    totalActualCost: number;
    totalVariance: number;
    totalVariancePercentage: number;
  };
  /** Recommendations for future quotes */
  recommendations: string[];
}

/**
 * DFM (Design for Manufacturability) suggestion
 */
export interface DFMSuggestion {
  /** Suggestion ID */
  suggestionId: string;
  /** Category */
  category: 'GEOMETRY' | 'TOLERANCE' | 'MATERIAL' | 'PROCESS' | 'OTHER';
  /** Description */
  description: string;
  /** Current design issue */
  currentIssue: string;
  /** Suggested improvement */
  suggestedImprovement: string;
  /** Potential cost savings in ₹ */
  potentialSavings: number;
  /** Impact on functionality */
  functionalityImpact: 'NONE' | 'MINOR' | 'SIGNIFICANT';
  /** Requires customer approval */
  requiresApproval: boolean;
}
