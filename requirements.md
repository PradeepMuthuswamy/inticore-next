# Estimation Costing Master Document - Extended

## Complete Selection Reference with All Conditions & Value Assignments

---

## SECTION 1: MANDATORY UPLOADS FOR ESTIMATION

### 1.1 2D Drawing (Mandatory)

**Purpose:** Base documentation for all estimation parameters
**Selection Status:** Yes/No (Validated before proceeding)

- **IF** Drawing is provided → Extract: L, W, H, material grade, surface area
- **BUT IF** Drawing is missing → System blocks progression; user must upload
- **Value Assignment:** PDF/DWG file with minimum resolution 300 DPI for dimension extraction

### 1.2 Customer Spec Sheet / Standards (Mandatory)

**Purpose:** Defines inspection, testing, and tolerance requirements
**Selection Status:** Yes/No (Validated before proceeding)

- **IF** Spec sheet provided → Extract: Test types required, tolerance class, certifications
- **BUT IF** No spec sheet → System prompts for manual entry of test requirements
- **Possible Values:**
  - ISO 8062 (Sand Casting Standards)
  - EN 1706 (Aluminium alloy castings)
  - ASTM B26 (Aluminum Casting Quality)
  - Customer-specific standard (text field)
  - No formal standard (default basic inspection)

### 1.3 Email Snapshot (Mandatory)

**Purpose:** Captures application context and production parameters
**Selection Status:** Yes/No (Validated before proceeding)

- **IF** Email provided → Extract: Batch size, annual volume, application type
- **BUT IF** Email missing → System prompts for manual data entry
- **Contains Information On:**
  - Application type (select from predefined list)
  - Batch size (numeric)
  - Annual volume (numeric)
  - Any special conditions/notes

### 1.4 Packing Standards (Internal/External)

**Selection Status:** Dropdown

- **IF** Domestic (Internal)
  - **Value Assignment:** Standard corrugated box, wooden skid, ₹500–₹2,000 per shipment
  - **BUT IF** Part weight > 50 kg → Wooden crate required (+₹1,500)
- **IF** Export (External)
  - **Value Assignment:** Euro pallet, export-grade packaging, ₹2,000–₹5,000 per shipment
  - **BUT IF** Destination is listed → Apply region-specific packaging cost (+5–15%)

### 1.5 Raw Material Rates Master (Linked to LME/NALCO)

**Selection Status:** Dropdown + Manual Override

- **Options:**
  - A356 (AlSi7Mg)
  - ALSi7Mg
  - ALSi10Mg
  - ALSi9Mg
  - ALSi12
  - LM25
  - LM6
- **IF** Grade selected → Pull current NALCO rate
  - **Value Assignment:** NALCO base price + ₹15/kg premium
- **BUT IF** Custom rate needed → Override allowed (Admin only)
  - **Value Assignment:** User-entered ₹/kg (logged for audit)

---

## SECTION 2: RAW MATERIAL COSTING - DETAILED CONDITIONS

### 2.1 Material Grade Selection

**Selection Status:** Dropdown

- **Available Grades:**

  1. **A356 (AlSi7Mg)**

     - **Density:** 2.68 g/cm³
     - **Melting Loss:** Calculated below
     - **Typical Application:** Automotive parts, pump housings
     - **Cost Multiplier:** 1.0x (baseline)

  2. **ALSi10Mg**

     - **Density:** 2.67 g/cm³
     - **Melting Loss:** Higher due to Mg content
     - **Typical Application:** Structural parts, aerospace
     - **Cost Multiplier:** 1.15x

  3. **ALSi9Mg**

     - **Density:** 2.67 g/cm³
     - **Melting Loss:** Moderate
     - **Typical Application:** General purpose
     - **Cost Multiplier:** 1.10x

  4. **LM25 (A356 equivalent)**

     - **Density:** 2.68 g/cm³
     - **Melting Loss:** Standard
     - **Typical Application:** Indian market standard
     - **Cost Multiplier:** 0.95x

  5. **LM6 (ALSi5Cu)**
     - **Density:** 2.75 g/cm³
     - **Melting Loss:** Higher due to copper
     - **Typical Application:** High-strength applications
     - **Cost Multiplier:** 1.25x

### 2.2 Melting Loss Calculation

**Selection Logic:** Based on Component Weight

- **IF** Weight ≤ 0.5 kg → Melting Loss = 8%
  - **Reason:** Higher ratio of gate/riser to part weight
  - **Applied Multiplier:** 1.087x (1 ÷ (1 - 0.08))
- **BUT IF** Weight 0.5–1 kg → Melting Loss = 6–7% (user selects precision level)
  - **IF** Lower precision (commercial tolerances) → 6% loss
    - **Applied Multiplier:** 1.064x
  - **BUT IF** Higher precision (tight tolerances) → 7% loss
    - **Applied Multiplier:** 1.075x
- **BUT IF** Weight ≥ 10 kg → Melting Loss = 5%
  - **Reason:** Efficient gate/riser design for large parts
  - **Applied Multiplier:** 1.053x

### 2.3 Material Cost Formula

**Formula:**

```
Material Cost Per Unit = (Finished Weight × (1 + Melting Loss %)) × NALCO Rate × Material Multiplier
```

**Worked Example:**

- Finished Weight: 5.7 kg
- Material Grade: A356
- Melting Loss: 5%
- NALCO Rate: ₹400/kg
- Material Multiplier: 1.0
- **Calculation:**
  - As-cast Weight = 5.7 × 1.05 = 5.985 kg
  - Material Cost = 5.985 × ₹400 × 1.0 = **₹2,394**

---

## SECTION 3: CONVERSION COST MATRIX - DETAILED CONDITIONS

### 3.1 Volume Category Selection

**Selection Status:** Auto-calculated from Annual Quantity × Component Weight

- **IF** Total annual tonnage < 2T → Category = "Low Volume"
- **BUT IF** Total annual tonnage 2–5T → Category = "Moderate"
- **BUT IF** Total annual tonnage 5–10T → Category = "Medium"
- **BUT IF** Total annual tonnage > 10T → Category = "High"

### 3.2 Weight Range Selection

**Selection Status:** Auto-determined from Finished Weight

- **IF** Component weight < 0.5 kg → Use row: "< 0.5 kg"
- **BUT IF** Component weight 0.5–1 kg → Use row: "0.5–1 kg"
- **BUT IF** Component weight 1–5 kg → Use row: "1–5 kg"
- **BUT IF** Component weight > 5 kg → Use row: "> 5 kg"

### 3.3 Conversion Cost Selection

**Formula:** Weight × Rate from appropriate cell
**Complete Matrix with Conditions:**

| Weight   | Low Vol (<2T) | Moderate (2–5T) | Medium (5–10T) | High (>10T) | **Conditions**                                                                               |
| -------- | ------------- | --------------- | -------------- | ----------- | -------------------------------------------------------------------------------------------- |
| < 0.5 kg | ₹200/kg       | ₹180/kg         | ₹160/kg        | ₹140/kg     | **IF** Premium finish → +₹20/kg<br>**BUT IF** Standard finish → No premium                   |
| 0.5–1 kg | ₹180/kg       | ₹160/kg         | ₹140/kg        | ₹120/kg     | **IF** Core required → +₹15/kg<br>**BUT IF** No core → Standard rate                         |
| 1–5 kg   | ₹160/kg       | ₹140/kg         | ₹120/kg        | ₹100/kg     | **IF** Complex geometry → +₹30/kg<br>**BUT IF** Simple geometry → Standard rate              |
| > 5 kg   | ₹140/kg       | ₹120/kg         | ₹100/kg        | ₹90/kg      | **IF** Large mold → -₹10/kg (economies of scale)<br>**BUT IF** Standard size → Standard rate |

### 3.4 Conversion Cost Worked Example

- Component Weight: 5.7 kg
- Annual Quantity: 800 units
- Annual Tonnage: 5.7 × 800 ÷ 1000 = 4.56 T
- **Volume Category Selection:** "Moderate" (2–5T threshold exceeded to medium)
- **Actually Selects:** "Medium (5–10T)" category
- **Weight Range:** 1–5 kg → NO, use "> 5 kg" row? NO, 5.7 > 5, so use "> 5 kg"
- **Actually:** 5.7 kg falls in "1–5 kg" range (< 5.7)
- **Conversion Rate:** ₹120/kg (Medium, > 5 kg row)
- **Geometry:** Complex (casting with cores) → +₹30/kg
- **Final Rate:** ₹150/kg
- **Conversion Cost:** 5.7 kg × ₹150 = **₹855/unit**

---

## SECTION 4: SAND CORE COSTING - DETAILED CONDITIONS

### 4.1 Core Requirement Selection

**Selection Status:** Yes/No Dropdown

- **IF** Core required = Yes
  - Proceed to Section 4.2
- **BUT IF** Core required = No
  - Skip to next section; Cost = ₹0

### 4.2 Core Type Selection

**Selection Status:** Dropdown

- **Options:**
  1. **Hot Box Core** - High precision, high cost
  2. **Shell Core** - Standard production
  3. **Composite Core** - Multiple materials
  4. **CO2 Core** - Rapid setting
  5. **Ceramic Core** - High-temperature applications
  6. **Custom Core** - Application-specific (manual entry)

### 4.3 Volume Category for Core Costing

**Selection Status:** Auto-calculated from Annual Quantity × Core Weight

- **IF** Annual core tonnage > 10T → Category = "High"
  - **Rate: ₹18/kg**
  - **IF** Core complexity is high → +₹5/kg
  - **BUT IF** Core complexity is standard → No adjustment
- **BUT IF** Annual core tonnage 5–10T → Category = "Medium"
  - **Rate: ₹20/kg**
  - **IF** Core requires undercuts → +₹8/kg
  - **BUT IF** No undercuts → No adjustment
- **BUT IF** Annual core tonnage 2–5T → Category = "Moderate"
  - **Rate: ₹25/kg**
  - **IF** Multi-cavity dies → -₹3/kg (shared cost)
  - **BUT IF** Single cavity → No adjustment
- **BUT IF** Annual core tonnage < 2T → Category = "Low"
  - **Rate: ₹30–35/kg**
  - **IF** New tooling required → +₹10/kg
  - **BUT IF** Existing tooling → No adjustment

### 4.4 Sand Core Cost Calculation

**Formula:**

```
Core Cost Per Unit = Core Weight × Rate/kg × (Complexity Factor)
```

**Complexity Factor:**

