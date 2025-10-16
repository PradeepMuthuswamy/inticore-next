/**
 * Machine types with hourly rates and specifications
 * Source: requirements.md Section 7.2 & Appendix
 */

export const MACHINE_CATEGORIES = {
  TURNING_CENTER: 'Turning Center',
  VTL: 'Vertical Turning Lathe',
  VMC: 'Vertical Machining Center',
  HMC: 'Horizontal Machining Center',
  ADVANCED: 'Advanced',
  MANUAL: 'Manual Operations',
} as const;

export const MACHINES = {
  // Turning Centers
  TC1: {
    code: 'TC1',
    name: 'Turning Center (TC1)',
    category: MACHINE_CATEGORIES.TURNING_CENTER,
    hourlyRate: 300,
    maxDiameter: 200,
    minDiameter: 0,
    description: 'Small precision work',
  },
  TC2: {
    code: 'TC2',
    name: 'Turning Center (TC2)',
    category: MACHINE_CATEGORIES.TURNING_CENTER,
    hourlyRate: 350,
    maxDiameter: 400,
    minDiameter: 200,
    description: 'Medium work',
  },
  TC3: {
    code: 'TC3',
    name: 'Turning Center (TC3)',
    category: MACHINE_CATEGORIES.TURNING_CENTER,
    hourlyRate: 450,
    maxDiameter: 600,
    minDiameter: 400,
    description: 'Larger work',
  },

  // Vertical Turning Lathes
  VTL1: {
    code: 'VTL1',
    name: 'VTL1',
    category: MACHINE_CATEGORIES.VTL,
    hourlyRate: 600,
    maxDiameter: 500,
    minDiameter: 400,
    description: 'Standard precision',
  },
  VTL2: {
    code: 'VTL2',
    name: 'VTL2',
    category: MACHINE_CATEGORIES.VTL,
    hourlyRate: 800,
    maxDiameter: 1000,
    minDiameter: 600,
    description: 'Larger work',
  },
  VTL3: {
    code: 'VTL3',
    name: 'VTL3',
    category: MACHINE_CATEGORIES.VTL,
    hourlyRate: 1000,
    maxDiameter: 1500,
    minDiameter: 1000,
    description: 'Heavy work',
  },

  // Vertical Machining Centers
  VMC_SMALL: {
    code: 'VMC_SMALL',
    name: 'VMC Small (450x450mm)',
    category: MACHINE_CATEGORIES.VMC,
    hourlyRate: 700,
    maxDiameter: 400,
    minDiameter: 200,
    description: 'Compact work',
    workingArea: '450×450mm',
  },
  VMC_MEDIUM: {
    code: 'VMC_MEDIUM',
    name: 'VMC Medium (800x500mm)',
    category: MACHINE_CATEGORIES.VMC,
    hourlyRate: 900,
    maxDiameter: 600,
    minDiameter: 400,
    description: 'Medium work',
    workingArea: '800×500mm',
  },
  VMC_LARGE: {
    code: 'VMC_LARGE',
    name: 'VMC Large (1000x700mm)',
    category: MACHINE_CATEGORIES.VMC,
    hourlyRate: 1200,
    maxDiameter: 1000,
    minDiameter: 600,
    description: 'Large work',
    workingArea: '1000×700mm',
  },
  VMC_XL: {
    code: 'VMC_XL',
    name: 'VMC Extra Large (2000x1200mm)',
    category: MACHINE_CATEGORIES.VMC,
    hourlyRate: 1500,
    maxDiameter: 1500,
    minDiameter: 1000,
    description: 'Extra-large work',
    workingArea: '2000×1200mm',
  },

  // Horizontal Machining Centers
  HMC_300: {
    code: 'HMC_300',
    name: 'HMC (300x300)',
    category: MACHINE_CATEGORIES.HMC,
    hourlyRate: 1500,
    maxDiameter: 600,
    minDiameter: 400,
    description: 'Compact precision',
    workingArea: '300×300mm',
  },
  HMC_500: {
    code: 'HMC_500',
    name: 'HMC (500x500)',
    category: MACHINE_CATEGORIES.HMC,
    hourlyRate: 2000,
    maxDiameter: 1000,
    minDiameter: 600,
    description: 'Medium precision',
    workingArea: '500×500mm',
  },
  HMC_1000: {
    code: 'HMC_1000',
    name: 'HMC (1000x1000)',
    category: MACHINE_CATEGORIES.HMC,
    hourlyRate: 2500,
    maxDiameter: 1500,
    minDiameter: 1000,
    description: 'Large precision',
    workingArea: '1000×1000mm',
  },

  // Advanced
  FIVE_AXIS: {
    code: 'FIVE_AXIS',
    name: '5-Axis Milling',
    category: MACHINE_CATEGORIES.ADVANCED,
    hourlyRate: 3000,
    maxDiameter: 2000,
    minDiameter: 1500,
    description: 'Complex multi-axis',
  },
  SPM_CUSTOM: {
    code: 'SPM_CUSTOM',
    name: 'Custom SPM',
    category: MACHINE_CATEGORIES.ADVANCED,
    hourlyRate: 0, // TBD
    maxDiameter: null,
    minDiameter: null,
    description: 'Specialized',
  },

  // Manual Operations
  DRILLING_MILLING: {
    code: 'DRILLING_MILLING',
    name: 'Drilling/Milling',
    category: MACHINE_CATEGORIES.MANUAL,
    hourlyRate: 400,
    maxDiameter: 200,
    minDiameter: 0,
    description: 'Manual drilling and milling',
  },
  HAND_OPERATIONS: {
    code: 'HAND_OPERATIONS',
    name: 'Hand Operations',
    category: MACHINE_CATEGORIES.MANUAL,
    hourlyRate: 150,
    maxDiameter: 200,
    minDiameter: 0,
    description: 'Manual operations',
  },
  CONVENTIONAL_LATHE: {
    code: 'CONVENTIONAL_LATHE',
    name: 'Conventional Lathe',
    category: MACHINE_CATEGORIES.MANUAL,
    hourlyRate: 250,
    maxDiameter: 400,
    minDiameter: 200,
    description: 'Manual lathe work',
  },
} as const;

