/**
 * Calculation Input/Output Types
 * Based on requirements.md Sections 2-12, 15, 19
 */

import { MaterialGrade, VolumeCategory } from './materials';
import { CriticalityLevel } from './quote';

/**
 * Base calculation input interface
 */
export interface BaseCalculationInput {
  /** Calculation unique identifier */
  calculationId: string;
  /** Component weight in kg */
  componentWeight: number;
  /** Annual quantity */
  annualQuantity: number;
  /** Batch size */
  batchSize: number;
}

/**
 * Material cost calculation input
 */
export interface MaterialCostCalculationInput extends BaseCalculationInput {
  /** Finished weight in kg */
  finishedWeight: number;
  /** Material grade */
  materialGrade: MaterialGrade;
  /** Melting loss percentage */
  meltingLossPercentage: number;
  /** Material rate per kg in ₹ */
  ratePerKg: number;
  /** Material cost multiplier */
  materialMultiplier: number;
}

/**
 * Material cost calculation output
 */
export interface MaterialCostCalculationOutput {
  /** Input reference */
  input: MaterialCostCalculationInput;
  /** Finished weight in kg */
  finishedWeight: number;
  /** As-cast weight in kg */
  asCastWeight: number;
  /** Melting loss in kg */
  meltingLossKg: number;
  /** Material cost per unit in ₹ */
  materialCost: number;
  /** Breakdown by component */
  breakdown: {
    baseWeight: number;
    meltingLoss: number;
    rateApplied: number;
    multiplierApplied: number;
  };
}

/**
 * Conversion cost calculation input
 */
export interface ConversionCostCalculationInput extends BaseCalculationInput {
  /** Volume category */
  volumeCategory: VolumeCategory;
  /** Annual tonnage */
  annualTonnage: number;
  /** Whether premium finish is required */
  premiumFinish: boolean;
  /** Whether core is required */
  coreRequired: boolean;
  /** Geometry complexity */
  complexGeometry: boolean;
  /** Whether large mold is used */
  largeMold: boolean;
}

/**
 * Conversion cost calculation output
 */
export interface ConversionCostCalculationOutput {
  /** Input reference */
  input: ConversionCostCalculationInput;
  /** Base rate per kg in ₹ */
  baseRatePerKg: number;
  /** Applied adjustments in ₹/kg */
  adjustments: {
    premiumFinish: number;
    coreRequired: number;
    complexGeometry: number;
    largeMold: number;
    total: number;
  };
  /** Final rate per kg in ₹ */
  finalRatePerKg: number;
  /** Conversion cost per unit in ₹ */
  conversionCost: number;
}

/**
 * Core cost calculation input
 */
export interface CoreCostCalculationInput extends BaseCalculationInput {
  /** Core weight per unit in kg */
  coreWeightKg: number;
  /** Annual core tonnage */
  annualCoreTonnage: number;
  /** Volume category */
  volumeCategory: VolumeCategory;
  /** Complexity multiplier */
  complexityMultiplier: number;
  /** High complexity flag */
  highComplexity: boolean;
  /** Undercuts required */
  undercuts: boolean;
  /** Multi-cavity dies */
  multiCavityDies: boolean;
  /** New tooling required */
  newTooling: boolean;
}

/**
 * Core cost calculation output
 */
export interface CoreCostCalculationOutput {
  /** Input reference */
  input: CoreCostCalculationInput;
  /** Base rate per kg in ₹ */
  baseRatePerKg: number;
  /** Applied adjustments in ₹/kg */
  adjustments: {
    highComplexity: number;
    undercuts: number;
    multiCavityDies: number;
    newTooling: number;
    total: number;
  };
  /** Complexity multiplier */
  complexityMultiplier: number;
  /** Core cost per unit in ₹ */
  coreCost: number;
}

/**
 * Heat treatment cost calculation input
 */
export interface HeatTreatmentCalculationInput extends BaseCalculationInput {
  /** Volume category */
  volumeCategory: VolumeCategory;
  /** Annual tonnage */
  annualTonnage: number;
  /** Heat treatment type */
  htType: 'T6' | 'T5' | 'T4' | 'CUSTOM';
  /** Type multiplier */
  typeMultiplier: number;
  /** Furnace capacity factor */
  furnaceCapacityFactor: number;
}