- **IF** Simple/Straight core → 1.0x
- **BUT IF** Curved/Angled core → 1.15x
- **BUT IF** Multi-cavity core → 1.25x
- **BUT IF** High-precision core → 1.35x

**Worked Example:**

- Core Weight: 0.8 kg/unit
- Annual Quantity: 800 units
- Annual Core Tonnage: 0.8 × 800 ÷ 1000 = 0.64 T
- **Volume Category:** Low (< 2T)
- **Base Rate:** ₹32/kg
- **Core Complexity:** Multi-cavity → 1.25x
- **Core Cost:** 0.8 × ₹32 × 1.25 = **₹32/unit**

---

## SECTION 5: HEAT TREATMENT COST - DETAILED CONDITIONS

### 5.1 Heat Treatment Requirement Selection

**Selection Status:** Yes/No Dropdown

- **IF** Heat treatment required = Yes
  - Proceed to Section 5.2
- **BUT IF** Heat treatment required = No
  - Skip; Cost = ₹0
- **BUT IF** "Depends on customer spec" → Check Spec Sheet field
  - **IF** Spec mandates HT → Treat as "Yes"
  - **BUT IF** HT optional → Default to "No", allow user override

### 5.2 Heat Treatment Type Selection

**Selection Status:** Dropdown

- **Options:**

  1. **T6 (Solution Heat Treated + Aged)**

     - **Typical For:** A356, ALSi7Mg
     - **Temperature:** 520°C + aging
     - **Cost Multiplier:** 1.0x (baseline)
     - **Time Cycle:** 18–24 hours

  2. **T5 (As-cast + Aged)**

     - **Typical For:** Less demanding applications
     - **Temperature:** Aging only (155°C)
     - **Cost Multiplier:** 0.6x
     - **Time Cycle:** 4–8 hours

  3. **T4 (Solution Heat Treated)**

     - **Typical For:** Maximum ductility
     - **Temperature:** 520°C soak only
     - **Cost Multiplier:** 1.15x
     - **Time Cycle:** 12–16 hours

  4. **Custom HT Schedule**
     - **Manual Entry:** User inputs temperature, time
     - **Cost Multiplier:** 1.3x (premium for custom)

### 5.3 Volume Category for Heat Treatment

**Selection Status:** Auto-calculated from Annual Tonnage

- **IF** Annual tonnage > 10T → Category = "High"
  - **Base Rate: ₹20/kg**
- **BUT IF** Annual tonnage 5–10T → Category = "Medium"
  - **Base Rate: ₹30/kg**
- **BUT IF** Annual tonnage 2–5T → Category = "Moderate"
  - **Base Rate: ₹25/kg**
- **BUT IF** Annual tonnage < 2T → Category = "Low"
  - **Base Rate: ₹35–40/kg**

### 5.4 Heat Treatment Cost Calculation

**Formula:**

```
HT Cost Per Unit = Component Weight × Rate/kg × HT Type Multiplier × Furnace Capacity Factor
```

**Furnace Capacity Factor:**

- **IF** Batch size > 500 units → 0.9x (economy of scale)
- **BUT IF** Batch size 100–500 → 1.0x
- **BUT IF** Batch size < 100 → 1.25x (underutilized furnace)

**Worked Example:**

- Component Weight: 5.7 kg
- Annual Tonnage: 4.56 T
- Heat Treatment Type: T6
- Batch Size: 150 units
- **Volume Category:** Medium (5–10T range)
- **Base Rate:** ₹30/kg
- **Type Multiplier:** 1.0x
- **Furnace Factor:** 1.0x (100–500 range)
- **HT Cost:** 5.7 × ₹30 × 1.0 × 1.0 = **₹171/unit**

---

## SECTION 6: SHOT BLASTING COST - DETAILED CONDITIONS

### 6.1 Shot Blasting Requirement Selection

**Selection Status:** Yes/No Dropdown

- **IF** Surface finish required = "As-cast" → No shot blasting; Cost = ₹0
- **BUT IF** Surface finish = "Clean/Polished" → Mandatory shot blasting
- **BUT IF** Surface finish = "Medium" → Optional; user selects

### 6.2 Blasting Media Selection

**Selection Status:** Dropdown (IF shot blasting = Yes)

- **Options:**

  1. **Steel Shot**

     - **Cost Factor:** 1.0x (baseline)
     - **Best for:** Heavy contaminant removal
     - **Reusability:** 10–15 uses

  2. **Steel Grit**

     - **Cost Factor:** 1.05x
     - **Best for:** Fast removal, smooth finish
     - **Reusability:** 8–12 uses

  3. **Aluminum Oxide**

     - **Cost Factor:** 1.15x
     - **Best for:** Fine finish, aerospace
     - **Reusability:** 5–8 uses

  4. **Ceramic Media**
     - **Cost Factor:** 1.25x
     - **Best for:** Precision parts, medical
     - **Reusability:** 3–5 uses

### 6.3 Volume Category for Shot Blasting

**Selection Status:** Auto-calculated

- **IF** Annual tonnage > 10T → Category = "High"
  - **Rate: ₹10–15/kg**
  - **IF** Steel shot (reusable) → ₹12/kg
  - **BUT IF** Ceramic (single-use) → ₹15/kg
- **BUT IF** Annual tonnage 5–10T → Category = "Medium"
  - **Rate: ₹20/kg**
- **BUT IF** Annual tonnage < 5T → Category = "Low"
  - **Rate: ₹25/kg**

### 6.4 Shot Blasting Cost Calculation

**Formula:**

```
Blasting Cost = Component Weight × Rate/kg × Media Factor × Surface Area Factor
```

**Surface Area Factor:**

- **IF** Surface area < 100 cm² → 0.8x (less material needed)
- **BUT IF** Surface area 100–500 cm² → 1.0x
- **BUT IF** Surface area > 500 cm² → 1.2x (more coverage needed)

**Worked Example:**

- Component Weight: 5.7 kg
- Annual Tonnage: 4.56 T → Medium category
- Blasting Media: Steel shot
- Surface Area: 250 cm²
- **Base Rate:** ₹20/kg
- **Media Factor:** 1.0x
- **Surface Factor:** 1.0x
- **Blasting Cost:** 5.7 × ₹20 × 1.0 × 1.0 = **₹114/unit**

---

## SECTION 7: MACHINING COST - DETAILED CONDITIONS

### 7.1 Machining Requirement Selection

**Selection Status:** Yes/No Dropdown

- **IF** Machining required = No → Cost = ₹0
- **BUT IF** Machining required = Yes → Proceed to Section 7.2

### 7.2 Machine Type Selection

**Selection Status:** Dropdown (Dynamic list based on part dimensions)

**Machine Selection Logic:**

#### **IF** Diameter/Length ≤ 200 mm

- **Available Options:**
  1. Turning Center (TC1) - ₹300/hr
  2. Drilling/Milling - ₹400/hr
  3. Hand operations - ₹150/hr

#### **BUT IF** Diameter 200–400 mm

- **Available Options:**
  1. Turning Center (TC2) - ₹350/hr
  2. VMC (small) - ₹700/hr
  3. Conventional Lathe - ₹250/hr

#### **BUT IF** Diameter 400–600 mm

- **Available Options:**
  1. Turning Center (TC3) - ₹450/hr
  2. VTL1 - ₹600/hr
  3. VMC (medium) - ₹900/hr

#### **BUT IF** Diameter 600–1000 mm

- **Available Options:**
  1. VTL2 - ₹800/hr
  2. VMC (large) - ₹1,200/hr
  3. HMC (500×500) - ₹2,000/hr

#### **BUT IF** Diameter 1000–1500 mm

- **Available Options:**
  1. VTL3 - ₹1,000/hr
  2. VMC (extra large) - ₹1,500/hr
  3. HMC (1000×1000) - ₹2,500/hr

#### **BUT IF** Diameter > 1500 mm OR Complex multi-axis

- **Available Options:**
  1. 5-Axis Milling - ₹3,000/hr
  2. Custom SPM - Rate TBD
  3. Manual entry required

### 7.3 Operation Definition

**Selection Status:** For each operation, user defines:

#### **Setup Time Selection**

- **Conditions:**
  - **IF** Machine new to part → 60–90 min
  - **BUT IF** Machine previously run similar part → 30–45 min
  - **BUT IF** Documented SOP available → 15–30 min

#### **Cycle Time Selection**

- **Conditions:**
  - **IF** Simple operation (single feature) → User enters manual estimate
  - **BUT IF** Complex operation (multiple features) → System suggests based on part geometry
  - **BUT IF** SPM/High-speed operation → Automatically optimized

#### **Tool/Fixture Cost Selection**

- **Conditions:**
  - **IF** Standard tool (in-stock) → ₹0 (amortized)
  - **BUT IF** Custom fixture required → ₹500–₹50,000 (project-specific)
  - **BUT IF** Special gauges needed → +₹1,000–₹10,000

### 7.4 Machining Cost Per Operation

**Formula:**

```
Operation Cost = ((Setup Time ÷ Batch Qty) + Cycle Time) × Hourly Rate + Fixture Cost
```

**Multi-Operation Example:**

**Operation 1: Facing on VTL**

- Setup Time: 45 min
- Cycle Time: 8 min/piece
- Batch Qty: 150 units
- Rate: ₹600/hr
- Fixture Cost: ₹5,000
- **Cost = ((45 ÷ 150) + 8) × 600 ÷ 60 + (5,000 ÷ 150)**
  - = (0.3 + 8) × 10 + 33.33
  - = 83.33 + 33.33
  - = **₹116.66/unit**

**Operation 2: Drilling on CNC**

- Setup Time: 30 min
- Cycle Time: 3 min/piece
- Batch Qty: 150 units
- Rate: ₹900/hr
- Fixture Cost: ₹2,000
- **Cost = ((30 ÷ 150) + 3) × 900 ÷ 60 + (2,000 ÷ 150)**
  - = (0.2 + 3) × 15 + 13.33
  - = 48 + 13.33
  - = **₹61.33/unit**

**Total Machining Cost:** ₹116.66 + ₹61.33 = **₹177.99/unit**

### 7.5 Leak Testing (IF applicable)

**Selection Status:** Yes/No Dropdown

- **IF** Leak testing required = No → Cost = ₹0
- **BUT IF** Leak testing required = Yes → Proceed

**Leak Test Cost Calculation:**

- **IF** Manual leak test → ₹200/hr ÷ (parts/hour)
  - **Example:** 2 parts/hour → ₹100/part