export type MachineCode = keyof typeof MACHINES;

/**
 * Get available machines based on part diameter/length
 */
export function getAvailableMachines(diameter: number): MachineCode[] {
  return Object.entries(MACHINES)
    .filter(([_, machine]) => {
      if (machine.minDiameter === null || machine.maxDiameter === null) {
        return false; // Skip machines with no diameter range
      }
      return diameter >= machine.minDiameter && diameter <= machine.maxDiameter;
    })
    .map(([code]) => code as MachineCode);
}

/**
 * Setup time recommendations based on conditions
 */
export const SETUP_TIME = {
  NEW_TO_PART: { min: 60, max: 90, description: 'Machine new to part' },
  SIMILAR_PART: { min: 30, max: 45, description: 'Previously run similar part' },
  DOCUMENTED_SOP: { min: 15, max: 30, description: 'Documented SOP available' },
} as const;

/**
 * Machining leak testing rates (for machining operations)
 * Source: requirements.md Section 7.5
 * Note: For comprehensive leak testing, see testing.ts
 */
export const MACHINING_LEAK_TESTING = {
  MANUAL: {
    type: 'Manual leak test',
    hourlyRate: 200,
    partsPerHour: 2,
    unitCost: 100, // ₹200/hr ÷ 2 parts/hour
  },
  AUTOMATED: {
    type: 'Automated leak test',
    hourlyRate: 250,
    partsPerHour: 4,
    setupCost: 1000,
    unitCost: 62.5, // ₹250/hr ÷ 4 parts/hour
  },
  HYDROSTATIC: {
    type: 'High-pressure hydrostatic',
    hourlyRate: 300,
    partsPerHour: 1,
    equipmentCost: 2000,
    unitCost: 300, // ₹300/hr ÷ 1 part/hour
  },
} as const;