/**
 * Heat treatment cost calculation output
 */
export interface HeatTreatmentCalculationOutput {
  /** Input reference */
  input: HeatTreatmentCalculationInput;
  /** Base rate per kg in ₹ */
  baseRatePerKg: number;
  /** Type multiplier */
  typeMultiplier: number;
  /** Furnace capacity factor */
  furnaceCapacityFactor: number;
  /** Heat treatment cost per unit in ₹ */
  htCost: number;
}

/**
 * Shot blasting cost calculation input
 */
export interface ShotBlastingCalculationInput extends BaseCalculationInput {
  /** Volume category */
  volumeCategory: VolumeCategory;
  /** Annual tonnage */
  annualTonnage: number;
  /** Blasting media factor */
  mediaFactor: number;
  /** Surface area in cm² */
  surfaceArea: number;
  /** Surface area factor */
  surfaceAreaFactor: number;
}

/**
 * Shot blasting cost calculation output
 */
export interface ShotBlastingCalculationOutput {
  /** Input reference */
  input: ShotBlastingCalculationInput;
  /** Base rate per kg in ₹ */
  baseRatePerKg: number;
  /** Media factor */
  mediaFactor: number;
  /** Surface area factor */
  surfaceAreaFactor: number;
  /** Blasting cost per unit in ₹ */
  blastingCost: number;
}

/**
 * Machining operation cost calculation input
 */
export interface MachiningOperationCalculationInput {
  /** Operation ID */
  operationId: string;
  /** Machine hourly rate in ₹ */
  hourlyRate: number;
  /** Setup time in minutes */
  setupTimeMinutes: number;
  /** Cycle time in minutes */
  cycleTimeMinutes: number;
  /** Batch quantity */
  batchQuantity: number;
  /** Fixture cost in ₹ */
  fixtureCost: number;
}

/**
 * Machining operation cost calculation output
 */
export interface MachiningOperationCalculationOutput {
  /** Input reference */
  input: MachiningOperationCalculationInput;
  /** Setup cost per unit in ₹ */
  setupCostPerUnit: number;
  /** Cycle cost per unit in ₹ */
  cycleCostPerUnit: number;
  /** Fixture cost per unit in ₹ */
  fixtureCostPerUnit: number;
  /** Total operation cost per unit in ₹ */
  totalOperationCost: number;
  /** Calculation breakdown */
  breakdown: {
    setupTimePerUnit: number;
    cycleTimePerUnit: number;
    hourlyRateApplied: number;
  };
}

/**
 * Scrap allowance calculation input
 */
export interface ScrapAllowanceCalculationInput {
  /** Subtotal cost in ₹ */
  subtotalCost: number;
  /** Criticality level */
  criticalityLevel: CriticalityLevel;
  /** Base scrap percentage */
  baseScrapPercentage: number;
  /** Additional adjustments */
  adjustments: {
    castingHighRejection: boolean;
    machiningHighRejection: boolean;
    complexGeometry: boolean;
    simpleGeometry: boolean;
    highVolume: boolean;
    lowVolume: boolean;
  };
}

/**
 * Scrap allowance calculation output
 */
export interface ScrapAllowanceCalculationOutput {
  /** Input reference */
  input: ScrapAllowanceCalculationInput;
  /** Base scrap percentage */
  baseScrapPercentage: number;
  /** Total adjustment to scrap percentage */
  totalAdjustment: number;
  /** Final scrap percentage */
  finalScrapPercentage: number;
  /** Scrap burden in ₹ */
  scrapBurden: number;
  /** Cost after scrap in ₹ */
  costAfterScrap: number;
  /** Formula used: subtotal × (scrap% ÷ (100 - scrap%)) */
  formulaApplied: string;
}

/**
 * Overhead calculation input
 */
export interface OverheadCalculationInput {
  /** Cost after scrap in ₹ */
  costAfterScrap: number;
  /** Annual tonnage */
  annualTonnage: number;
  /** Volume category */
  volumeCategory: VolumeCategory;
  /** Base overhead percentage */
  baseOverheadPercentage: number;
  /** Adjustment conditions */
  adjustments: {
    dedicatedLine: boolean;
    sharedFacility: boolean;
    newTooling: boolean;
    repeatOrder: boolean;
    firstTime: boolean;
    veryLowVolume: boolean;
    partOfFamily: boolean;
  };
}