- **BUT IF** Automated leak test → ₹250/hr ÷ (parts/hour) + ₹1,000 setup
  - **Example:** 4 parts/hour → ₹62.50/part + ₹6.67 setup = ₹69.17/part
- **BUT IF** High-pressure hydrostatic → ₹300/hr + ₹2,000 equipment
  - **Example:** 1 part/hour → ₹300 + ₹13.33 = ₹313.33/part

---

## SECTION 8: SURFACE TREATMENT - DETAILED CONDITIONS

### 8.1 Surface Treatment Requirement Selection

**Selection Status:** Dropdown + Multi-select

- **Options:**
  1. No coating (As-is)
  2. Powder Coating
  3. Anodizing (Normal)
  4. Hard Anodizing
  5. Painting
  6. Plating (Nickel/Chrome)
  7. Custom (Manual entry)

### 8.2 Powder Coating (IF selected)

**Selection Status:** Yes/No

**Sub-selections IF Powder Coating = Yes:**

#### **Color Selection**

- **IF** Standard colors (white, black, gray) → No premium
- **BUT IF** Custom color → +10% cost
- **BUT IF** Metallic/Special effects → +20% cost

#### **Coating Thickness Selection**

- **IF** Thin coat (50–75 microns) → Base rate: Area × ₹40/ft²
- **BUT IF** Standard coat (75–100 microns) → Base rate: Area × ₹50/ft²
- **BUT IF** Heavy coat (100–150 microns) → Base rate: Area × ₹70/ft²

#### **Prep Method Selection**

- **IF** Light cleaning only → No prep cost
- **BUT IF** Abrasive blasting prep → +₹5–10/ft²
- **BUT IF** Chemical conversion coating → +₹15–20/ft²

**Powder Coating Cost Formula:**

```
Cost = Surface Area (ft²) × Rate/ft² × Color Premium × Prep Premium
```

**Worked Example:**

- Surface Area: 25 ft²
- Thickness: Standard (75–100 microns)
- Color: Standard black
- Prep: Abrasive blasting
- **Cost = 25 × ₹50 × 1.0 × 1.2 (prep factor) = ₹1,500**

### 8.3 Anodizing (IF selected)

**Selection Status:** Yes/No

**Sub-selections IF Anodizing = Yes:**

#### **Anodizing Type Selection**

- **IF** Normal Anodizing → Rate: Area (in²) × ₹0.15
  - **Typical for:** General protective finish
  - **Thickness:** 10–25 microns
- **BUT IF** Hard Anodizing → Rate: Area (in²) × ₹0.45
  - **Typical for:** Wear-resistant applications
  - **Thickness:** 25–50 microns

#### **Color Selection (IF Anodizing = Yes)**

- **IF** Natural/Clear → No color premium
- **BUT IF** Colored anodize (Black, Red, Gold, etc.) → +25% cost
- **BUT IF** Custom color → +50% cost

**Anodizing Cost Calculation:**

```
Cost = Surface Area (in²) × Rate/in² × Color Premium
```

**Worked Example:**

- Surface Area: 250 in²
- Type: Hard Anodizing
- Color: Natural
- **Cost = 250 × ₹0.45 × 1.0 = ₹112.50**

### 8.4 Hard Anodizing Special Conditions

**Selection Status:** Yes/No (Additional checkbox IF Hard Anodizing selected)

- **IF** Part requires masking (partial coating) → +15% cost
- **BUT IF** Full coverage → Standard rate
- **IF** Critical wear surfaces → +10% for enhanced process control
- **BUT IF** Standard application → Standard rate

### 8.5 Painting (IF selected)

**Selection Status:** Yes/No

**Sub-selections IF Painting = Yes:**

#### **Paint Type Selection**

- **IF** Single-component polyester → Included in powder coating cost
- **BUT IF** Two-component epoxy → +₹15/ft²
- **BUT IF** Specialized marine/aerospace paint → +₹30/ft²

#### **Number of Coats**

- **IF** Single coat → Standard rate
- **BUT IF** Two coats → ×1.7 multiplier
- **BUT IF** Three coats (primer + 2 finish) → ×2.2 multiplier

**Painting Cost:**

```
Cost = Surface Area × Rate/ft² × Number of Coats × Prep Premium
```

### 8.6 Plating (IF selected)

**Selection Status:** Dropdown

**Plating Type Selection:**

- **IF** Nickel plating → Area (in²) × ₹1.50
- **BUT IF** Chrome plating → Area (in²) × ₹2.00
- **BUT IF** Gold plating (specialty) → Area (in²) × ₹5.00

**Plating Thickness Selection:**

- **IF** Thin (5–10 microns) → Base rate
- **BUT IF** Standard (10–25 microns) → ×1.2 multiplier
- **BUT IF** Heavy (25–50 microns) → ×1.8 multiplier

---

## SECTION 9: TESTING & INSPECTION - DETAILED CONDITIONS

### 9.1 Test Type Selection

**Selection Status:** Multi-select checkboxes

### 9.2 Leak Testing (IF selected)

**Selection Status:** Yes/No

- **IF** Leak test required = No → Cost = ₹0
- **BUT IF** Required = Yes → Proceed

**Leak Test Method Selection:**

- **IF** Manual submersion test → ₹200/hr ÷ parts/hour
  - **IF** 2 parts/hour → ₹100/part
  - **BUT IF** 4 parts/hour → ₹50/part
- **BUT IF** Pneumatic pressure test → ₹250/hr ÷ parts/hour + ₹1,000 setup
  - **IF** Small batch (<50) → Higher per-unit cost
  - **BUT IF** Large batch (>500) → Lower per-unit cost
- **BUT IF** Automated line (HYTRO system) → ₹300/hr + ₹2,000 equipment
  - **Capacity:** 4–6 parts/hour
  - **Cost:** ≈ ₹50–75/part + amortized equipment

**Leak Test Fixture Cost Selection:**

- **IF** Manual test (no fixture) → ₹0
- **BUT IF** Custom pneumatic fixture → ₹5,000–₹20,000 per part type
- **BUT IF** Standard modular fixture → ₹2,000–₹5,000

### 9.3 Radiography Test (IF selected)

**Selection Status:** Yes/No

**Radiography Method Selection:**

- **IF** X-ray (conventional) → Area (in²) × ₹25
  - **Setup cost:** ₹5,000
- **BUT IF** Digital radiography (faster, better quality) → Area (in²) × ₹30
  - **Setup cost:** ₹2,000
- **BUT IF** Spot radiography (sample-based) → Fixed ₹1,000 per batch
  - **Used for:** High-volume production, statistical QA

**Radiography Frequency Selection:**

- **IF** 100% radiography → Full area cost
- **BUT IF** Sample (10%) → Area cost × 0.1
- **BUT IF** Spot check only → Fixed ₹500–₹1,000

**Worked Example:**

- Surface Area: 250 in²
- Method: Conventional X-ray
- Frequency: 100%
- **Cost = (250 × ₹25) + (₹5,000 ÷ 150 units) = ₹6,250 + ₹33.33 = ₹6,283.33 (for batch)**
- **Per unit = ₹6,283.33 ÷ 150 = ₹41.89/unit**

### 9.4 Dye Penetrant Test (IF selected)

**Selection Status:** Yes/No

**DPT Coverage Selection:**

- **IF** Full surface DPT → Area (ft²) × ₹5
- **BUT IF** Partial/critical areas only → 30–50% of surface area
- **BUT IF** Sample-based (10%) → Area (ft²) × 0.1 × ₹5

**DPT Frequency Selection:**

- **IF** Every piece → Full cost
- **BUT IF** 10% sampling → ₹5 × 0.1 × Area
- **BUT IF** First-off only → Fixed ₹500/batch

**Worked Example:**

- Surface Area: 20 ft²
- Coverage: Partial (critical areas, 40% of surface)
- Frequency: Every piece
- **Cost = (20 × 0.4) × ₹5 = ₹40/unit**

### 9.5 Chemical Test (IF selected)

**Selection Status:** Yes/No

**Chemical Test Type Selection:**

- **IF** In-house spectrometry → ₹100–₹200/part (internal cost)
- **BUT IF** Third-party lab test → ₹300–₹500/part
- **BUT IF** Batch composite test → ₹2,000–₹5,000 per batch (÷ batch qty)

**Chemical Test Frequency Selection:**

- **IF** Every piece → Full cost × units
- **BUT IF** First-off, mid-lot, last-off → 3× cost
- **BUT IF** Batch certification (one test) → Fixed cost ÷ batch qty

**Worked Example:**

- Batch Size: 150 units
- Test Type: In-house
- Frequency: First-off + last-off (every 75 pieces)
- **Cost = (₹150 × 2) ÷ 150 = ₹2/unit**

### 9.6 Mechanical Test (IF selected)

**Selection Status:** Yes/No

**Mechanical Test Type Selection:**

- **IF** Tensile test → ₹1,000–₹2,000/coupon (1 per 5–10 parts)
  - **Worked:** 150 units ÷ 5 = 30 coupons → 30 × ₹1,500 = ₹45,000
  - **Per unit:** ₹45,000 ÷ 150 = ₹300/unit
- **BUT IF** Hardness test → ₹500–₹1,000/part (surface only)
  - **Sampling:** 10–20% of parts
  - **Worked:** 150 × 0.15 × ₹750 = ₹16,875
  - **Per unit:** ₹16,875 ÷ 150 = ₹112.50/unit
- **BUT IF** Both tensile + hardness → Sum of above
  - **Total per unit:** ₹300 + ₹112.50 = ₹412.50/unit

### 9.7 Other NDT (Non-destructive Testing)

**Selection Status:** Yes/No (Dropdown for additional methods)

- **IF** Ultrasonic testing → ₹50–₹100/part
- **BUT IF** Eddy current testing → ₹25–₹50/part
- **BUT IF** Thermal imaging → ₹200/batch (fixed)
- **BUT IF** None → ₹0

---

## SECTION 10: SCRAP & OVERHEADS - DETAILED CONDITIONS

### 10.1 Scrap Allowance Selection

**Selection Status:** Auto-calculated based on Criticality

**Scrap Allowance Determination:**

**IF** Part Criticality = "High" (Critical automotive/aerospace)

- **Base Scrap:** 5%
- **IF** Casting stage rejection rate is high → Additional 2–3%
- **BUT IF** Machining stage rejection is high → Additional 1–2%
- **Total Range:** 5–10%

**BUT IF** Part Criticality = "Medium" (Standard industrial)

- **Base Scrap:** 4%
- **IF** Part has complex geometry → Additional 1–2%
- **BUT IF** Part is simple → No additional
- **Total Range:** 4–6%

