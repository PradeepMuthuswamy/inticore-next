/**
 * Central exports for all constants
 * Master data for the estimation costing system
 */

// Materials
export * from './materials';

// Machines
export * from './machines';

// Navigation
export * from './navigation';

// Conversion Rates
export * from './conversion-rates';

// Surface Treatment
export * from './surface-treatment';

// Testing & Inspection
export * from './testing';

/**
 * Additional shared constants
 */

/**
 * Overhead percentages based on annual tonnage
 * Source: requirements.md Section 10.2
 */
export const OVERHEAD_RATES = {
  HIGH: 0.10, // >10T/year
  MEDIUM: 0.12, // 5-10T/year
  MODERATE: 0.12, // 2-5T/year
  LOW: 0.15, // <2T/year
} as const;

/**
 * Inventory carrying costs
 * Source: requirements.md Section 12
 */
export const INVENTORY_COSTS = {
  CARRYING_RATE: 0.015, // 1.5% per month
  WIP_CYCLE_DAYS: 22.5, // Average 15-30 days
  RM_HOLDING_MONTHS: 1.5, // 1.5-2 months supply
  FG_SAFETY_WEEKS: 3, // 2-4 weeks
} as const;

/**
 * Packaging costs
 * Source: requirements.md Section 11
 */
export const PACKAGING = {
  DOMESTIC: {
    CORRUGATED_BOX: {
      minCost: 300,
      maxCost: 500,
      maxWeight: 20, // kg
      capacity: { min: 50, max: 100 }, // parts
    },
    CORRUGATED_WOODEN_BRACE: {
      minCost: 800,
      maxCost: 1200,
      minWeight: 20,
      maxWeight: 100, // kg
      capacity: { min: 20, max: 50 }, // parts
    },
    WOODEN_CRATE: {
      minCost: 1500,
      maxCost: 3000,
      minWeight: 100, // kg
      capacity: { min: 5, max: 20 }, // parts
    },
  },
  EXPORT: {
    EURO_PALLET: {
      baseCost: 2500,
      dimensions: { length: 1200, width: 800, maxHeight: 1400 }, // mm
    },
    REGIONAL_PREMIUMS: {
      EU: 1.15, // +15%
      USA: { premium: 1.0, phytosanitaryCost: { min: 500, max: 2000 } },
      JAPAN: 1.25, // +25%
      OTHER: 1.0,
    },
  },
} as const;

/**
 * Transportation costs
 * Source: requirements.md Section 11.4
 */
export const TRANSPORTATION = {
  DOMESTIC: {
    WITHIN_STATE: { min: 5, max: 15 }, // ₹/kg
    INTER_STATE: { min: 15, max: 30 }, // ₹/kg
    REMOTE: { min: 30, max: 50 }, // ₹/kg
  },
  INTERNATIONAL: {
    AIR_FREIGHT: { min: 50, max: 150 }, // ₹/kg
    SEA_FREIGHT_FCL: { min: 3, max: 8 }, // ₹/kg
    SEA_FREIGHT_LCL: { min: 8, max: 20 }, // ₹/kg
  },
} as const;

/**
 * First-off part premiums
 * Source: requirements.md Section 17.1
 */
export const FIRST_OFF_COSTS = {
  TRIAL_CASTING: { min: 500, max: 2000 },
  TRIAL_MACHINING: { min: 1000, max: 5000 },
  INSPECTION_PREMIUM: 5, // 5-10x multiplier
  ENGINEERING_REVIEW: { min: 500, max: 1000 },
} as const;

/**
 * Margin and pricing
 */
export const PRICING = {
  DEFAULT_MARGIN: 0.30, // 30%
  QUOTE_VALIDITY_DAYS: 30,
} as const;

/**
 * Application types
 */
export const APPLICATION_TYPES = [
  'Automotive - Safety Critical',
  'Automotive - Non-Safety',
  'Aerospace',
  'Defense',
  'Industrial - Structural',
  'Industrial - General',
  'Medical',
  'Marine',
  'Other',
] as const;

/**
 * Casting methods
 */
export const CASTING_METHODS = [
  { code: 'SAND', label: 'Sand Casting' },
  { code: 'DIE', label: 'Die Casting' },
  { code: 'GRAVITY_DIE', label: 'Gravity Die Casting' },
  { code: 'SQUEEZE', label: 'Squeeze Casting' },
  { code: 'INVESTMENT', label: 'Investment Casting' },
] as const;

/**
 * Surface finish requirements
 */
export const SURFACE_FINISH = [
  { code: 'AS_CAST', label: 'As-cast' },
  { code: 'SHOT_BLASTED', label: 'Shot blasted' },
  { code: 'MACHINED', label: 'Machined' },
  { code: 'POLISHED', label: 'Polished' },
] as const;

/**
 * Quote approval thresholds
 * Source: requirements.md Section 20.1
 */
export const APPROVAL_THRESHOLDS = {
  ESTIMATOR_ONLY: 10000, // < ₹10,000/part
  SENIOR_SALES: 50000, // ₹10,000-₹50,000/part
  BUSINESS_HEAD: Infinity, // > ₹50,000/part
} as const;

/**
 * Quote statuses
 */
export const QUOTE_STATUS = {
  DRAFT: 'draft',
  PENDING_APPROVAL: 'pending_approval',
  APPROVED: 'approved',
  ISSUED: 'issued',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  EXPIRED: 'expired',
} as const;

/**
 * Estimation statuses
 */
export const ESTIMATION_STATUS = {
  DRAFT: 'draft',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  ARCHIVED: 'archived',
} as const;
