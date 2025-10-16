# Constants Library

Master data constants for the estimation costing system. All data extracted from `requirements.md`.

## Files Overview

### 1. **materials.ts**
Material grades with properties and cost multipliers.

**Exports:**
- `MATERIAL_GRADES` - All aluminum alloy grades (A356, ALSi10Mg, ALSi9Mg, LM25, LM6, etc.)
- `MELTING_LOSS_MULTIPLIERS` - Weight-based melting loss calculations
- `NALCO_PREMIUM` - Base material premium (₹15/kg)
- `CUSTOMER_STANDARDS` - ISO, EN, ASTM standards

**Functions:**
- `getMeltingLossMultiplier(weight, precision)` - Calculate melting loss based on component weight

### 2. **machines.ts**
Machine types with hourly rates and specifications.

**Exports:**
- `MACHINES` - All machine configurations (TC1-3, VTL1-3, VMC, HMC, 5-Axis)
- `MACHINE_CATEGORIES` - Machine type groupings
- `SETUP_TIME` - Setup time recommendations
- `LEAK_TESTING` - Leak test rates and methods

**Functions:**
- `getAvailableMachines(diameter)` - Filter machines by part size

### 3. **navigation.ts**
Sidebar navigation menu structure.

**Exports:**
- `NAVIGATION` - Complete application navigation tree with icons

**Functions:**
- `getNavigationBySection(section)` - Get navigation by section
- `getFlatNavigation()` - Get flattened navigation list

### 4. **conversion-rates.ts**
Volume-based conversion cost matrix.

**Exports:**
- `VOLUME_CATEGORIES` - Low, Moderate, Medium, High volume definitions
- `WEIGHT_RANGES` - Component weight categorization
- `CONVERSION_RATES` - Cost matrix (₹/kg) by volume × weight
- `CONVERSION_PREMIUMS` - Premium finish, core, geometry adjustments
- `CORE_RATES` - Core costing by volume category
- `CORE_COMPLEXITY_FACTORS` - Simple, curved, multi-cavity, precision
- `CORE_TYPES` - Hot box, shell, composite, CO2, ceramic
- `HEAT_TREATMENT_RATES` - Volume-based HT rates
- `HEAT_TREATMENT_TYPES` - T6, T5, T4, custom schedules
- `FURNACE_CAPACITY_FACTORS` - Batch size adjustments
- `SHOT_BLASTING_RATES` - Volume-based blasting rates
- `BLASTING_MEDIA` - Steel shot, grit, aluminum oxide, ceramic
- `SURFACE_AREA_FACTORS` - Small, medium, large surface adjustments

**Functions:**
- `getVolumeCategory(annualTonnage)` - Determine volume bracket
- `getWeightRange(weight)` - Determine weight bracket
- `getConversionRate(weight, tonnage)` - Get rate from matrix
- `calculateAnnualTonnage(qty, weight)` - Convert to tonnage

### 5. **surface-treatment.ts**
Surface treatment rates and configurations.

**Exports:**
- `POWDER_COATING` - Colors, thickness, prep methods
- `ANODIZING` - Normal vs hard, colors, special conditions
- `PAINTING` - Paint types, coat configurations
- `PLATING` - Nickel, chrome, gold with thickness options
- `SURFACE_TREATMENT_TYPES` - All available treatments
- `UNIT_CONVERSIONS` - cm² ↔ ft² ↔ in² conversions

**Functions:**
- `calculatePowderCoatingCost(area, thickness, color, prep)`
- `calculateAnodizingCost(area, type, color, conditions)`
- `calculatePaintingCost(area, type, coats, baseRate, prep)`
- `calculatePlatingCost(area, type, thickness)`
- `cm2ToFt2(cm2)` / `cm2ToIn2(cm2)` - Unit conversion helpers

### 6. **testing.ts**
Testing and inspection rates.

**Exports:**
- `LEAK_TESTING` - Manual, pneumatic, automated, hydrostatic
- `RADIOGRAPHY` - Conventional X-ray, digital, spot methods
- `RADIOGRAPHY_FREQUENCY` - Full, 10% sample, spot check
- `DYE_PENETRANT_TEST` - Full surface, partial, sample coverage
- `DPT_FREQUENCY` - Every piece, sampling, first-off only
- `CHEMICAL_TEST` - In-house, third-party, batch composite
- `CHEMICAL_TEST_FREQUENCY` - Every piece, first/mid/last, batch cert
- `MECHANICAL_TEST` - Tensile, hardness tests
- `OTHER_NDT` - Ultrasonic, eddy current, thermal imaging
- `PART_CRITICALITY` - High, medium, low criticality levels
- `REJECTION_RATES` - Casting and machining rejection assumptions