**BUT IF** Part Criticality = "Low" (Forgiving tolerances)

- **Base Scrap:** 3%
- **IF** High-volume production (>10T/year) → Reduce to 2%
- **BUT IF** Low-volume (<2T/year) → Increase to 4%
- **Total Range:** 2–4%

**Scrap Cost Addition:**

```
Scrap Burden = Subtotal Cost × (Scrap % ÷ (100 - Scrap %))
```

**Worked Example:**

- Subtotal Cost (up to inspection): ₹3,500/unit
- Scrap Allowance: 4%
- **Scrap Burden = 3,500 × (4 ÷ 96) = 3,500 × 0.0417 = ₹145.83/unit**
- **Cost After Scrap: ₹3,645.83/unit**

### 10.2 Overhead Selection

**Selection Status:** Auto-calculated based on Production Volume

**Overhead Percentage Determination:**

**IF** Annual Tonnage > 10T → Overhead = 10%

- **Allocated to:** Facility, utilities, indirect labor
- **IF** Dedicated production line → Reduce to 8%
- **BUT IF** Shared facility → Increase to 12%

**BUT IF** Annual Tonnage 5–10T → Overhead = 12%

- **Standard allocation**
- **IF** New tooling/setup required → Add 2–3%
- **BUT IF** Repeat order → Reduce to 10%

**BUT IF** Annual Tonnage 2–5T → Overhead = 12%

- **Standard**
- **IF** First-time order → +3% (learning curve)
- **BUT IF** Repeat → Standard

**BUT IF** Annual Tonnage < 2T → Overhead = 15%

- **High fixed cost allocation**
- **IF** Very low volume (<1T) → Increase to 18%
- **BUT IF** Part of larger family → Reduce to 12%

**Overhead Calculation:**

```
Overhead Cost = Subtotal Cost × Overhead %
```

**Worked Example:**

- Cost After Scrap: ₹3,645.83/unit
- Overhead: 12%
- **Overhead = ₹3,645.83 × 0.12 = ₹437.50/unit**

---

## SECTION 11: PACKAGING & LOGISTICS - DETAILED CONDITIONS

### 11.1 Transportation Type Selection

**Selection Status:** Dropdown

- **Options:**
  1. Internal (Domestic)
  2. External (Export)

### 11.2 Internal (Domestic) Packing

**IF** Transportation Type = Internal

**Parcel Type Selection:**

- **IF** Weight < 20 kg → Corrugated box
  - **Cost:** ₹300–₹500 per box
  - **Capacity:** 50–100 parts (depends on size)
- **BUT IF** Weight 20–100 kg → Corrugated + wooden brace
  - **Cost:** ₹800–₹1,200 per box
  - **Capacity:** 20–50 parts
- **BUT IF** Weight > 100 kg → Wooden crate
  - **Cost:** ₹1,500–₹3,000 per crate
  - **Capacity:** 5–20 parts

**Packing Qty Selection:**

- **User enters:** Number of units per box/crate
- **System calculates:** Total boxes needed = Total qty ÷ Packing qty

**Packing Cost Per Unit:**

```
Cost = Box Cost ÷ Units Per Box
```

**Worked Example (Domestic):**

- Annual Qty: 800 units
- Weight per unit: 5.7 kg
- Parcel Type: Corrugated + wooden brace
- Units per box: 25
- Box Cost: ₹1,000
- **Total boxes needed:** 800 ÷ 25 = 32 boxes
- **Packing Cost/unit:** ₹1,000 ÷ 25 = **₹40/unit**
- **Total Packing:** 32 × ₹1,000 = ₹32,000

### 11.3 External (Export) Packing

**IF** Transportation Type = External

**Pallet Type Selection:**

- **IF** Standard shipment → Euro pallet (1200×800 mm)
- **BUT IF** Special region → Region-specific pallet
- **BUT IF** Container consolidation → Loose pallet not applicable

**Pallet Capacity Calculation:**

- **System Input:** L, W, H from drawing
- **Calculation:**
  - Pallet capacity = 1200 × 800 mm footprint
  - Height restriction: ≤ 1400 mm total (box + pallet)
  - **Units per pallet:** AI calculates based on dimensions

**Export Packaging Requirements:**

- **IF** Export destination EU → EU compliance packaging
  - **Cost:** +15% vs. domestic
- **BUT IF** Export to USA → PHYTOSANITARY treatment if wood used
  - **Cost:** +₹500–₹2,000 per shipment
- **BUT IF** Export to specialty markets (Japan, etc.) → Premium packaging
  - **Cost:** +25% vs. standard

**Export Packing Cost:**

```
Cost = (Packing Cost + Regional Premium) × Number of Pallets + Logistics Surcharge
```

**Worked Example (Export):**

- Annual Qty: 800 units
- Destination: EU
- Units per pallet: 40 (calculated by AI)
- Total pallets: 800 ÷ 40 = 20 pallets
- Base pallet cost: ₹2,500
- EU compliance premium: +15%
- **Pallet cost:** 20 × (₹2,500 × 1.15) = 20 × ₹2,875 = ₹57,500
- **Packing cost/unit:** ₹57,500 ÷ 800 = **₹71.88/unit**

### 11.4 Transportation Cost Selection

**Selection Status:** Dropdown (IF Internal = Domestic distance-based; IF External = Rate card)

**Domestic Transportation:**

- **IF** Within state → ₹5–₹15 per kg
- **BUT IF** Inter-state → ₹15–₹30 per kg
- **BUT IF** Remote location → ₹30–₹50 per kg

**International Transportation:**

- **IF** Air freight → ₹50–₹150 per kg
- **BUT IF** Sea freight (FCL) → ₹3–₹8 per kg
- **BUT IF** Sea freight (LCL) → ₹8–₹20 per kg

**Worked Example:**

- Total Weight: 800 units × 5.7 kg = 4,560 kg
- Transportation Type: Inter-state domestic
- Rate: ₹20/kg
- **Transportation Cost:** 4,560 × ₹20 = ₹91,200
- **Per unit:** ₹91,200 ÷ 800 = **₹114/unit**

---

## SECTION 12: INVENTORY COST - DETAILED CONDITIONS

### 12.1 Inventory Cost Calculation

**Selection Status:** Automatic (No user selection)

**Inventory Categories:**

**IF** WIP (Work-in-Progress) Inventory

- **Average cycle time:** 15–30 days
- **Carrying cost:** 1.5% per month on WIP value
- **Worked calculation:**
  - Monthly production: 800 ÷ 12 = 67 units/month
  - Average WIP inventory: 67 × 22.5 days ÷ 30 = 50 units
  - Average WIP value: 50 × (Material cost + Conversion cost + Labor cost)
  - Assuming avg cost/unit before final = ₹5,000
  - Monthly carrying cost: 50 × ₹5,000 × 1.5% = ₹3,750
  - **Annual WIP cost:** ₹3,750 × 12 = ₹45,000
  - **Per unit:** ₹45,000 ÷ 800 = **₹56.25/unit**

**BUT IF** Raw Material Inventory

- **Inventory holding:** 1.5–2 months of supply
- **Carrying cost:** 1.5% per month
- **Worked calculation:**
  - Monthly consumption: 800 × 5.985 kg (as-cast) = 4,788 kg/month
  - RM inventory (1.5 months): 4,788 × 1.5 = 7,182 kg
  - RM cost: 7,182 × ₹400/kg = ₹2,872,800
  - Monthly carrying cost: ₹2,872,800 × 1.5% = ₹43,092
  - **Annual RM inventory cost:** ₹43,092 × 12 = ₹517,104
  - **Per unit:** ₹517,104 ÷ 9,600 units/year = **₹53.87/unit** (based on annual consumption)

**BUT IF** Finished Goods Inventory

- **Safety stock:** 2–4 weeks
- **Carrying cost:** 1.5% per month
- **Worked calculation:**
  - Monthly sales: 800 ÷ 12 = 67 units
  - Safety stock (3 weeks): 67 × 21 ÷ 30 = 47 units
  - Average FG value (per unit): ₹8,000 (final cost)
  - FG inventory value: 47 × ₹8,000 = ₹376,000
  - Monthly carrying cost: ₹376,000 × 1.5% = ₹5,640
  - **Annual FG inventory cost:** ₹5,640 × 12 = ₹67,680
  - **Per unit:** ₹67,680 ÷ 800 = **₹84.60/unit**

### 12.2 Total Inventory Cost Per Unit

**Formula:**

```
Total Inventory Cost/Unit = WIP Cost/Unit + (RM Cost/Unit ÷ 12 annual months) + FG Cost/Unit
```

**Worked Total:**

- WIP: ₹56.25/unit
- RM (annualized): ₹53.87 ÷ 12 = ₹4.49/unit
- FG: ₹84.60/unit
- **Total Inventory Cost: ₹56.25 + ₹4.49 + ₹84.60 = ₹145.34/unit**

---

## SECTION 13: FINAL ESTIMATION FLOW WITH ALL CONDITIONS

### 13.1 Input Upload & Validation

**Step 1: Check All Mandatory Documents**

- **IF** 2D Drawing missing → ERROR: "Upload drawing to proceed"
  - **User Action:** Upload PDF/DWG
  - **System Action:** Extract dimensions, calculate surface area
- **BUT IF** Customer Spec missing → WARNING: "Use default inspection? Yes/No"
  - **IF** Yes → Apply default: 100% visual + 10% dimensional checks
  - **BUT IF** No → Prompt for manual entry of test requirements
- **BUT IF** Email Snapshot missing → System asks: "Enter batch size and annual volume manually"

  - **User enters:** Batch Qty, Annual Qty
  - **System calculates:** Volume category

- **BUT IF** Raw Material Rates missing → WARNING: "Use NALCO current rate? Yes/No"
  - **IF** Yes → Fetch current NALCO price + ₹15/kg
  - **BUT IF** No → Prompt for manual rate entry

### 13.2 System Extracts Automatically

**From Drawing:**

- Overall dimensions (L, W, H)
- Surface area calculation
- Weight (if included in drawing)
- Material grade (if specified)

**From Email:**

- Batch size
- Annual volume
- Application type
- Special notes/conditions

### 13.3 Mandatory Questions Presented to User

**Question Set 1: Casting Process**

```
Casting Method?
- IF Sand casting → Proceed to Q2a
- BUT IF Die casting → Proceed to Q2b
- BUT IF Gravity die → Proceed to Q2c
```

**Question Set 2a (IF Sand Casting):**