/**
 * Overhead calculation output
 */
export interface OverheadCalculationOutput {
  /** Input reference */
  input: OverheadCalculationInput;
  /** Base overhead percentage */
  baseOverheadPercentage: number;
  /** Total adjustment to overhead percentage */
  totalAdjustment: number;
  /** Final overhead percentage */
  finalOverheadPercentage: number;
  /** Overhead cost in ₹ */
  overheadCost: number;
  /** Cost after overhead in ₹ */
  costAfterOverhead: number;
}

/**
 * Inventory carrying cost calculation input
 */
export interface InventoryCarryingCostCalculationInput {
  /** Monthly production quantity */
  monthlyProduction: number;
  /** Average cost per unit before final in ₹ */
  averageCostPerUnit: number;
  /** Annual quantity */
  annualQuantity: number;
  /** WIP cycle time in days */
  wipCycleTimeDays: number;
  /** RM holding period in months */
  rmHoldingPeriodMonths: number;
  /** FG safety stock in weeks */
  fgSafetyStockWeeks: number;
  /** Monthly carrying cost percentage */
  monthlyCarryingCostPercentage: number;
}

/**
 * Inventory carrying cost calculation output
 */
export interface InventoryCarryingCostCalculationOutput {
  /** Input reference */
  input: InventoryCarryingCostCalculationInput;
  /** WIP inventory cost per unit in ₹ */
  wipCostPerUnit: number;
  /** Raw material inventory cost per unit in ₹ */
  rmCostPerUnit: number;
  /** Finished goods inventory cost per unit in ₹ */
  fgCostPerUnit: number;
  /** Total inventory carrying cost per unit in ₹ */
  totalInventoryCost: number;
  /** Detailed breakdown */
  breakdown: {
    wip: {
      averageInventory: number;
      averageValue: number;
      monthlyCarryingCost: number;
      annualCarryingCost: number;
    };
    rm: {
      inventoryQuantity: number;
      inventoryValue: number;
      monthlyCarryingCost: number;
      annualCarryingCost: number;
    };
    fg: {
      safetyStock: number;
      inventoryValue: number;
      monthlyCarryingCost: number;
      annualCarryingCost: number;
    };
  };
}

/**
 * Packing cost calculation input
 */
export interface PackingCostCalculationInput {
  /** Annual quantity */
  annualQuantity: number;
  /** Units per box/pallet */
  unitsPerPackage: number;
  /** Package cost in ₹ */
  packageCost: number;
  /** Regional premium percentage (for export) */
  regionalPremiumPercentage?: number;
}

/**
 * Packing cost calculation output
 */
export interface PackingCostCalculationOutput {
  /** Input reference */
  input: PackingCostCalculationInput;
  /** Total packages needed */
  totalPackages: number;
  /** Base package cost in ₹ */
  basePackageCost: number;
  /** Regional premium in ₹ (if applicable) */
  regionalPremium?: number;
  /** Total packing cost in ₹ */
  totalPackingCost: number;
  /** Packing cost per unit in ₹ */
  packingCostPerUnit: number;
}

/**
 * Transportation cost calculation input
 */
export interface TransportationCostCalculationInput {
  /** Total weight in kg */
  totalWeightKg: number;
  /** Rate per kg in ₹ */
  ratePerKg: number;
  /** Annual quantity */
  annualQuantity: number;
  /** Minimum charge in ₹ (if applicable) */
  minimumCharge?: number;
}

/**
 * Transportation cost calculation output
 */
export interface TransportationCostCalculationOutput {
  /** Input reference */
  input: TransportationCostCalculationInput;
  /** Total transportation cost in ₹ */
  totalTransportationCost: number;
  /** Transportation cost per unit in ₹ */
  transportationCostPerUnit: number;
  /** Whether minimum charge was applied */
  minimumChargeApplied: boolean;
}

/**
 * Rejection burden calculation input
 */
export interface RejectionBurdenCalculationInput {
  /** Casting cost per unit in ₹ */
  castingCost: number;
  /** Casting rejection percentage */
  castingRejectionPercentage: number;
  /** Machining cost per unit in ₹ */
  machiningCost: number;
  /** Machining rejection percentage */
  machiningRejectionPercentage: number;
}

/**
 * Rejection burden calculation output
 */