**Functions:**
- `calculateLeakTestingCost(method, batchSize, annualQty)`
- `calculateRadiographyCost(area, method, frequency, batchSize)`
- `calculateDPTCost(area, coverage, frequency)`
- `calculateChemicalTestCost(type, frequency, batchSize)`
- `calculateMechanicalTestCost(type, batchSize)`

### 7. **index.ts**
Central export file with additional shared constants.

**Additional Exports:**
- `OVERHEAD_RATES` - Volume-based overhead percentages
- `INVENTORY_COSTS` - WIP, RM, FG carrying costs
- `PACKAGING` - Domestic and export packaging costs
- `TRANSPORTATION` - Domestic and international shipping rates
- `FIRST_OFF_COSTS` - Trial run and inspection premiums
- `PRICING` - Default margin, quote validity
- `APPLICATION_TYPES` - Automotive, aerospace, industrial, etc.
- `CASTING_METHODS` - Sand, die, gravity die, squeeze
- `SURFACE_FINISH` - As-cast, shot blasted, machined, polished
- `APPROVAL_THRESHOLDS` - Quote approval workflow limits
- `QUOTE_STATUS` - Draft, pending, approved, issued, etc.
- `ESTIMATION_STATUS` - Draft, in progress, completed, archived

## Usage Examples

```typescript
import {
  MATERIAL_GRADES,
  getConversionRate,
  calculatePowderCoatingCost,
  MACHINES,
  PART_CRITICALITY,
} from '@/lib/constants';

// Material selection
const material = MATERIAL_GRADES.A356;
console.log(material.costMultiplier); // 1.0

// Conversion rate lookup
const rate = getConversionRate(5.7, 4.56); // weight: 5.7kg, tonnage: 4.56T
console.log(rate); // ₹120/kg (Medium volume, >5kg weight range)

// Surface treatment calculation
const coatingCost = calculatePowderCoatingCost(
  25, // 25 ft²
  'STANDARD', // 75-100 microns
  'STANDARD', // Standard color
  'ABRASIVE_BLASTING' // Prep method
);
console.log(coatingCost); // ₹1,500

// Machine selection
const availableMachines = getAvailableMachines(450); // 450mm diameter
console.log(availableMachines); // ['TC3', 'VTL1', 'VMC_SMALL', ...]

// Criticality check
const criticality = PART_CRITICALITY.HIGH;
console.log(criticality.scrapAllowance); // 0.05 (5%)
console.log(criticality.mandatoryTests); // ['LEAK_TESTING', 'RADIOGRAPHY', 'MECHANICAL']
```

## Data Sources

All constants are extracted from `/requirements.md` with section references:

- **Section 1**: Mandatory uploads
- **Section 2**: Raw material costing
- **Section 3**: Conversion cost matrix
- **Section 4**: Sand core costing
- **Section 5**: Heat treatment
- **Section 6**: Shot blasting
- **Section 7**: Machining
- **Section 8**: Surface treatment
- **Section 9**: Testing & inspection
- **Section 10**: Scrap & overheads
- **Section 11**: Packaging & logistics
- **Section 12**: Inventory costs
- **Section 14**: Part criticality
- **Section 15**: Rejection rates
- **Section 17**: Special circumstances
- **Section 20**: Approval workflow

## TypeScript Features

- **Const assertions** (`as const`) for immutable data
- **Type exports** for TypeScript intellisense
- **Helper functions** for calculations and lookups
- **Comprehensive JSDoc** comments with source references

## Maintenance

To update rates:
1. Modify the relevant constant file
2. Update the requirements.md reference if needed
3. Verify dependent calculations still work
4. Update this README if structure changes

## Notes

- All currency values in Indian Rupees (₹)
- All weights in kilograms (kg)
- All dimensions in millimeters (mm) unless specified
- All surface areas support multiple units (cm², ft², in²)