```
Does part require cores?
- IF Yes → Enter core weight, select core type, enter annual core tonnage
- BUT IF No → Skip core costing; go to Q3
```

**Question Set 2b (IF Die Casting):**

```
Number of cavities in die?
- Enter numeric value
- System calculates die cost per cavity
```

**Question Set 2c (IF Gravity Die):**

```
Die material: Ductile iron or Steel?
- IF Ductile iron → Material cost multiplier: 1.2x
- BUT IF Steel → Material cost multiplier: 1.5x
```

**Question Set 3: Heat Treatment**

```
Is heat treatment required?
- IF Yes → Select type: T6/T5/T4/Custom
- BUT IF No → Skip HT; cost = ₹0
- BUT IF "Check spec sheet" → System pulls HT requirement from spec
```

**Question Set 4: Machining**

```
Does part require machining?
- IF Yes → Proceed to Q4a
- BUT IF No → Skip machining; go to Q5
```

**Question Set 4a (IF Machining = Yes):**

```
FOR EACH OPERATION:
- Select machine type (auto-filtered by part dimensions)
- Enter setup time (suggest based on part history if available)
- Enter cycle time
- Enter batch quantity
- Enter fixture/tool cost OR select "standard tooling"
- Enter operation description
- (System auto-calculates cost)
- "Add another operation?" → IF Yes → Repeat; IF No → Go to Q5
```

**Question Set 5: Surface Treatment**

```
Surface treatment required?
- IF None → Cost = ₹0; go to Q6
- BUT IF Powder Coating → Select color, thickness, prep method
- BUT IF Anodizing → Select type (normal/hard), color
- BUT IF Painting → Select paint type, number of coats
- BUT IF Plating → Select plating type, thickness
- (Can select MULTIPLE) → IF Yes → Repeat Q5; IF No → Go to Q6
```

**Question Set 6: Testing & Inspection**

```
Testing required? (Multi-select)
- Check: Leak Testing? (IF Yes → Select method)
- Check: Radiography? (IF Yes → Select frequency: 100%, 10%, sample)
- Check: Dye Penetrant? (IF Yes → Coverage: full/partial)
- Check: Chemical Test? (IF Yes → Frequency: every piece/batch)
- Check: Mechanical Test? (IF Yes → Type: tensile/hardness/both)
- Check: Other NDT? (IF Yes → Specify)
```

**Question Set 7: Criticality & Scrap**

```
Part criticality level?
- IF High (Critical) → Scrap allowance: 5%
- BUT IF Medium → Scrap allowance: 4%
- BUT IF Low → Scrap allowance: 3%
(System auto-adjusts based on casting/machining complexity)
```

**Question Set 8: Packaging**

```
Packaging type?
- IF Domestic → Select parcel type: box/crate, enter units per box
- BUT IF Export → Pallet type: Euro/custom, system calculates capacity
```

**Question Set 9: Transportation**

```
Transportation mode?
- IF Domestic → Distance: within state/inter-state/remote
- BUT IF Export → Select mode: air/sea (FCL/LCL)
```

### 13.4 System Applies All Cost Formulas

**Sequence:**

1. Raw Material Cost (Material + Melting Loss)
2. Conversion Cost (Casting labor/equipment)
3. Core Costing (IF applicable)
4. Heat Treatment (IF applicable)
5. Shot Blasting (IF applicable)
6. Machining (Sum all operations + fixtures)
7. Surface Treatment (Selected processes)
8. Testing & Inspection (Sum all tests)
9. Scrap Allowance (Applied after subtotal)
10. Overheads (Applied after scrap)
11. Inventory Carrying Cost
12. Packing Cost
13. Transportation Cost

### 13.5 System Consolidates Into Final Quote

**Output Format:**

```
QUOTE SUMMARY
==============
Part Name: [Auto-populated]
Drawing No.: [Auto-populated]
Material Grade: [Selected]
Finished Weight: [From drawing]
Annual Volume: [Entered]
Batch Size: [Entered]

COST BREAKDOWN (Per Unit):
─────────────────────────
Raw Material: ₹2,394
Conversion Cost: ₹855
Core Cost (IF applicable): ₹32
Heat Treatment (IF applicable): ₹171
Shot Blasting (IF applicable): ₹114
Machining: ₹178
Surface Treatment (IF applicable): [Subtotal]
Testing & Inspection: [Subtotal]
Subtotal (Before Adjustments): ₹4,000 (example)
Scrap Allowance (4%): ₹146
Overhead (12%): ₹437
Inventory Carrying Cost: ₹145
Packing: ₹40
Transportation: ₹114
TOTAL COST PER UNIT: ₹8,000 (example)

SUMMARY BY CATEGORY:
Material Cost: 30% (₹2,394)
Manufacturing Cost: 40% (₹3,200)
Quality/Service: 15% (₹1,200)
Logistics: 15% (₹1,200)

VOLUME IMPACT:
─────────────
IF Annual Qty doubles to 1,600:
→ Cost/unit reduces to ₹7,200 (-10%)
→ Conversion rate: ₹120/kg (High volume bracket)
→ Overhead: 10% (vs. current 12%)

IF Annual Qty halves to 400:
→ Cost/unit increases to ₹9,200 (+15%)
→ Conversion rate: ₹140/kg (Low volume bracket)
→ Overhead: 15% (vs. current 12%)
```

---

## KEY DECISION TREES (IF-BUT CONDITIONS SUMMARY)

### Material Grade Decision Tree

```
Material Grade Selected?
├─ IF A356 → Cost Multiplier 1.0x
├─ BUT IF ALSi10Mg → Cost Multiplier 1.15x
├─ BUT IF ALSi9Mg → Cost Multiplier 1.10x
├─ BUT IF LM25 → Cost Multiplier 0.95x
└─ BUT IF LM6 → Cost Multiplier 1.25x
```

### Casting Method Decision Tree

```
Casting Method Selected?
├─ IF Sand Casting
│  ├─ Core Required? YES → Enter core details
│  └─ Core Required? NO → Skip core costing
├─ BUT IF Die Casting
│  └─ Cavities? → Divide die cost by cavity count
├─ BUT IF Gravity Die
│  └─ Die Material? Steel (1.5x) OR Ductile Iron (1.2x)
└─ BUT IF Squeeze Casting → Manual entry required
```

### Machining Decision Tree

```
Machining Required?
├─ IF NO → Skip to Surface Treatment
└─ IF YES
   ├─ Part Diameter/Length? → Auto-filters machine types
   ├─ FOR EACH OPERATION:
   │  ├─ Machine Selected → Rate table lookup
   │  ├─ Setup Time → Default suggestion OR manual entry
   │  ├─ Cycle Time → Manual entry
   │  ├─ Batch Qty → Manual entry
   │  └─ Add Another? YES → Loop; NO → Continue
   └─ Leak Testing? → YES OR NO (separate cost)
```

### Surface Treatment Decision Tree

```
Treatment Required?
├─ IF None → Cost = 0
├─ IF Powder Coating
│  ├─ Color? → Standard (1.0x) OR Custom (1.1x) OR Metallic (1.2x)
│  ├─ Thickness? → 50–75μ (₹40/ft²) OR 75–100μ (₹50/ft²) OR 100–150μ (₹70/ft²)
│  └─ Prep? → None (1.0x) OR Blast (1.2x) OR Chemical (1.4x)
├─ IF Anodizing
│  ├─ Type? → Normal (₹0.15/in²) OR Hard (₹0.45/in²)
│  ├─ Color? → Clear (1.0x) OR Colored (1.25x) OR Custom (1.5x)
│  └─ Masking? → Full (1.0x) OR Partial (1.15x)
├─ IF Painting
│  ├─ Type? → Polyester OR Epoxy (+₹15/ft²) OR Specialty (+₹30/ft²)
│  └─ Coats? → Single (1.0x) OR Double (1.7x) OR Triple (2.2x)
├─ IF Plating
│  ├─ Type? → Nickel OR Chrome (2.0x) OR Gold (5.0x)
│  └─ Thickness? → Thin (1.0x) OR Standard (1.2x) OR Heavy (1.8x)
└─ Multiple Treatments? → YES → Repeat; NO → Continue
```

### Testing Decision Tree

```
Testing Required? (Multi-select)
├─ IF Leak Testing? → Method: Manual (₹100/part) OR Auto (₹70/part) OR Hydrostatic (₹300/part)
├─ IF Radiography? → Frequency: 100% OR 10% OR Sample-only
├─ IF Dye Penetrant? → Coverage: Full OR Partial (40%) OR Sample
├─ IF Chemical Test? → Type: In-house (₹150/part) OR Lab (₹400/part)
├─ IF Mechanical? → Type: Tensile (₹300/unit) OR Hardness (₹112/unit) OR Both
└─ IF Other NDT? → Ultrasonic (₹75/part) OR Eddy Current (₹37/part)
```

---

## APPENDIX: REFERENCE TABLES WITH ALL CONDITIONS

### Machine Hourly Rates (Complete with Conditions)

```
Turning Centers:
- TC1 (Ø ≤ 200mm): ₹300/hr (IF small precision work)
- TC2 (Ø ≤ 400mm): ₹350/hr (BUT IF medium work)
- TC3 (Ø ≤ 600mm): ₹450/hr (BUT IF larger work)

Vertical Turning Lathe:
- VTL1 (Ø ≤ 500mm): ₹600/hr (IF standard precision)
- VTL2 (Ø ≤ 1000mm): ₹800/hr (BUT IF larger work)
- VTL3 (Ø ≤ 1500mm): ₹1,000/hr (BUT IF heavy work)

Vertical Machining Centers:
- VMC (small, 450×450mm): ₹700/hr (IF compact work)
- VMC (medium, 800×500mm): ₹900/hr (BUT IF medium work)
- VMC (large, 1000×700mm): ₹1,200/hr (BUT IF large work)
- VMC (XL, 2000×1200mm): ₹1,500/hr (BUT IF extra-large)

Horizontal Machining Centers:
- HMC (300×300): ₹1,500/hr (IF compact precision)
- HMC (500×500): ₹2,000/hr (BUT IF medium precision)
- HMC (1000×1000): ₹2,500/hr (BUT IF large precision)

Advanced:
- 5-Axis Milling: ₹3,000/hr (IF complex multi-axis)
- SPM Custom: TBD (BUT IF specialized)
```

### Volume-Based Cost Adjustments (Quick Reference)