export interface RejectionBurdenCalculationOutput {
  /** Input reference */
  input: RejectionBurdenCalculationInput;
  /** Casting rejection burden in ₹ */
  castingBurden: number;
  /** Machining rejection burden in ₹ */
  machiningBurden: number;
  /** Total rejection burden in ₹ */
  totalRejectionBurden: number;
  /** Formula: cost × (rejection% ÷ (1 - rejection%)) */
  formulaApplied: string;
}

/**
 * Volume sensitivity calculation input
 */
export interface VolumeSensitivityCalculationInput {
  /** Base annual quantity */
  baseAnnualQuantity: number;
  /** Base cost per unit in ₹ */
  baseCostPerUnit: number;
  /** Scenario annual quantities to compare */
  scenarioQuantities: number[];
  /** Component weight in kg */
  componentWeight: number;
  /** Current volume category */
  currentVolumeCategory: VolumeCategory;
}

/**
 * Volume sensitivity scenario result
 */
export interface VolumeSensitivityScenarioResult {
  /** Scenario annual quantity */
  annualQuantity: number;
  /** Scenario annual tonnage */
  annualTonnage: number;
  /** New volume category */
  volumeCategory: VolumeCategory;
  /** Conversion rate change in ₹/kg */
  conversionRateChange: number;
  /** Core rate change in ₹/kg */
  coreRateChange: number;
  /** HT rate change in ₹/kg */
  htRateChange: number;
  /** Overhead percentage change */
  overheadPercentageChange: number;
  /** Total cost per unit in ₹ */
  totalCostPerUnit: number;
  /** Cost difference from base in ₹ */
  costDifference: number;
  /** Percentage difference from base */
  percentageDifference: number;
}

/**
 * Volume sensitivity calculation output
 */
export interface VolumeSensitivityCalculationOutput {
  /** Input reference */
  input: VolumeSensitivityCalculationInput;
  /** Scenario results */
  scenarios: VolumeSensitivityScenarioResult[];
  /** Best volume scenario (lowest cost) */
  bestScenario: VolumeSensitivityScenarioResult;
  /** Worst volume scenario (highest cost) */
  worstScenario: VolumeSensitivityScenarioResult;
}

/**
 * Parameter sensitivity analysis input
 */
export interface ParameterSensitivityInput {
  /** Parameter name */
  parameterName: string;
  /** Current value */
  currentValue: number | string;
  /** New value to test */
  newValue: number | string;
  /** Base cost per unit in ₹ */
  baseCostPerUnit: number;
}

/**
 * Parameter sensitivity analysis output
 */
export interface ParameterSensitivityOutput {
  /** Input reference */
  input: ParameterSensitivityInput;
  /** New cost per unit in ₹ */
  newCostPerUnit: number;
  /** Cost impact in ₹ */
  costImpact: number;
  /** Percentage change */
  percentageChange: number;
  /** Explanation of change */
  explanation: string;
}

/**
 * Complete calculation result
 */
export interface CompleteCalculationResult {
  /** Calculation ID */
  calculationId: string;
  /** Material cost */
  materialCost: MaterialCostCalculationOutput;
  /** Conversion cost */
  conversionCost: ConversionCostCalculationOutput;
  /** Core cost (if applicable) */
  coreCost?: CoreCostCalculationOutput;
  /** Heat treatment cost (if applicable) */
  heatTreatmentCost?: HeatTreatmentCalculationOutput;
  /** Shot blasting cost (if applicable) */
  shotBlastingCost?: ShotBlastingCalculationOutput;
  /** Machining operations costs */
  machiningCosts?: MachiningOperationCalculationOutput[];
  /** Scrap allowance */
  scrapAllowance: ScrapAllowanceCalculationOutput;
  /** Overhead */
  overhead: OverheadCalculationOutput;
  /** Inventory carrying cost */
  inventoryCarryingCost: InventoryCarryingCostCalculationOutput;
  /** Packing cost */
  packingCost: PackingCostCalculationOutput;
  /** Transportation cost */
  transportationCost: TransportationCostCalculationOutput;
  /** Rejection burden (if applicable) */
  rejectionBurden?: RejectionBurdenCalculationOutput;
  /** Total cost per unit in ₹ */
  totalCostPerUnit: number;
  /** Calculation timestamp */
  calculatedAt: Date;
}
