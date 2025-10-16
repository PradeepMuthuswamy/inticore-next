/**
 * Machine Types and Specifications
 * Based on requirements.md Section 7
 */

/**
 * Machine type categories
 */
export enum MachineType {
  TURNING_CENTER = 'TURNING_CENTER',
  VERTICAL_TURNING_LATHE = 'VERTICAL_TURNING_LATHE',
  VERTICAL_MACHINING_CENTER = 'VERTICAL_MACHINING_CENTER',
  HORIZONTAL_MACHINING_CENTER = 'HORIZONTAL_MACHINING_CENTER',
  DRILLING_MILLING = 'DRILLING_MILLING',
  CONVENTIONAL_LATHE = 'CONVENTIONAL_LATHE',
  FIVE_AXIS_MILLING = 'FIVE_AXIS_MILLING',
  CUSTOM_SPM = 'CUSTOM_SPM',
  HAND_OPERATIONS = 'HAND_OPERATIONS',
}

/**
 * Machine size categories
 */
export enum MachineSize {
  SMALL = 'SMALL',
  MEDIUM = 'MEDIUM',
  LARGE = 'LARGE',
  EXTRA_LARGE = 'EXTRA_LARGE',
  COMPACT = 'COMPACT',
}

/**
 * Machine specification details
 */
export interface MachineSpecification {
  /** Machine type */
  type: MachineType;
  /** Machine identifier/code */
  machineCode: string;
  /** Machine display name */
  displayName: string;
  /** Machine size category */
  size: MachineSize;
  /** Hourly rate in ₹ */
  hourlyRate: number;
  /** Minimum diameter/length capacity in mm */
  minCapacityMm: number;
  /** Maximum diameter/length capacity in mm */
  maxCapacityMm: number;
  /** Work envelope dimensions (L×W×H) in mm */
  workEnvelope?: string;
  /** Description of machine capabilities */
  description: string;
  /** Whether machine is currently available */
  isAvailable: boolean;
  /** Machine age in years */
  ageYears?: number;
}

/**
 * Machine selection criteria based on part dimensions
 */
export interface MachineSelectionCriteria {
  /** Minimum diameter/length in mm */
  minDiameterMm: number;
  /** Maximum diameter/length in mm */
  maxDiameterMm: number;
  /** Available machine options for this range */
  availableMachines: MachineSpecification[];
  /** Description of this range */
  rangeDescription: string;
}

/**
 * Machining operation details
 */
export interface MachiningOperation {
  /** Operation unique identifier */
  operationId: string;
  /** Operation description/name */
  operationName: string;
  /** Selected machine for this operation */
  machine: MachineSpecification;
  /** Setup time in minutes */
  setupTimeMinutes: number;
  /** Cycle time per piece in minutes */
  cycleTimeMinutes: number;
  /** Batch quantity */
  batchQuantity: number;
  /** Fixture/tooling cost in ₹ */
  fixtureCost: number;
  /** Whether fixture cost is amortized */
  isFixtureCostAmortized: boolean;
  /** Custom notes for this operation */
  notes?: string;
}

/**
 * Setup time suggestion based on part history
 */
export enum SetupTimeSuggestion {
  NEW_TO_PART = 'NEW_TO_PART',
  SIMILAR_PART = 'SIMILAR_PART',
  DOCUMENTED_SOP = 'DOCUMENTED_SOP',
  CUSTOM = 'CUSTOM',
}

/**
 * Setup time configuration
 */
export interface SetupTimeConfig {
  /** Setup time category */
  category: SetupTimeSuggestion;
  /** Minimum setup time in minutes */
  minTimeMinutes: number;
  /** Maximum setup time in minutes */
  maxTimeMinutes: number;
  /** Description of this category */
  description: string;
}

/**
 * Tool and fixture type
 */
export enum ToolFixtureType {
  STANDARD_TOOL = 'STANDARD_TOOL',
  CUSTOM_FIXTURE = 'CUSTOM_FIXTURE',
  SPECIAL_GAUGES = 'SPECIAL_GAUGES',
  COMBINATION = 'COMBINATION',
}

/**
 * Tool and fixture cost configuration
 */