```
HIGH VOLUME (>10T/year):
├─ Conversion: Best rates (₹90–₹120/kg)
├─ Core: ₹18/kg
├─ HT: ₹20/kg
├─ Blasting: ₹10–15/kg
├─ Overhead: 10%
└─ Packaging: ₹30–40/unit

MEDIUM VOLUME (5–10T/year):
├─ Conversion: Mid-range rates (₹120–₹140/kg)
├─ Core: ₹20/kg
├─ HT: ₹30/kg
├─ Blasting: ₹20/kg
├─ Overhead: 12%
└─ Packaging: ₹50–70/unit

LOW VOLUME (<2T/year):
├─ Conversion: Premium rates (₹160–₹200/kg)
├─ Core: ₹30–35/kg
├─ HT: ₹35–40/kg
├─ Blasting: ₹25/kg
├─ Overhead: 15%
└─ Packaging: ₹100–150/unit
```

---

## SECTION 14: PART CRITICALITY MATRIX - DETAILED CONDITIONS

### 14.1 Criticality Level Selection

**Selection Status:** Dropdown (User selects OR system auto-detects from spec sheet)

**Criticality Level 1: HIGH CRITICAL**
**Selection Conditions:**

- **IF** Part is safety-critical (braking system, steering, suspension) → Automatic HIGH
- **BUT IF** Part is aerospace/defense → Automatic HIGH
- **BUT IF** Customer explicitly marked as "Critical" → Automatic HIGH
- **BUT IF** Material is brittle (LM6 with tight tolerances) → Automatic HIGH
- **Manual Override:** User can select HIGH even if not auto-detected

**Impact on Costs (HIGH CRITICAL):**

- **Scrap Allowance:** 5% (vs. 3% for low)
- **Inspection Factor:** 100% inspection required
  - **Leak testing:** Mandatory (₹100–₹300/unit)
  - **Radiography:** Mandatory 10% sample (₹40/unit minimum)
  - **Mechanical Test:** Mandatory (₹300/unit)
  - **Total Testing:** ≥ ₹400/unit
- **Heat Treatment:** Mandatory if aluminum
  - **Type:** T6 (full cycle required)
  - **Cost:** ₹171/unit (per worked example)
- **Conversion Rate Premium:** +₹20–30/kg (tighter process control)
- **Overhead Multiplier:** 1.2x (additional quality oversight)
- **Documentation:** First-off inspection report + COC (Certificate of Conformance) required

**Worked Example (HIGH CRITICAL):**

- Base Manufacturing Cost: ₹3,500/unit
- Scrap Adjustment: ₹146/unit (5% vs. standard)
- Testing Premium: ₹400/unit (mandatory suite)
- HT Premium: ₹50/unit (T6 vs. standard)
- Conversion Premium: ₹170/unit (5 kg × ₹34/kg extra)
- Overhead Multiplier: ₹420/unit (12% on ₹3,500 × 1.2 factor)
- **Total HIGH CRITICAL Premium: ₹1,186/unit**
- **Final Cost: ₹3,500 + ₹1,186 = ₹4,686/unit**

---

### 14.2 Criticality Level 2: MEDIUM CRITICAL

**Selection Conditions:**

- **IF** Part is industrial/automotive (non-safety) → Default MEDIUM
- **BUT IF** Customer standard is ISO 8062-2 (Quality class 2) → Automatic MEDIUM
- **BUT IF** Part has precision tolerances (±0.5mm or tighter) → Automatic MEDIUM
- **BUT IF** Application is moderate temperature (100–150°C) → Automatic MEDIUM

**Impact on Costs (MEDIUM CRITICAL):**

- **Scrap Allowance:** 4%
- **Inspection Factor:** 50–75% inspection
  - **Leak Testing:** Optional (₹50–100/unit IF selected)
  - **Radiography:** 5% sample (₹20/unit)
  - **Mechanical Test:** 10% sample (₹30/unit)
  - **Total Testing (if all selected):** ₹100/unit
- **Heat Treatment:** Optional (user-selected)
  - **Type:** T5 (cost-optimized) OR T6
  - **Cost:** ₹103/unit (T5) or ₹171/unit (T6)
- **Conversion Rate:** Standard rate (no premium)
- **Overhead Multiplier:** 1.0x (standard overhead)

**Worked Example (MEDIUM CRITICAL):**

- Base Manufacturing Cost: ₹3,500/unit
- Scrap Adjustment: ₹117/unit (4%)
- Testing Selection: Radiography 5% + Mechanical 10% = ₹50/unit
- HT Selection: T5 = ₹103/unit
- Conversion: Standard rate = ₹0
- Overhead Multiplier: ₹420/unit (12% standard)
- **Total MEDIUM CRITICAL Cost: ₹3,500 + ₹690 = ₹4,190/unit**

---

### 14.3 Criticality Level 3: LOW CRITICAL

**Selection Conditions:**

- **IF** Part has loose tolerances (±2mm or greater) → Automatic LOW
- **BUT IF** Application is non-critical (general industrial, non-structural) → Automatic LOW
- **BUT IF** Material is forgiving (A356 standard) → Automatic LOW
- **BUT IF** No customer specification of quality → Default to LOW

**Impact on Costs (LOW CRITICAL):**

- **Scrap Allowance:** 3%
- **Inspection Factor:** 10–25% inspection (visual only)
  - **Leak Testing:** Not required (₹0)
  - **Radiography:** 1% sample only (₹4/unit)
  - **Mechanical Test:** Not required (₹0)
  - **Total Testing:** ₹4/unit
- **Heat Treatment:** Optional (user-selected)
  - **Type:** T5 (cost-optimized) if needed
  - **Cost:** ₹103/unit (IF selected)
- **Conversion Rate:** Standard rate
- **Overhead Multiplier:** 1.0x

**Worked Example (LOW CRITICAL):**

- Base Manufacturing Cost: ₹3,500/unit
- Scrap Adjustment: ₹104/unit (3%)
- Testing Selection: Minimal radiography = ₹4/unit
- HT Selection: Not required = ₹0
- Conversion: Standard rate = ₹0
- Overhead Multiplier: ₹420/unit (12% standard)
- **Total LOW CRITICAL Cost: ₹3,500 + ₹528 = ₹4,028/unit**

---

## SECTION 15: REJECTION RATE ASSUMPTIONS - DETAILED CONDITIONS

### 15.1 Casting Stage Rejection Rate Selection

**Selection Status:** Dropdown OR Auto-calculated

**Auto-Detection Factors (IF user selects "Auto"):**

- **IF** Sand casting with simple geometry → Rejection rate: 3% (Low)
- **BUT IF** Sand casting with complex geometry + cores → Rejection rate: 5–8% (Medium-High)
- **BUT IF** Die casting with high-precision requirements → Rejection rate: 2% (Low, mature process)
- **BUT IF** First-time part with new tool → Rejection rate: 10% (Very High)

**Manual Selection Options:**

- **Very High Risk:** 10%
  - **Conditions:** New process, unproven parameters, difficult alloy (LM6)
  - **Applied Adjustment:** Adjusted Cost = Base ÷ (1 - 0.10) = Base × 1.111
  - **Example:** ₹10,000 → ₹11,111 (+₹1,111/unit)
- **High Risk:** 8%
  - **Conditions:** Complex casting, tight tolerances, medium-volume
  - **Applied Adjustment:** Base × 1.087
  - **Example:** ₹10,000 → ₹10,870 (+₹870/unit)
- **Medium Risk:** 5%
  - **Conditions:** Standard production, established process, moderate complexity
  - **Applied Adjustment:** Base × 1.053
  - **Example:** ₹10,000 → ₹10,526 (+₹526/unit)
- **Low Risk:** 3%
  - **Conditions:** Proven process, simple geometry, experienced supplier
  - **Applied Adjustment:** Base × 1.031
  - **Example:** ₹10,000 → ₹10,310 (+₹310/unit)

### 15.2 Machining Stage Rejection Rate Selection

**Selection Status:** Dropdown OR Auto-calculated

**Auto-Detection Factors (IF user selects "Auto"):**

- **IF** Simple turning operations only → Rejection rate: 2% (Low)
- **BUT IF** Multi-axis VMC operations → Rejection rate: 3–5% (Medium)
- **BUT IF** 5-axis or complex geometry → Rejection rate: 5–8% (High)
- **BUT IF** First-time operation on new machine → Rejection rate: 8–10% (Very High)
- **BUT IF** Automated SPM process (proven) → Rejection rate: 0.5–1% (Very Low)

**Manual Selection Options:**

- **Very High Risk:** 10%
  - **Conditions:** New operation, untested tooling, complex geometry
  - **Applied Adjustment:** Base × 1.111
  - **Example:** ₹7,850 → ₹8,717 (+₹867/unit)
- **High Risk:** 8%
  - **Conditions:** Multi-axis, tight tolerances, tight timing
  - **Applied Adjustment:** Base × 1.087
  - **Example:** ₹7,850 → ₹8,533 (+₹683/unit)
- **Medium Risk:** 5%
  - **Conditions:** Standard operations, established process
  - **Applied Adjustment:** Base × 1.053
  - **Example:** ₹7,850 → ₹8,266 (+₹416/unit)
- **Low Risk:** 3%
  - **Conditions:** Simple operations, proven setup, experienced operator
  - **Applied Adjustment:** Base × 1.031
  - **Example:** ₹7,850 → ₹8,093 (+₹243/unit)

### 15.3 Combined Rejection Burden

**Formula:**

```
Total Rejection Burden =
(Casting Cost × Casting Rejection Rate ÷ (1 - Casting Rate)) +
(Machining Cost × Machining Rejection Rate ÷ (1 - Machining Rate))
```

**Worked Example:**

- Casting Cost: ₹10,000/unit
- Casting Rejection: 5%
- Machining Cost: ₹7,850/unit
- Machining Rejection: 3%

**Calculations:**

- Casting Burden: ₹10,000 × (0.05 ÷ 0.95) = ₹526.32
- Machining Burden: ₹7,850 × (0.03 ÷ 0.97) = ₹243
- **Total Rejection Burden: ₹769.32/unit**

---

## SECTION 16: QUOTATION SCENARIOS - VOLUME SENSITIVITY

### 16.1 Base Case: 800 Units/Year (Current)

**Complete Cost Build-up:**

| Item                      | Value      | Comment                         |
| ------------------------- | ---------- | ------------------------------- |
| Raw Material              | ₹2,394     | 5.985 kg × ₹400/kg × 1.0        |
| Conversion                | ₹855       | 5.7 kg × ₹150/kg (Medium vol)   |
| Core                      | ₹32        | 0.8 kg × ₹32/kg × 1.25x         |
| Heat Treatment (T6)       | ₹171       | 5.7 kg × ₹30/kg × 1.0x          |
| Shot Blasting             | ₹114       | 5.7 kg × ₹20/kg × 1.0x          |
| Machining (2 ops)         | ₹178       | Op1: ₹116.66 + Op2: ₹61.33      |
| Surface Treatment         | ₹0         | Not required                    |
| Testing (Radiography 10%) | ₹42        | 250 in² × ₹25 ÷ 150 units × 0.1 |
| **Subtotal**              | **₹3,786** |                                 |
| Scrap Allowance (4%)      | ₹145       | 3,786 × 0.0417                  |
| **After Scrap**           | **₹3,931** |                                 |
| Overhead (12%)            | ₹472       | 3,931 × 0.12                    |
| **After Overhead**        | **₹4,403** |                                 |
| Inventory Carrying        | ₹145       | WIP + RM + FG averaged          |
| Packing                   | ₹40        | 1,000 ÷ 25 units/box            |
| Transportation            | ₹114       | 4,560 kg × ₹20/kg ÷ 800 units   |
| **TOTAL COST/UNIT**       | **₹4,702** | **Base Case**                   |
| Margin @ 30%              | ₹1,411     |                                 |
| **Selling Price**         | **₹6,113** |                                 |

---

### 16.2 Scenario 2: LOW VOLUME (400 Units/Year)

**Volume Impact Analysis:**

| Item           | Change Reason                        | New Value              |
| -------------- | ------------------------------------ | ---------------------- |
| Conversion     | Low volume bracket (<2T/year = 0.4T) | ₹170/kg → ₹1,369/unit  |
| Core           | Low volume rate ₹35/kg + setup       | ₹35 × 0.8 × 1.25 = ₹40 |
| Heat Treatment | Low volume premium                   | ₹40/kg × 5.7 = ₹228    |
| Overhead       | Increased to 15% (low volume)        | ₹4,715 × 0.15 = ₹707   |
| Packing        | Higher per-unit (fewer boxes)        | ₹2,000 ÷ 25 = ₹80      |
| Transportation | Same route, same rate                | ₹114                   |

**Recalculated Cost:**

| Item                 | Value              |
| -------------------- | ------------------ | -------------------------- |
| Raw Material         | ₹2,394             |
| Conversion           | ₹1,369             |
| Core                 | ₹40                |
| Heat Treatment       | ₹228               |
| Shot Blasting        | ₹114               |
| Machining            | ₹178               |
| Testing              | ₹42                |
| **Subtotal**         | **₹4,365**         |
| Scrap (4%)           | ₹167               |
| **After Scrap**      | **₹4,532**         |
| Overhead (15%)       | ₹680               |
| **After OH**         | **₹5,212**         |
| Inventory            | ₹145               |
| Packing              | ₹80                |
| Transportation       | ₹114               |
| **TOTAL/UNIT**       | **₹5,551**         |
| Selling Price @ 30%  | **₹7,216**         |
| **Premium vs. Base** | **+₹1,103 (+18%)** | **Due to volume derating** |

---

### 16.3 Scenario 3: HIGH VOLUME (1,600 Units/Year)

**Volume Impact Analysis:**

| Item           | Change Reason                                     | New Value              |
| -------------- | ------------------------------------------------- | ---------------------- |
| Conversion     | High volume bracket (1.6T/year > 10T → use 5-10T) | ₹100/kg → ₹570/unit    |
| Core           | High volume rate ₹18/kg                           | ₹18 × 0.8 × 1.25 = ₹18 |
| Heat Treatment | High volume premium                               | ₹20/kg × 5.7 = ₹114    |
| Overhead       | Reduced to 10% (high volume)                      | ₹4,300 × 0.10 = ₹430   |
| Packing        | Economy: larger boxes                             | ₹1,500 ÷ 50 = ₹30      |

**Recalculated Cost:**

| Item                  | Value            |
| --------------------- | ---------------- | -------------------------- |
| Raw Material          | ₹2,394           |
| Conversion            | ₹570             |
| Core                  | ₹18              |
| Heat Treatment        | ₹114             |
| Shot Blasting         | ₹114             |
| Machining             | ₹178             |
| Testing               | ₹42              |
| **Subtotal**          | **₹3,430**       |
| Scrap (4%)            | ₹131             |
| **After Scrap**       | **₹3,561**       |
| Overhead (10%)        | ₹356             |
| **After OH**          | **₹3,917**       |
| Inventory             | ₹145             |
| Packing               | ₹30              |
| Transportation        | ₹114             |
| **TOTAL/UNIT**        | **₹4,206**       |
| Selling Price @ 30%   | **₹5,468**       |
| **Discount vs. Base** | **-₹645 (-11%)** | **Due to volume benefits** |

---

### 16.4 Volume Sensitivity Summary

**Quick Reference:**

| Volume                | Unit Cost | Per-Unit Margin | Selling Price | vs. Base |
| --------------------- | --------- | --------------- | ------------- | -------- |
| 400 units/yr (LOW)    | ₹5,551    | ₹1,665 @ 30%    | ₹7,216        | +18%     |
| 800 units/yr (BASE)   | ₹4,702    | ₹1,411 @ 30%    | ₹6,113        | —        |
| 1,600 units/yr (HIGH) | ₹4,206    | ₹1,262 @ 30%    | ₹5,468        | -11%     |

---

## SECTION 17: SPECIAL CIRCUMSTANCES & OVERRIDES

### 17.1 First-Off Part Handling

**Selection Status:** Yes/No (User indicates if this is first production)

**IF** First-Off Part = Yes

- **Additional Costs Triggered:**
  1. **Trial Run Casting:** +₹500–₹2,000 (mold verification)
  2. **Trial Run Machining:** +₹1,000–₹5,000 (tool setup validation)
  3. **Inspection Premium:** 100% inspection (vs. sampling)
     - **Radiography:** Full (100% of parts) instead of sample
     - **Mechanical Test:** Full suite (vs. 10% sample)
     - **Cost Increase:** 5–10 times standard testing
  4. **Documentation:** First-Off Inspection Report + Sign-off
  5. **Engineering Review:** Labor cost ₹500–₹1,000 (internal approval)

**Total First-Off Premium: ₹2,500–₹8,500 (one-time)**

- **Amortized if order continues:** Spread over expected future orders

**Worked Example (First-Off):**

- Trial Casting: ₹1,000
- Trial Machining: ₹2,000
- Enhanced Testing: +₹200/unit (vs. ₹42 standard)
- Engineering Review: ₹750
- **Total First-Off Cost: ₹3,750 + (200 × 800) = ₹163,750 for initial batch**
- **Per Unit (800 units): ₹163,750 ÷ 800 = ₹204.69 additional**
- **Final Price: ₹6,113 + ₹205 = ₹6,318** (first batch only)

---

### 17.2 Prototype / Sample Part Handling

**Selection Status:** Yes/No (Different pricing from production)

**IF** Prototype/Sample = Yes

- **Characteristics:**
  - Qty: 1–10 units (NOT production quantity)
  - Purpose: Design verification, customer approval
  - Tolerance: May be relaxed vs. production spec
- **Cost Calculation (DIFFERENT METHOD):**
  - Material: As standard (no melting loss adjustment, use actual scrap allowance)
  - Conversion: Single unit rate (NOT volume-amortized)
    - **IF** 1 unit → ₹500–₹1,000 setup cost + material
    - **BUT IF** 5 units → ₹300–₹500 setup + material
  - Tooling: NO amortization (all tooling cost in quote)
  - Machining: Standard rates (no economy of scale)
  - Testing: Selective (customer-agreed only)
  - Overhead: HIGHER (20–25%, vs. 10–15% for production)

**Prototype Cost Example:**

- Material (5.7 kg actual): ₹2,280 (no melting loss add)
- Conversion Setup: ₹500
- Conversion Labor: ₹200
- Tooling/Fixtures: ₹500 (one unit cost)
- Machining: ₹250 (higher, no batch economy)
- Overhead (20%): ₹750
- **Total for 1 unit: ₹4,480**
- **Selling Price: ₹4,480 × 1.50 = ₹6,720** (lower margin due to complexity)

---

### 17.3 Design For Manufacturability (DFM) Suggestions

**Selection Status:** Optional user input (System can flag recommendations)

**System Suggestions IF:**

- **IF** Wall thickness < 2mm → Flag: "Increase to 2–3mm for casting ease (-5% cost)"
- **BUT IF** Undercut detected in cavity → Flag: "Relocate feature to avoid undercut (-₹200 tooling)"
- **BUT IF** Tight tolerance on casting → Flag: "Specify as post-machined (-₹100 if tolerance loosened to ±0.5mm)"
- **BUT IF** Complex core → Flag: "Simplify core geometry (-₹15/unit core cost)"

**Cost Savings IF User Accepts Suggestion:**

- Show revised quote with changes
- Display cost reduction
- Example: Design change could save ₹150–₹300/unit

---

### 17.4 Make-Or-Buy Decision Support

**Selection Status:** Optional (User can toggle between in-house vs. outsource)

**IF** User Selects "Make In-House"

- Costs as calculated above (baseline)

**BUT IF** User Selects "Outsource Casting Only"

- **Impact:**
  - Remove: Casting labor, equipment, core cost, conversion cost
  - Add: Supplier quote for cast blank (typically 50–60% of in-house casting cost)
  - Example: In-house casting ₹855 + ₹32 core + ₹114 blasting = ₹1,001
  - Outsourced blank: ₹600
  - **Savings: ₹401/unit**

**BUT IF** User Selects "Outsource All Except Machining"

- **Impact:**
  - Remove: All casting process costs
  - Add: Outsourced cast + machined blank (70% of total in-house cost)
  - Example: Total cost ₹4,702 → Outsourced: ₹3,291
  - **Savings: ₹1,411/unit (but adds supply chain risk)**

**BUT IF** User Selects "Full Outsource"

- Remove all, use supplier quote
- System prompts: "Enter supplier quote" (text field)
- Compare to in-house cost

---

## SECTION 18: QUOTE EXPORT & REPORTING

### 18.1 Quote Document Generation

**Selection Status:** Automatic (triggered after all inputs completed)

**Quote Output Sections:**

**Header:**

```
COMMERCIAL QUOTATION
Date: [Auto-populated]
Quote Ref: [Auto-generated unique ID]
Validity: 30 days
Subject: Supply of [Part Name] per drawing [Drawing No.]
```

**Part Details:**