export interface ToolFixtureCost {
  /** Type of tool/fixture */
  type: ToolFixtureType;
  /** Cost in ₹ */
  cost: number;
  /** Whether cost is amortized over batch */
  isAmortized: boolean;
  /** Amortization period (if applicable) */
  amortizationPeriod?: {
    units: number;
    periodDescription: string;
  };
  /** Description */
  description: string;
}

/**
 * Machining cost calculation input
 */
export interface MachiningCostInput {
  /** List of operations */
  operations: MachiningOperation[];
  /** Whether leak testing is required */
  leakTestingRequired: boolean;
  /** Leak testing configuration (if required) */
  leakTestConfig?: LeakTestConfig;
}

/**
 * Machining operation cost breakdown
 */
export interface MachiningOperationCost {
  /** Operation details */
  operation: MachiningOperation;
  /** Setup cost per unit in ₹ */
  setupCostPerUnit: number;
  /** Cycle cost per unit in ₹ */
  cycleCostPerUnit: number;
  /** Fixture cost per unit in ₹ */
  fixtureCostPerUnit: number;
  /** Total cost per unit in ₹ */
  totalCostPerUnit: number;
}

/**
 * Leak testing method
 */
export enum LeakTestMethod {
  MANUAL = 'MANUAL',
  AUTOMATED = 'AUTOMATED',
  HYDROSTATIC = 'HYDROSTATIC',
}

/**
 * Leak test configuration
 */
export interface LeakTestConfig {
  /** Testing method */
  method: LeakTestMethod;
  /** Hourly rate in ₹ */
  hourlyRate: number;
  /** Parts tested per hour */
  partsPerHour: number;
  /** Setup cost in ₹ (if applicable) */
  setupCost?: number;
  /** Equipment cost in ₹ (if applicable) */
  equipmentCost?: number;
  /** Batch quantity for cost amortization */
  batchQuantity?: number;
}

/**
 * Leak test cost calculation
 */
export interface LeakTestCost {
  /** Test configuration */
  config: LeakTestConfig;
  /** Cost per part in ₹ */
  costPerPart: number;
  /** Setup cost per part in ₹ (if applicable) */
  setupCostPerPart?: number;
  /** Equipment cost per part in ₹ (if applicable) */
  equipmentCostPerPart?: number;
  /** Total cost per part in ₹ */
  totalCostPerPart: number;
}

/**
 * Machining cost calculation output
 */
export interface MachiningCostOutput {
  /** Individual operation costs */
  operationCosts: MachiningOperationCost[];
  /** Leak test cost (if applicable) */
  leakTestCost?: LeakTestCost;
  /** Total machining cost per unit in ₹ */
  totalMachiningCost: number;
  /** Total setup cost per unit in ₹ */
  totalSetupCost: number;
  /** Total cycle cost per unit in ₹ */
  totalCycleCost: number;
  /** Total fixture cost per unit in ₹ */
  totalFixtureCost: number;
}

/**
 * Machine rate update configuration
 */
export interface MachineRateUpdate {
  /** Machine code */
  machineCode: string;
  /** Old hourly rate in ₹ */
  oldHourlyRate: number;
  /** New hourly rate in ₹ */
  newHourlyRate: number;
  /** Reason for rate change */
  reason: string;
  /** Update timestamp */
  updatedAt: Date;
  /** Updated by user */
  updatedBy: string;
}

/**
 * Machine utilization tracking
 */
export interface MachineUtilization {
  /** Machine code */
  machineCode: string;
  /** Total available hours */
  totalAvailableHours: number;
  /** Total utilized hours */
  totalUtilizedHours: number;
  /** Utilization percentage */
  utilizationPercentage: number;
  /** Tracking period */
  period: {
    startDate: Date;
    endDate: Date;
  };
}

/**
 * Machine maintenance schedule
 */
export interface MachineMaintenance {
  /** Machine code */
  machineCode: string;
  /** Last maintenance date */
  lastMaintenanceDate: Date;
  /** Next scheduled maintenance date */
  nextMaintenanceDate: Date;
  /** Maintenance cost impact on hourly rate */
  maintenanceCostImpact: number;
  /** Maintenance notes */
  notes?: string;
}