```
Part Name: [Auto-from Scope]
Drawing Number: [Auto-from Scope]
Material: A356 (AlSi7Mg) per ASTM B26
Finish Weight: 5.7 kg
As-Cast Weight: 5.985 kg
Annual Requirement: 800 units
Batch Size: 150 units
Heat Treatment: T6 (Solution + Aged)
Surface Treatment: Shot Blasted
Testing: Radiography 10% sample
```

**Cost Breakdown (as Table):**

```
[Detailed cost table with all line items]
```

**Assumptions & Conditions:**

```
1. Price valid for annual volume of 800 units in batches of 150
2. Heat treatment per AMS 2770 (T6)
3. Inspection per ISO 8062-2 (Medium quality)
4. Delivery: FOB Factory, Bangalore
5. Lead time: 6 weeks after PO + tool approval
6. Tooling cost amortized over 5 years (OR itemized separately)
```

**Terms & Conditions (System-Generated):**

- Payment: 50% advance, 50% on delivery
- Material: As specified
- Warranty: 12 months defects in material/workmanship
- Rejection Rate Assumption: 4% casting + 3% machining (claimed during costing)

**Pricing Schedule (IF Volume Varies):**

```
Volume Pricing:
- 400 units/year: ₹7,216/unit
- 800 units/year: ₹6,113/unit (recommended)
- 1,600 units/year: ₹5,468/unit
```

---

### 18.2 Cost Summary Report (For Estimator Review)

**Internal Use Only**

**Cost Build-up Transparency:**

```
Materials: 51% (₹2,394 ÷ ₹4,702)
Processing: 23% (₹1,079 ÷ ₹4,702)
Labor & OH: 16% (₹753 ÷ ₹4,702)
Quality/Logistics: 10% (₹471 ÷ ₹4,702)
```

**Profitability Analysis (at proposed selling price):**

```
Selling Price: ₹6,113
Cost: ₹4,702
Gross Margin: ₹1,411 (30%)
Margin %: 30%
Break-Even Volume: 450 units/year (approx.)
```

**Risk Flagging:**

- **IF** Scrap allowance > 5% → Flag: "High rejection risk"
- **IF** First-time part → Flag: "Premium applied for trial setup"
- **IF** Very low volume → Flag: "Cost sensitivity to volume changes"

---

### 18.3 Historical Quote Comparison (IF available)

**System Feature (Optional):**

**IF** Similar part quoted before → Show comparison

```
Previous Similar Part (Drawing X-123):
- Material: A356 ✓ (same)
- Weight: 5.2 kg (vs. current 5.7 kg, +10%)
- Annual Qty: 500 units (vs. current 800, better volume)
- Cost/unit: ₹5,200 (vs. current ₹4,702)
- Reason for difference: Lower volume + slightly higher weight

Recommendation: Quote is COMPETITIVE
```

---

## SECTION 19: CHANGE IMPACT ANALYSIS

### 19.1 "What-If" Scenarios (Interactive Tool)

**Scenario 1: Material Grade Change**

```
Current: A356 (Cost ₹4,702)
What if we use LM25?
→ Material Multiplier: 0.95x
→ Cost saves: ₹2,394 × (1 - 0.95) ÷ 1.0 = -₹120
→ New Cost: ₹4,582 (-2.6%)

BUT LM25 has different density impact:
→ Conversion rate: Same (volume-based, not material)
→ HT rate: Different? (LM25 same family, no change assumed)
→ Final Impact: -₹120/unit only
```

**Scenario 2: Tolerance Relaxation**

```
Current: ±0.5mm precision (needs ₹178 machining)
What if we allow ±1.0mm?
→ Machining operations reduce from 2 to 1.5
→ Estimated savings: ₹60/unit
→ New Cost: ₹4,642 (-1.3%)
```

**Scenario 3: Annual Volume Doubling**

```
Current: 800 units → Cost ₹4,702
New Scenario: 1,600 units → Cost?
→ Conversion: ₹150/kg → ₹120/kg (-₹171/unit)
→ Core: ₹32 → ₹18 (-₹14/unit)
→ HT: ₹171 → ₹114 (-₹57/unit)
→ Overhead: 12% → 10% (-₹47/unit)
→ Total Savings: ₹289/unit
→ New Cost: ₹4,413 (-6.1%)
→ New Selling Price: ₹5,738 (vs. ₹6,113, -6.1%)
```

**Scenario 4: Surface Treatment Addition**

```
Current: Shot blasted only (₹114)
New Scenario: Add powder coating
→ Surface area: 250 cm² = 26.8 ft²
→ Powder coating: 26.8 × ₹55/ft² = ₹1,474/unit
→ New Surface Treatment Cost: ₹114 + ₹1,474 = ₹1,588
→ Total Cost Impact: +₹1,474/unit
→ New Total Cost: ₹6,176 (+31%)
→ New Selling Price: ₹8,029
```

---

### 19.2 Parameter Sensitivity Table

**User can see impact of single-parameter changes:**

| Parameter  | Current   | Change    | Impact/Unit | % Change |
| ---------- | --------- | --------- | ----------- | -------- |
| Volume     | 800 units | → 1,600   | -₹289       | -6.1%    |
| Material   | A356      | → LM25    | -₹120       | -2.6%    |
| Weight     | 5.7 kg    | → 6.0 kg  | +₹85        | +1.8%    |
| HT Type    | T6        | → T5      | -₹68        | -1.4%    |
| Rejection  | 4% + 3%   | → 3% + 2% | -₹130       | -2.8%    |
| Scrap Rate | 4%        | → 2%      | -₹68        | -1.4%    |
| Overhead   | 12%       | → 10%     | -₹47        | -1.0%    |

---

## SECTION 20: APPROVAL & SIGN-OFF WORKFLOW

### 20.1 Quote Approval Chain

**Selection Status:** Workflow (Automatic routing based on quote value)

**IF** Quote Total < ₹10,000/part

- **Approval by:** Estimator (self-approval)
- **Action:** Quote issued directly

**BUT IF** Quote ₹10,000–₹50,000/part

- **Approval by:** Senior Estimator + Sales Manager
- **Action:** Both must approve in system
- **Time Allowed:** 24 hours

**BUT IF** Quote > ₹50,000/part

- **Approval by:** Senior Estimator + Sales Manager + Business Head
- **Action:** All must approve
- **Time Allowed:** 48 hours
- **Escalation:** If not approved within time, auto-escalates to MD

### 20.2 Customer Communication Template

**Auto-Generated (Can Be Customized):**

```
Subject: QUOTATION – [Part Name] per Drawing [Drawing No.]

Dear [Customer Name],

Thank you for your inquiry dated [Date].

We are pleased to quote the supply of [Part Name] as per your specification.

QUOTATION SUMMARY:
- Part: [Auto-filled]
- Material: [Auto-filled]
- Finish Weight: [Auto-filled]
- Quantity: [Auto-filled] units/year
- Unit Price: ₹[Auto-filled]
- Total Value: ₹[Auto-filled]
- Lead Time: [Auto-filled] weeks
- Delivery: [Auto-filled]
- Validity: 30 days

COST BREAKDOWN:
[Detailed table]

SPECIAL NOTES:
- [Any first-off flags]
- [Any DFM suggestions]
- [Any volume-based pricing tiers]

We are confident in our ability to meet your requirements and look forward
to your feedback.

Best regards,
[Estimator Name]
[Company Details]
```

---

## SECTION 21: MASTER DATA MAINTENANCE

### 21.1 Rate Card Updates

**Selection Status:** Admin function (Periodic updates)

**Update Frequency:**

- **Material Rates:** Weekly (Linked to NALCO/LME)
  - **IF** NALCO price changes > ₹10/kg → Auto-update all active quotes for review
  - **BUT IF** Change < ₹10/kg → Manual update only
- **Conversion Rates:** Quarterly (Based on capacity utilization)
  - **IF** Capacity > 80% → Consider rate increase 3–5%
  - **BUT IF** Capacity < 50% → Consider rate discount 5–10%
- **Labor Rates:** Annual (Based on salary reviews)
  - **IF** Industry inflation > 5% → Auto-recommend rate increase
- **Machine Rates:** Annual (Based on depreciation & maintenance)
  - **IF** Machine age > 10 years → Rate may increase (more maintenance)
  - **BUT IF** Machine newly installed → Rates may decrease (higher utilization)

### 21.2 Master Data Validation

**Selection Status:** System validation (Triggered on quote generation)

- **IF** Any rate not updated in last 90 days → WARNING flag shown
- **BUT IF** All rates current → Proceed without flag
- **IF** Quote uses outdated rate → System suggests update before issuing

---

## SECTION 22: AUDIT & TRACEABILITY

### 22.1 Quote History Log

**Automatic Tracking (No user action needed)**

**Logged Information:**

- Quote ID + Timestamp
- Estimator Name + ID
- All inputs (every field value)
- All auto-calculations (formulas applied)
- Every assumption made (Criticality, rejection rates, etc.)
- All approvals + approver names
- Quote status (Draft/Approved/Issued/Accepted/Rejected)
- Final selling price

**Audit Trail Retention:** 7 years

---

### 22.2 Cost Variance Analysis (Post-Actual)

**System Feature (After Production Completion)**

**Comparison: Quoted vs. Actual**

```
IF Actual Material Cost vs. Quoted Material Cost:
- Variance > 5% → Generate variance report
- Root cause analysis dropdown: Supply shortage / Scrap higher / Other
- Action required: Adjust future quotes?

IF Actual Rejection Rate vs. Quoted Rejection Rate:
- Variance > 2% → Quality team alert
- Root cause: Process issue / Design issue / Supplier issue
- Corrective action: Adjust future risk factor

IF Actual Delivery vs. Quoted Lead Time:
- Early/Late flagged
- Pattern analysis: Recurring delays?
- Adjustment: Future lead time + buffer?
```

---

## NOTES ON IMPLEMENTATION

1. **No Assumptions:** Every dropdown, every condition has explicit values assigned
2. **Worked Examples:** Provided for all complex calculations
3. **Decision Logic:** All IF-THEN-BUT ELSE conditions fully mapped
4. **Volume Sensitivity:** Cost variations by volume explicitly calculated
5. **Master Data:** All rates linked to volume categories and characteristics
6. **Audit Trail:** Complete traceability for all estimates
7. **Change Management:** What-if scenarios enable informed decisions
8. **User Support:** Embedded guidance at every decision point
9. **Quality Assurance:** Approval workflow based on quote value
10. **Continuous Improvement:** Post-actual variance tracking for refinement
