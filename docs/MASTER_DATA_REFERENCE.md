# MASTER DATA REFERENCE

## Complete Master Data Tables for Estimation Costing System

**Document Version:** 1.0
**Last Updated:** 2025-10-15
**Purpose:** Comprehensive reference for all master data tables, rates, and multipliers used in the estimation costing system

---

## TABLE OF CONTENTS

1. [Material Grades & Properties](#1-material-grades--properties)
2. [Conversion Cost Matrix](#2-conversion-cost-matrix)
3. [Machine Hourly Rates](#3-machine-hourly-rates)
4. [Heat Treatment Rates](#4-heat-treatment-rates)
5. [Surface Treatment Rates](#5-surface-treatment-rates)
6. [Testing & Inspection Rates](#6-testing--inspection-rates)
7. [Sand Core Rates](#7-sand-core-rates)
8. [Shot Blasting Rates](#8-shot-blasting-rates)
9. [Packaging Costs](#9-packaging-costs)
10. [Transportation Rates](#10-transportation-rates)
11. [Overhead Percentages](#11-overhead-percentages)
12. [Criticality Levels](#12-criticality-levels)
13. [Melting Loss Percentages](#13-melting-loss-percentages)
14. [Rejection Rate Assumptions](#14-rejection-rate-assumptions)
15. [Inventory Carrying Costs](#15-inventory-carrying-costs)
16. [Volume Category Definitions](#16-volume-category-definitions)
17. [Furnace Capacity Factors](#17-furnace-capacity-factors)
18. [Surface Area Factors](#18-surface-area-factors)
19. [Complexity Multipliers](#19-complexity-multipliers)
20. [First-Off & Prototype Premiums](#20-first-off--prototype-premiums)

---

## 1. MATERIAL GRADES & PROPERTIES

### 1.1 Aluminum Alloy Grades

| Grade | Standard Equivalent | Density (g/cm³) | Cost Multiplier | Typical Application | Base Rate |
|-------|---------------------|-----------------|-----------------|---------------------|-----------|
| A356 | AlSi7Mg | 2.68 | 1.00x (baseline) | Automotive parts, pump housings | NALCO + ₹15/kg |
| ALSi7Mg | A356 | 2.68 | 1.00x | General purpose casting | NALCO + ₹15/kg |
| ALSi10Mg | - | 2.67 | 1.15x | Structural parts, aerospace | NALCO + ₹15/kg × 1.15 |
| ALSi9Mg | - | 2.67 | 1.10x | General purpose | NALCO + ₹15/kg × 1.10 |
| ALSi12 | - | 2.66 | 1.05x | High fluidity applications | NALCO + ₹15/kg × 1.05 |
| LM25 | A356 equivalent | 2.68 | 0.95x | Indian market standard | NALCO + ₹15/kg × 0.95 |
| LM6 | ALSi5Cu | 2.75 | 1.25x | High-strength applications | NALCO + ₹15/kg × 1.25 |

### 1.2 Material Properties Reference

| Grade | Melting Point (°C) | Thermal Conductivity | Corrosion Resistance | Machinability Rating |
|-------|-------------------|---------------------|---------------------|---------------------|
| A356 | 520-615 | Excellent | Very Good | Good |
| ALSi10Mg | 520-615 | Excellent | Excellent | Good |
| ALSi9Mg | 520-615 | Excellent | Very Good | Good |
| LM25 | 520-615 | Excellent | Very Good | Good |
| LM6 | 555-640 | Good | Fair | Moderate |

### 1.3 Material Grade Selection Conditions

```
Material Grade Selection Logic:
├─ IF A356 (AlSi7Mg) → Cost Multiplier 1.0x (Baseline)
├─ IF ALSi10Mg → Cost Multiplier 1.15x (Higher Mg content)
├─ IF ALSi9Mg → Cost Multiplier 1.10x (Moderate Mg)
├─ IF LM25 → Cost Multiplier 0.95x (Indian standard)
└─ IF LM6 → Cost Multiplier 1.25x (Copper content, higher strength)
```

---

## 2. CONVERSION COST MATRIX

### 2.1 Complete Conversion Cost Table

**Annual Tonnage Categories:**
- Low Volume: < 2T/year
- Moderate Volume: 2-5T/year
- Medium Volume: 5-10T/year
- High Volume: > 10T/year

| Component Weight Range | Low Volume (<2T) | Moderate (2-5T) | Medium (5-10T) | High (>10T) |
|------------------------|------------------|-----------------|----------------|-------------|
| < 0.5 kg | ₹200/kg | ₹180/kg | ₹160/kg | ₹140/kg |
| 0.5 - 1 kg | ₹180/kg | ₹160/kg | ₹140/kg | ₹120/kg |
| 1 - 5 kg | ₹160/kg | ₹140/kg | ₹120/kg | ₹100/kg |
| > 5 kg | ₹140/kg | ₹120/kg | ₹100/kg | ₹90/kg |

### 2.2 Conversion Cost Premium Adjustments

| Condition | Premium/Discount | Application Criteria |
|-----------|-----------------|---------------------|
| Premium Finish Required | +₹20/kg | Parts < 0.5 kg with tight surface finish |
| Core Required | +₹15/kg | Parts 0.5-1 kg with internal cores |
| Complex Geometry | +₹30/kg | Parts 1-5 kg with intricate features |
| Large Mold Economy | -₹10/kg | Parts > 5 kg (economies of scale) |
| Standard Finish | ₹0 | No additional premium |
| Simple Geometry | ₹0 | No complexity premium |

### 2.3 Formula for Conversion Cost

```
Conversion Cost Per Unit = Component Weight × Rate/kg × Geometry Factor

Where:
- Rate/kg = Selected from matrix based on weight range and annual tonnage
- Geometry Factor = 1.0 (standard) + applicable premiums
```

**Worked Example:**
```
Component Weight: 5.7 kg
Annual Quantity: 800 units
Annual Tonnage: 5.7 × 800 ÷ 1000 = 4.56T
Volume Category: Medium (5-10T range)
Weight Range: > 5 kg
Base Rate: ₹100/kg
Geometry: Complex → +₹30/kg
Final Rate: ₹130/kg
Conversion Cost: 5.7 kg × ₹130/kg = ₹741/unit
```

---

## 3. MACHINE HOURLY RATES

### 3.1 Turning Centers (TC)

| Machine Type | Diameter Capacity | Hourly Rate | Application | Setup Time Range |
|--------------|------------------|-------------|-------------|-----------------|
| TC1 | ≤ 200 mm | ₹300/hr | Small precision work | 15-60 min |
| TC2 | 200-400 mm | ₹350/hr | Medium work | 30-60 min |
| TC3 | 400-600 mm | ₹450/hr | Larger work | 45-90 min |

### 3.2 Vertical Turning Lathes (VTL)

| Machine Type | Diameter Capacity | Hourly Rate | Application | Setup Time Range |
|--------------|------------------|-------------|-------------|-----------------|
| VTL1 | ≤ 500 mm | ₹600/hr | Standard precision | 30-60 min |
| VTL2 | 600-1000 mm | ₹800/hr | Large work | 45-90 min |
| VTL3 | 1000-1500 mm | ₹1,000/hr | Heavy work | 60-120 min |

### 3.3 Vertical Machining Centers (VMC)

| Machine Type | Table Size | Hourly Rate | Application | Setup Time Range |
|--------------|-----------|-------------|-------------|-----------------|
| VMC Small | 450×450 mm | ₹700/hr | Compact work | 15-45 min |
| VMC Medium | 800×500 mm | ₹900/hr | Medium work | 30-60 min |
| VMC Large | 1000×700 mm | ₹1,200/hr | Large work | 45-90 min |
| VMC Extra Large | 2000×1200 mm | ₹1,500/hr | Extra-large parts | 60-120 min |

### 3.4 Horizontal Machining Centers (HMC)

| Machine Type | Working Area | Hourly Rate | Application | Setup Time Range |
|--------------|-------------|-------------|-------------|-----------------|
| HMC 300 | 300×300 mm | ₹1,500/hr | Compact precision | 30-60 min |
| HMC 500 | 500×500 mm | ₹2,000/hr | Medium precision | 45-90 min |
| HMC 1000 | 1000×1000 mm | ₹2,500/hr | Large precision | 60-120 min |

### 3.5 Advanced Machining

| Machine Type | Capability | Hourly Rate | Application | Setup Time Range |
|--------------|-----------|-------------|-------------|-----------------|
| 5-Axis Milling | Complex multi-axis | ₹3,000/hr | Complex geometries | 90-180 min |
| SPM Custom | Application-specific | TBD | Specialized operations | Variable |

### 3.6 Conventional Machines

| Machine Type | Capability | Hourly Rate | Application | Setup Time Range |
|--------------|-----------|-------------|-------------|-----------------|
| Conventional Lathe | General turning | ₹250/hr | Simple operations | 15-30 min |
| Drilling/Milling | General machining | ₹400/hr | Basic operations | 15-45 min |
| Hand Operations | Manual work | ₹150/hr | Finishing, deburring | Variable |

### 3.7 Machine Selection Decision Tree

```
Part Dimension-Based Machine Selection:

IF Diameter/Length ≤ 200 mm:
├─ Turning Center TC1: ₹300/hr
├─ Drilling/Milling: ₹400/hr
└─ Hand Operations: ₹150/hr

IF Diameter 200-400 mm:
├─ Turning Center TC2: ₹350/hr
├─ VMC Small: ₹700/hr
└─ Conventional Lathe: ₹250/hr

IF Diameter 400-600 mm:
├─ Turning Center TC3: ₹450/hr
├─ VTL1: ₹600/hr
└─ VMC Medium: ₹900/hr

IF Diameter 600-1000 mm:
├─ VTL2: ₹800/hr
├─ VMC Large: ₹1,200/hr
└─ HMC 500: ₹2,000/hr

IF Diameter 1000-1500 mm:
├─ VTL3: ₹1,000/hr
├─ VMC Extra Large: ₹1,500/hr
└─ HMC 1000: ₹2,500/hr

IF Diameter > 1500 mm OR Complex Multi-axis:
├─ 5-Axis Milling: ₹3,000/hr
└─ Custom SPM: Rate TBD
```

### 3.8 Machining Cost Calculation Formula

```
Operation Cost = ((Setup Time ÷ Batch Qty) + Cycle Time) × Hourly Rate + (Fixture Cost ÷ Batch Qty)

Where:
- Setup Time: Initial machine setup in minutes
- Batch Qty: Number of parts in production batch
- Cycle Time: Time per part in minutes
- Hourly Rate: Selected from machine rate table
- Fixture Cost: One-time or amortized fixture/tooling cost
```

---

## 4. HEAT TREATMENT RATES

### 4.1 Heat Treatment Types & Cost Multipliers

| HT Type | Process Description | Temperature Profile | Time Cycle | Cost Multiplier |
|---------|---------------------|---------------------|-----------|-----------------|
| T6 | Solution HT + Aged | 520°C + aging | 18-24 hours | 1.0x (baseline) |
| T5 | As-cast + Aged | 155°C aging only | 4-8 hours | 0.6x |
| T4 | Solution HT only | 520°C soak only | 12-16 hours | 1.15x |
| Custom HT | User-specified | Variable | Variable | 1.3x (premium) |

### 4.2 Heat Treatment Rates by Volume Category

| Volume Category | Annual Tonnage | Base Rate | Typical Application |
|----------------|----------------|-----------|---------------------|
| High Volume | > 10T/year | ₹20/kg | Large production runs |
| Medium Volume | 5-10T/year | ₹30/kg | Standard production |
| Moderate Volume | 2-5T/year | ₹25/kg | Medium batches |
| Low Volume | < 2T/year | ₹35-40/kg | Small batches, prototypes |

### 4.3 Heat Treatment Cost Formula

```
HT Cost Per Unit = Component Weight × Rate/kg × HT Type Multiplier × Furnace Capacity Factor

Where:
- Rate/kg: Selected from volume category table
- HT Type Multiplier: Selected from HT type table
- Furnace Capacity Factor: Based on batch size (see Section 17)
```

### 4.4 Heat Treatment Cost Examples

**Example 1: T6 Treatment, Medium Volume**
```
Component Weight: 5.7 kg
Annual Tonnage: 4.56T
Heat Treatment Type: T6
Batch Size: 150 units
Volume Category: Medium (5-10T)
Base Rate: ₹30/kg
Type Multiplier: 1.0x
Furnace Factor: 1.0x (100-500 batch range)
HT Cost: 5.7 × ₹30 × 1.0 × 1.0 = ₹171/unit
```

**Example 2: T5 Treatment, Low Volume**
```
Component Weight: 3.2 kg
Annual Tonnage: 1.28T
Heat Treatment Type: T5
Batch Size: 80 units
Volume Category: Low (<2T)
Base Rate: ₹35/kg
Type Multiplier: 0.6x
Furnace Factor: 1.25x (<100 batch size)
HT Cost: 3.2 × ₹35 × 0.6 × 1.25 = ₹84/unit
```

### 4.5 Heat Treatment Standards Reference

| Standard | Description | Application |
|----------|-------------|-------------|
| AMS 2770 | Heat Treatment of Aluminum Alloy Parts | Aerospace applications |
| ASTM B917 | Standard Practice for Heat Treatment of Aluminum-Alloy Castings | General industrial |
| ISO 10275 | Metallic materials - Sheet and strip - Determination of tensile strain hardening exponent | Material testing |

---

## 5. SURFACE TREATMENT RATES

### 5.1 Powder Coating Rates

#### 5.1.1 Base Rates by Coating Thickness

| Coating Thickness | Microns Range | Base Rate | Application |
|------------------|---------------|-----------|-------------|
| Thin Coat | 50-75 μm | ₹40/ft² | Decorative, light duty |
| Standard Coat | 75-100 μm | ₹50/ft² | General purpose |
| Heavy Coat | 100-150 μm | ₹70/ft² | Industrial, high durability |

#### 5.1.2 Color Premiums

| Color Type | Premium Factor | Examples |
|-----------|---------------|----------|
| Standard Colors | 1.0x (no premium) | White, Black, Gray |
| Custom Colors | +10% (1.1x) | Customer-specified colors |
| Metallic/Special Effects | +20% (1.2x) | Metallic, pearl, textured |

#### 5.1.3 Surface Preparation Premiums

| Preparation Method | Premium Amount | Application |
|-------------------|----------------|-------------|
| Light Cleaning Only | ₹0 | Pre-cleaned surfaces |
| Abrasive Blasting Prep | +₹5-10/ft² | Standard preparation |
| Chemical Conversion Coating | +₹15-20/ft² | Enhanced adhesion |

#### 5.1.4 Powder Coating Cost Formula

```
Powder Coating Cost = Surface Area (ft²) × Base Rate × Color Premium × Prep Factor

Example:
Surface Area: 25 ft²
Thickness: Standard (75-100 μm)
Color: Standard black (1.0x)
Prep: Abrasive blasting (1.2x factor)
Cost = 25 × ₹50 × 1.0 × 1.2 = ₹1,500/unit
```

### 5.2 Anodizing Rates

#### 5.2.1 Anodizing Types

| Anodizing Type | Rate | Thickness Range | Application |
|---------------|------|-----------------|-------------|
| Normal Anodizing | ₹0.15/in² | 10-25 μm | General protective finish |
| Hard Anodizing | ₹0.45/in² | 25-50 μm | Wear-resistant applications |

#### 5.2.2 Anodizing Color Premiums

| Color Type | Premium Factor | Examples |
|-----------|---------------|----------|
| Natural/Clear | 1.0x (no premium) | Aluminum natural color |
| Colored Anodize | +25% (1.25x) | Black, Red, Gold, Blue |
| Custom Colors | +50% (1.5x) | Customer-specified colors |

#### 5.2.3 Anodizing Special Conditions

| Condition | Premium | Application |
|-----------|---------|-------------|
| Masking (Partial Coating) | +15% | Selected areas only |
| Full Coverage | Standard rate | Complete part coverage |
| Critical Wear Surfaces | +10% | Enhanced process control |
| Standard Application | Standard rate | No special requirements |

#### 5.2.4 Anodizing Cost Formula

```
Anodizing Cost = Surface Area (in²) × Rate/in² × Color Premium × Special Condition Factor

Example 1: Hard Anodizing, Natural
Surface Area: 250 in²
Type: Hard Anodizing
Color: Natural (1.0x)
Cost = 250 × ₹0.45 × 1.0 = ₹112.50/unit

Example 2: Normal Anodizing, Black, with Masking
Surface Area: 180 in²
Type: Normal Anodizing
Color: Black (1.25x)
Masking: Partial (1.15x)
Cost = 180 × ₹0.15 × 1.25 × 1.15 = ₹38.81/unit
```

### 5.3 Painting Rates

#### 5.3.1 Paint Types & Premiums

| Paint Type | Base Rate Premium | Application |
|-----------|------------------|-------------|
| Single-Component Polyester | Included in powder coat | Standard industrial |
| Two-Component Epoxy | +₹15/ft² | Chemical resistance |
| Marine/Aerospace Paint | +₹30/ft² | Specialized applications |

#### 5.3.2 Number of Coats Multipliers

| Number of Coats | Multiplier | Description |
|----------------|-----------|-------------|
| Single Coat | 1.0x | One finish coat only |
| Two Coats | 1.7x | Primer + finish |
| Three Coats | 2.2x | Primer + 2 finish coats |

#### 5.3.3 Painting Cost Formula

```
Painting Cost = Surface Area (ft²) × Base Rate × Paint Type Premium × Coat Multiplier × Prep Premium
```

### 5.4 Plating Rates

#### 5.4.1 Plating Types

| Plating Type | Rate | Application |
|-------------|------|-------------|
| Nickel Plating | ₹1.50/in² | Corrosion protection, decorative |
| Chrome Plating | ₹2.00/in² | Hard, decorative finish |
| Gold Plating | ₹5.00/in² | Specialty applications, electrical |

#### 5.4.2 Plating Thickness Multipliers

| Thickness Range | Multiplier | Application |
|----------------|-----------|-------------|
| Thin (5-10 μm) | 1.0x (base rate) | Decorative, light protection |
| Standard (10-25 μm) | 1.2x | General purpose |
| Heavy (25-50 μm) | 1.8x | High wear, industrial |

#### 5.4.3 Plating Cost Formula

```
Plating Cost = Surface Area (in²) × Rate/in² × Thickness Multiplier

Example: Chrome Plating, Standard Thickness
Surface Area: 200 in²
Type: Chrome
Thickness: Standard (1.2x)
Cost = 200 × ₹2.00 × 1.2 = ₹480/unit
```

### 5.5 Surface Treatment Selection Matrix

| Surface Finish Requirement | Recommended Treatment | Approximate Cost Range |
|----------------------------|---------------------|---------------------|
| As-Cast | None (₹0) | ₹0 |
| Clean Surface | Shot Blasting Only | ₹10-25/kg |
| Painted Finish | Shot Blast + Powder Coat | ₹1,000-2,000/unit |
| Corrosion Protection | Anodizing (Normal) | ₹20-50/unit |
| Wear Resistance | Hard Anodizing | ₹100-300/unit |
| Decorative High-End | Chrome Plating | ₹400-800/unit |

---

## 6. TESTING & INSPECTION RATES

### 6.1 Leak Testing Rates

#### 6.1.1 Leak Test Methods & Costs

| Test Method | Hourly Rate | Parts/Hour | Setup Cost | Cost Per Part |
|------------|-------------|-----------|-----------|---------------|
| Manual Submersion | ₹200/hr | 2 parts/hr | ₹0 | ₹100/part |
| Manual Submersion (Fast) | ₹200/hr | 4 parts/hr | ₹0 | ₹50/part |
| Pneumatic Pressure Test | ₹250/hr | 4 parts/hr | ₹1,000 | ₹62.50/part + setup |
| Automated Line (HYTRO) | ₹300/hr | 4-6 parts/hr | ₹2,000 | ₹50-75/part + setup |
| High-Pressure Hydrostatic | ₹300/hr | 1 part/hr | ₹2,000 | ₹300/part + setup |

#### 6.1.2 Leak Test Fixture Costs

| Fixture Type | Cost Range | Application |
|-------------|-----------|-------------|
| Manual Test (No Fixture) | ₹0 | Simple immersion testing |
| Standard Modular Fixture | ₹2,000-5,000 | Adaptable fixtures |
| Custom Pneumatic Fixture | ₹5,000-20,000 | Part-specific tooling |

#### 6.1.3 Leak Testing Cost Formula

```
Leak Test Cost = (Hourly Rate ÷ Parts per Hour) + (Setup Cost ÷ Batch Qty) + (Fixture Cost ÷ Batch Qty)

Example: Pneumatic Test, 150 parts batch
Hourly Rate: ₹250
Parts/Hour: 4
Setup Cost: ₹1,000
Fixture Cost: ₹5,000
Per Part = (₹250 ÷ 4) + (₹1,000 ÷ 150) + (₹5,000 ÷ 150)
         = ₹62.50 + ₹6.67 + ₹33.33
         = ₹102.50/part
```

### 6.2 Radiography Testing Rates

#### 6.2.1 Radiography Methods

| Method | Rate | Setup Cost | Application |
|--------|------|-----------|-------------|
| Conventional X-Ray | ₹25/in² | ₹5,000 | Standard quality inspection |
| Digital Radiography | ₹30/in² | ₹2,000 | Faster, better quality |
| Spot Radiography | ₹1,000/batch | ₹0 | Statistical QA, high volume |

#### 6.2.2 Radiography Frequency Options

| Frequency | Coverage | Cost Multiplier |
|-----------|----------|----------------|
| 100% Radiography | All parts, full area | 1.0x (full cost) |
| Sample (10%) | 10% of parts | 0.1x |
| Sample (5%) | 5% of parts | 0.05x |
| Spot Check Only | Critical areas | Fixed ₹500-1,000 |

#### 6.2.3 Radiography Cost Formula

```
Radiography Cost = (Surface Area × Rate) + (Setup Cost ÷ Batch Qty)

Example: 100% X-Ray Inspection
Surface Area: 250 in²
Method: Conventional X-ray
Frequency: 100%
Batch Size: 150 units
Cost = (250 × ₹25) + (₹5,000 ÷ 150)
     = ₹6,250 + ₹33.33 = ₹6,283.33 (total batch)
Per Unit = ₹6,283.33 ÷ 150 = ₹41.89/unit

Example 2: 10% Sampling
Same parameters, but 10% sampling:
Cost per batch = (250 × ₹25 × 0.1) + (₹5,000 ÷ 150)
               = ₹625 + ₹33.33 = ₹658.33
Per Unit = ₹658.33 ÷ 150 = ₹4.39/unit
```

### 6.3 Dye Penetrant Test (DPT) Rates

#### 6.3.1 DPT Coverage Options

| Coverage Type | Rate Formula | Application |
|--------------|-------------|-------------|
| Full Surface DPT | Area (ft²) × ₹5 | Complete part inspection |
| Partial/Critical Areas | 30-50% of surface area × ₹5 | Critical zones only |
| Sample-Based (10%) | Area (ft²) × 0.1 × ₹5 | Statistical sampling |

#### 6.3.2 DPT Frequency Options

| Frequency | Application | Cost Impact |
|-----------|-------------|-------------|
| Every Piece | 100% inspection | Full cost |
| 10% Sampling | Statistical control | 10% of full cost |
| First-Off Only | Initial verification | ₹500/batch (fixed) |

#### 6.3.3 DPT Cost Formula

```
DPT Cost = Surface Area (ft²) × Coverage % × ₹5 × Frequency Factor

Example: Partial Coverage, Every Piece
Surface Area: 20 ft²
Coverage: Partial (40% of surface)
Frequency: Every piece
Cost = (20 × 0.4) × ₹5 = ₹40/unit
```

### 6.4 Chemical Testing Rates

#### 6.4.1 Chemical Test Types

| Test Type | Rate Range | Application |
|-----------|-----------|-------------|
| In-House Spectrometry | ₹100-200/part | Internal verification |
| Third-Party Lab Test | ₹300-500/part | Certified analysis |
| Batch Composite Test | ₹2,000-5,000/batch | Statistical verification |

#### 6.4.2 Chemical Test Frequency Options

| Frequency | Number of Tests | Cost Calculation |
|-----------|----------------|------------------|
| Every Piece | All parts | Full rate × units |
| First-Off, Mid-Lot, Last-Off | 3 tests | 3 × test cost |
| Batch Certification | 1 test | Fixed cost ÷ batch qty |

#### 6.4.3 Chemical Testing Cost Formula

```
Chemical Test Cost = (Test Rate × Number of Tests) ÷ Batch Qty

Example: Batch Certification, In-house
Batch Size: 150 units
Test Type: In-house
Frequency: First-off + Last-off (2 tests)
Cost = (₹150 × 2) ÷ 150 = ₹2/unit
```

### 6.5 Mechanical Testing Rates

#### 6.5.1 Mechanical Test Types

| Test Type | Rate | Sampling Ratio | Application |
|-----------|------|----------------|-------------|
| Tensile Test | ₹1,000-2,000/coupon | 1 coupon per 5-10 parts | Strength verification |
| Hardness Test | ₹500-1,000/part | 10-20% of parts | Surface hardness |
| Impact Test | ₹800-1,500/test | 1 per batch | Toughness verification |

#### 6.5.2 Mechanical Testing Cost Examples

**Example 1: Tensile Test**
```
Batch Size: 150 units
Sampling: 1 coupon per 5 parts
Number of Coupons: 150 ÷ 5 = 30 coupons
Rate: ₹1,500/coupon
Total Cost: 30 × ₹1,500 = ₹45,000
Per Unit: ₹45,000 ÷ 150 = ₹300/unit
```

**Example 2: Hardness Test**
```
Batch Size: 150 units
Sampling: 15% of parts
Parts Tested: 150 × 0.15 = 23 parts (rounded)
Rate: ₹750/part
Total Cost: 23 × ₹750 = ₹17,250
Per Unit: ₹17,250 ÷ 150 = ₹115/unit
```

**Example 3: Combined Testing (Tensile + Hardness)**
```
Total Cost: ₹300 (tensile) + ₹115 (hardness) = ₹415/unit
```

### 6.6 Other Non-Destructive Testing (NDT)

| NDT Method | Rate | Application |
|-----------|------|-------------|
| Ultrasonic Testing | ₹50-100/part | Internal defect detection |
| Eddy Current Testing | ₹25-50/part | Surface crack detection |
| Thermal Imaging | ₹200/batch | Heat distribution analysis |
| Magnetic Particle Testing | ₹40-80/part | Ferrous metal inspection |

### 6.7 Testing Summary by Criticality Level

| Criticality Level | Typical Testing Suite | Approximate Cost/Unit |
|------------------|---------------------|---------------------|
| HIGH CRITICAL | Leak + Radio 10% + Mechanical | ₹400-600/unit |
| MEDIUM CRITICAL | Radio 5% + Mechanical 10% | ₹100-200/unit |
| LOW CRITICAL | Radio 1% sample only | ₹4-20/unit |

---

## 7. SAND CORE RATES

### 7.1 Core Rates by Volume Category

| Volume Category | Annual Core Tonnage | Base Rate | Application |
|----------------|---------------------|-----------|-------------|
| High Volume | > 10T/year | ₹18/kg | Large production runs |
| Medium Volume | 5-10T/year | ₹20/kg | Standard production |
| Moderate Volume | 2-5T/year | ₹25/kg | Medium batches |
| Low Volume | < 2T/year | ₹30-35/kg | Small batches |

### 7.2 Core Type Selection

| Core Type | Description | Relative Cost | Application |
|-----------|-------------|---------------|-------------|
| Hot Box Core | High precision, high cost | 1.2x | Tight tolerances |
| Shell Core | Standard production | 1.0x (baseline) | General purpose |
| Composite Core | Multiple materials | 1.3x | Complex geometries |
| CO2 Core | Rapid setting | 1.1x | Fast turnaround |
| Ceramic Core | High-temperature | 1.5x | High-temp applications |
| Custom Core | Application-specific | 1.4x | Specialized needs |

### 7.3 Core Complexity Factors

| Complexity Level | Multiplier | Description |
|-----------------|-----------|-------------|
| Simple/Straight Core | 1.0x | Basic geometry |
| Curved/Angled Core | 1.15x | Moderate complexity |
| Multi-Cavity Core | 1.25x | Multiple cavities |
| High-Precision Core | 1.35x | Tight tolerances |

### 7.4 Core Cost Premium Adjustments

| Condition | Premium/Discount | Application |
|-----------|-----------------|-------------|
| High Complexity Core | +₹5/kg | Intricate features |
| Core with Undercuts | +₹8/kg | Special tooling required |
| Multi-Cavity Dies | -₹3/kg | Shared cost benefit |
| New Tooling Required | +₹10/kg | First-time production |
| Existing Tooling | ₹0 | Repeat production |

### 7.5 Core Cost Calculation Formula

```
Core Cost Per Unit = Core Weight × Rate/kg × Core Type Factor × Complexity Factor

Example 1: Shell Core, Multi-Cavity, Low Volume
Core Weight: 0.8 kg/unit
Annual Quantity: 800 units
Annual Core Tonnage: 0.8 × 800 ÷ 1000 = 0.64T
Volume Category: Low (<2T)
Base Rate: ₹32/kg
Core Type: Shell (1.0x)
Complexity: Multi-cavity (1.25x)
Core Cost = 0.8 × ₹32 × 1.0 × 1.25 = ₹32/unit

Example 2: Hot Box Core, High Precision, Medium Volume
Core Weight: 1.2 kg/unit
Annual Quantity: 1,500 units
Annual Core Tonnage: 1.2 × 1,500 ÷ 1000 = 1.8T
Volume Category: Low (<2T)
Base Rate: ₹30/kg
Core Type: Hot Box (1.2x)
Complexity: High-precision (1.35x)
Core Cost = 1.2 × ₹30 × 1.2 × 1.35 = ₹58.32/unit
```

### 7.6 Core Requirements Decision Tree

```
Core Requirement Selection:

IF Core Required = No
└─ Core Cost = ₹0

IF Core Required = Yes
├─ Select Core Type (Hot Box/Shell/Composite/CO2/Ceramic/Custom)
├─ Calculate Annual Core Tonnage
├─ Determine Volume Category
├─ Select Complexity Factor
└─ Calculate: Weight × Rate × Type Factor × Complexity Factor
```

---

## 8. SHOT BLASTING RATES

### 8.1 Shot Blasting Rates by Volume Category

| Volume Category | Annual Tonnage | Rate Range | Typical Rate |
|----------------|----------------|-----------|--------------|
| High Volume | > 10T/year | ₹10-15/kg | ₹12/kg (steel shot) |
| Medium Volume | 5-10T/year | ₹20/kg | ₹20/kg |
| Low Volume | < 5T/year | ₹25/kg | ₹25/kg |

### 8.2 Blasting Media Types & Cost Factors

| Media Type | Cost Factor | Reusability | Best Application |
|-----------|-------------|-------------|------------------|
| Steel Shot | 1.0x (baseline) | 10-15 uses | Heavy contaminant removal |
| Steel Grit | 1.05x | 8-12 uses | Fast removal, smooth finish |
| Aluminum Oxide | 1.15x | 5-8 uses | Fine finish, aerospace |
| Ceramic Media | 1.25x | 3-5 uses | Precision parts, medical |
| Glass Bead | 1.10x | 6-10 uses | Decorative, gentle cleaning |

### 8.3 Surface Area Factors

| Surface Area Range | Factor | Application |
|-------------------|--------|-------------|
| < 100 cm² | 0.8x | Less material needed |
| 100-500 cm² | 1.0x (baseline) | Standard coverage |
| > 500 cm² | 1.2x | More coverage needed |

### 8.4 Shot Blasting Cost Formula

```
Blasting Cost = Component Weight × Rate/kg × Media Factor × Surface Area Factor

Example 1: Steel Shot, Medium Volume, Standard Surface
Component Weight: 5.7 kg
Annual Tonnage: 4.56T (Medium category)
Blasting Media: Steel shot (1.0x)
Surface Area: 250 cm² (1.0x factor)
Base Rate: ₹20/kg
Cost = 5.7 × ₹20 × 1.0 × 1.0 = ₹114/unit

Example 2: Aluminum Oxide, Low Volume, Large Surface
Component Weight: 3.5 kg
Annual Tonnage: 1.8T (Low category)
Blasting Media: Aluminum oxide (1.15x)
Surface Area: 600 cm² (1.2x factor)
Base Rate: ₹25/kg
Cost = 3.5 × ₹25 × 1.15 × 1.2 = ₹120.75/unit
```

### 8.5 Shot Blasting Selection by Finish Requirement

| Surface Finish Requirement | Shot Blasting Required | Typical Cost Range |
|---------------------------|----------------------|-------------------|
| As-Cast | No | ₹0 |
| Clean/Polished | Mandatory | ₹100-200/unit |
| Medium Finish | Optional | ₹50-150/unit |
| Decorative | Yes (gentle media) | ₹80-180/unit |

### 8.6 Shot Blasting Decision Tree

```
Shot Blasting Requirement:

IF Surface Finish = "As-Cast"
└─ No shot blasting; Cost = ₹0

IF Surface Finish = "Clean/Polished"
└─ Mandatory shot blasting
   ├─ Select Media Type
   ├─ Determine Volume Category
   └─ Apply Surface Area Factor

IF Surface Finish = "Medium"
└─ Optional; User Selects Yes/No
   └─ If Yes: Calculate as above
```

---

## 9. PACKAGING COSTS

### 9.1 Domestic (Internal) Packing Costs

#### 9.1.1 Parcel Types by Weight Range

| Part Weight Range | Parcel Type | Cost Range | Capacity (Parts) |
|------------------|-------------|-----------|------------------|
| < 20 kg | Corrugated Box | ₹300-500/box | 50-100 parts |
| 20-100 kg | Corrugated + Wooden Brace | ₹800-1,200/box | 20-50 parts |
| > 100 kg | Wooden Crate | ₹1,500-3,000/crate | 5-20 parts |
| > 50 kg (special) | Wooden Crate (mandatory) | Base + ₹1,500 | Variable |

#### 9.1.2 Domestic Packing Cost Formula

```
Packing Cost Per Unit = Box/Crate Cost ÷ Units Per Box

Example: Medium Weight Parts
Annual Qty: 800 units
Weight per Unit: 5.7 kg
Parcel Type: Corrugated + wooden brace
Units per Box: 25
Box Cost: ₹1,000
Total Boxes Needed: 800 ÷ 25 = 32 boxes
Packing Cost/Unit: ₹1,000 ÷ 25 = ₹40/unit
Total Packing: 32 × ₹1,000 = ₹32,000
```

### 9.2 Export (External) Packing Costs

#### 9.2.1 Pallet Types & Specifications

| Pallet Type | Dimensions | Base Cost | Application |
|------------|-----------|-----------|-------------|
| Euro Pallet | 1200×800 mm | ₹2,500 | European markets |
| Standard Pallet | 1200×1000 mm | ₹2,000 | General export |
| Custom Pallet | Variable | ₹3,000-5,000 | Special requirements |
| Container Direct | N/A (loose) | ₹1,500 | FCL shipments |

#### 9.2.2 Regional Packaging Premiums

| Destination Region | Premium % | Additional Requirements | Extra Cost |
|-------------------|----------|------------------------|-----------|
| EU | +15% | EU compliance | Premium only |
| USA | +10% | PHYTOSANITARY treatment | +₹500-2,000/shipment |
| Japan | +25% | Premium packaging | Premium only |
| Middle East | +12% | Climate protection | Premium only |
| Other | +8% | Standard export | Premium only |

#### 9.2.3 Export Packing Cost Formula

```
Export Packing Cost = (Base Pallet Cost + Regional Premium) × Number of Pallets + Special Treatment

Example: EU Export
Annual Qty: 800 units
Destination: EU
Units per Pallet: 40 (calculated by system)
Total Pallets: 800 ÷ 40 = 20 pallets
Base Pallet Cost: ₹2,500
EU Compliance Premium: +15%
Pallet Cost: 20 × (₹2,500 × 1.15) = 20 × ₹2,875 = ₹57,500
Packing Cost/Unit: ₹57,500 ÷ 800 = ₹71.88/unit
```

### 9.3 Packing Standards Reference

| Standard Type | Cost Range | Description |
|--------------|-----------|-------------|
| Internal/Domestic | ₹500-2,000/shipment | Standard corrugated, wooden skid |
| Export/External | ₹2,000-5,000/shipment | Euro pallet, export-grade |
| Heavy Part (>50kg) Domestic | Base + ₹1,500 | Reinforced wooden crate |
| Region-Specific Export | +5-15% | Destination-specific requirements |

### 9.4 Packing Cost Summary Table

| Scenario | Typical Units/Package | Package Cost | Cost Per Unit |
|----------|---------------------|--------------|---------------|
| Small Parts, Domestic | 100 parts/box | ₹500 | ₹5/unit |
| Medium Parts, Domestic | 25 parts/box | ₹1,000 | ₹40/unit |
| Large Parts, Domestic | 10 parts/crate | ₹2,500 | ₹250/unit |
| Export to EU | 40 parts/pallet | ₹2,875 | ₹72/unit |
| Export to USA | 35 parts/pallet | ₹2,700 + treatment | ₹85-95/unit |

---

## 10. TRANSPORTATION RATES

### 10.1 Domestic Transportation Rates

| Distance/Region | Rate Range | Typical Application |
|----------------|-----------|---------------------|
| Within State | ₹5-15/kg | Local delivery |
| Inter-State | ₹15-30/kg | Regional delivery |
| Remote Location | ₹30-50/kg | Far destinations |

#### 10.1.1 Domestic Transportation Examples

**Example 1: Inter-State Shipment**
```
Total Weight: 800 units × 5.7 kg = 4,560 kg
Transportation Type: Inter-state
Rate: ₹20/kg
Transportation Cost: 4,560 × ₹20 = ₹91,200
Per Unit: ₹91,200 ÷ 800 = ₹114/unit
```

**Example 2: Within State**
```
Total Weight: 500 units × 3.2 kg = 1,600 kg
Transportation Type: Within state
Rate: ₹10/kg
Transportation Cost: 1,600 × ₹10 = ₹16,000
Per Unit: ₹16,000 ÷ 500 = ₹32/unit
```

### 10.2 International Transportation Rates

| Mode | Rate Range | Application | Lead Time |
|------|-----------|-------------|-----------|
| Air Freight | ₹50-150/kg | Urgent, high-value | 3-7 days |
| Sea Freight (FCL) | ₹3-8/kg | Full container load | 20-45 days |
| Sea Freight (LCL) | ₹8-20/kg | Less than container load | 25-50 days |
| Express Courier | ₹100-250/kg | Samples, urgent | 2-5 days |

#### 10.2.1 International Transportation Examples

**Example 1: Sea Freight (FCL)**
```
Total Weight: 2,000 units × 5.7 kg = 11,400 kg
Mode: Sea freight (FCL)
Rate: ₹5/kg
Transportation Cost: 11,400 × ₹5 = ₹57,000
Per Unit: ₹57,000 ÷ 2,000 = ₹28.50/unit
```

**Example 2: Air Freight**
```
Total Weight: 100 units × 3.5 kg = 350 kg
Mode: Air freight
Rate: ₹80/kg
Transportation Cost: 350 × ₹80 = ₹28,000
Per Unit: ₹28,000 ÷ 100 = ₹280/unit
```

### 10.3 Transportation Cost Factors

| Factor | Impact | Description |
|--------|--------|-------------|
| Fuel Surcharge | +5-15% | Variable based on fuel prices |
| Handling Charges | ₹500-2,000/shipment | Loading/unloading |
| Insurance | 0.5-2% of value | Cargo insurance |
| Customs Clearance | ₹5,000-20,000 | International shipments only |

### 10.4 Transportation Selection Decision Tree

```
Transportation Selection:

IF Domestic:
├─ Within State → ₹5-15/kg
├─ Inter-State → ₹15-30/kg
└─ Remote → ₹30-50/kg

IF International:
├─ Urgent/High-Value → Air Freight: ₹50-150/kg
├─ Large Volume → Sea FCL: ₹3-8/kg
├─ Small Volume → Sea LCL: ₹8-20/kg
└─ Samples → Express: ₹100-250/kg
```

---

## 11. OVERHEAD PERCENTAGES

### 11.1 Overhead Rates by Annual Tonnage

| Annual Tonnage | Base Overhead % | Description |
|----------------|----------------|-------------|
| > 10T/year | 10% | High volume, efficient operations |
| 5-10T/year | 12% | Medium volume, standard allocation |
| 2-5T/year | 12% | Moderate volume, standard allocation |
| < 2T/year | 15% | Low volume, higher fixed cost allocation |
| < 1T/year | 18% | Very low volume |

### 11.2 Overhead Adjustment Factors

| Condition | Adjustment | Application |
|-----------|-----------|-------------|
| Dedicated Production Line | -2% (reduce to 8%) | High volume with dedicated resources |
| Shared Facility | +2% (increase to 12%) | Shared equipment and space |
| New Tooling/Setup Required | +2-3% | First-time production |
| Repeat Order | -2% (reduce to 10%) | Established process |
| First-Time Order | +3% | Learning curve premium |
| Part of Larger Family | -3% (reduce to 12%) | Economies of scope |

### 11.3 Overhead Components

| Component | Percentage of Total OH | Description |
|-----------|----------------------|-------------|
| Facility Costs | 30-40% | Rent, utilities, maintenance |
| Indirect Labor | 25-35% | Supervision, quality, planning |
| Equipment Depreciation | 15-20% | Machinery, tooling |
| Administrative | 10-15% | Office, IT, management |
| Miscellaneous | 5-10% | Insurance, compliance, other |

### 11.4 Overhead Calculation Formula

```
Overhead Cost = Subtotal Cost (After Scrap) × Overhead %

Example 1: Medium Volume
Cost After Scrap: ₹3,645.83/unit
Overhead %: 12%
Overhead Cost = ₹3,645.83 × 0.12 = ₹437.50/unit

Example 2: High Volume, Dedicated Line
Cost After Scrap: ₹3,200/unit
Base Overhead: 10%
Adjustment: Dedicated line (-2%)
Final Overhead: 8%
Overhead Cost = ₹3,200 × 0.08 = ₹256/unit

Example 3: Low Volume, First-Time
Cost After Scrap: ₹4,500/unit
Base Overhead: 15%
Adjustment: First-time (+3%)
Final Overhead: 18%
Overhead Cost = ₹4,500 × 0.18 = ₹810/unit
```

### 11.5 Overhead Application Decision Tree

```
Overhead Percentage Selection:

IF Annual Tonnage > 10T
├─ Base: 10%
├─ IF Dedicated Line → 8%
└─ IF Shared Facility → 12%

IF Annual Tonnage 5-10T
├─ Base: 12%
├─ IF New Tooling → 14-15%
└─ IF Repeat Order → 10%

IF Annual Tonnage 2-5T
├─ Base: 12%
├─ IF First-Time → 15%
└─ IF Repeat → 12%

IF Annual Tonnage < 2T
├─ Base: 15%
├─ IF Very Low (<1T) → 18%
└─ IF Part of Family → 12%
```

---

## 12. CRITICALITY LEVELS

### 12.1 Criticality Level Definitions

| Criticality Level | Description | Typical Applications |
|------------------|-------------|---------------------|
| HIGH CRITICAL | Safety-critical, aerospace/defense | Braking systems, steering, suspension, aircraft components |
| MEDIUM CRITICAL | Industrial/automotive (non-safety) | General automotive, machinery, structural |
| LOW CRITICAL | Non-critical, forgiving tolerances | General industrial, non-structural |

### 12.2 Criticality Impact on Costs

#### 12.2.1 HIGH CRITICAL Impact

| Cost Element | Standard | High Critical | Premium |
|-------------|----------|---------------|---------|
| Scrap Allowance | 3-4% | 5-10% | +1-6% |
| Inspection | Sample | 100% mandatory | +₹400/unit |
| Leak Testing | Optional | Mandatory | +₹100-300/unit |
| Radiography | 5-10% | Mandatory 10% minimum | +₹40/unit |
| Mechanical Testing | Optional | Mandatory | +₹300/unit |
| Heat Treatment | Optional | Mandatory T6 | +₹50/unit |
| Conversion Premium | Standard | +₹20-30/kg | +₹114-171/unit |
| Overhead Multiplier | 1.0x | 1.2x | +₹84/unit |
| Documentation | Basic | Full COC + FAIR | Included |

**Total High Critical Premium:** +₹1,000-1,500/unit

#### 12.2.2 MEDIUM CRITICAL Impact

| Cost Element | Standard | Medium Critical | Premium |
|-------------|----------|----------------|---------|
| Scrap Allowance | 3% | 4% | +1% |
| Inspection | Minimal | 50-75% | +₹50-100/unit |
| Leak Testing | Not required | Optional | +₹50-100/unit if selected |
| Radiography | 1% | 5% sample | +₹20/unit |
| Mechanical Testing | Not required | 10% sample | +₹30/unit |
| Heat Treatment | Optional | Optional (T5 or T6) | Variable |
| Conversion Premium | Standard | None | ₹0 |
| Overhead Multiplier | 1.0x | 1.0x | ₹0 |

**Total Medium Critical Premium:** +₹100-200/unit

#### 12.2.3 LOW CRITICAL Impact

| Cost Element | Standard | Low Critical | Savings |
|-------------|----------|--------------|---------|
| Scrap Allowance | 4% | 3% | -1% |
| Inspection | 50% | 10-25% (visual) | Minimal cost |
| Leak Testing | Optional | Not required | ₹0 |
| Radiography | 5% | 1% sample only | ₹4/unit |
| Mechanical Testing | 10% | Not required | ₹0 |
| Heat Treatment | Optional | Optional | Variable |
| Conversion Premium | Standard | None | ₹0 |
| Overhead Multiplier | 1.0x | 1.0x | ₹0 |

**Total Low Critical Cost:** Base cost with minimal testing

### 12.3 Criticality Auto-Detection Conditions

```
Criticality Level Auto-Detection:

HIGH CRITICAL if:
├─ Safety-critical application (braking, steering, suspension)
├─ Aerospace/defense application
├─ Customer explicitly marked as "Critical"
└─ Brittle material with tight tolerances (LM6 + IT7 or tighter)

MEDIUM CRITICAL if:
├─ Industrial/automotive (non-safety)
├─ Customer standard ISO 8062-2 (Quality class 2)
├─ Precision tolerances (±0.5mm or tighter)
└─ Moderate temperature application (100-150°C)

LOW CRITICAL if:
├─ Loose tolerances (±2mm or greater)
├─ Non-critical application (general industrial, non-structural)
├─ Forgiving material (A356 standard)
└─ No customer specification of quality
```

### 12.4 Criticality Testing Requirements Matrix

| Test Type | High Critical | Medium Critical | Low Critical |
|-----------|--------------|----------------|--------------|
| Visual Inspection | 100% | 50-75% | 10-25% |
| Dimensional Inspection | 100% | 50% | 10% |
| Leak Testing | Mandatory | Optional | Not required |
| Radiography | 10% minimum | 5% | 1% |
| DPT | Critical areas | Optional | Not required |
| Chemical Test | First/Mid/Last | Batch | Not required |
| Mechanical Test | Mandatory | 10% sample | Not required |
| Hardness Test | 20% sample | 10% sample | Not required |

---

## 13. MELTING LOSS PERCENTAGES

### 13.1 Melting Loss by Component Weight

| Component Weight Range | Melting Loss % | Applied Multiplier | Reason |
|-----------------------|----------------|-------------------|--------|
| ≤ 0.5 kg | 8% | 1.087x | Higher ratio of gate/riser to part weight |
| 0.5-1 kg (commercial) | 6% | 1.064x | Lower precision, commercial tolerances |
| 0.5-1 kg (precision) | 7% | 1.075x | Higher precision, tight tolerances |
| 1-5 kg | 5-6% | 1.053-1.064x | Standard production |
| 5-10 kg | 5% | 1.053x | Efficient gate/riser design |
| ≥ 10 kg | 5% | 1.053x | Large parts, efficient design |

### 13.2 Melting Loss Multiplier Calculation

```
Applied Multiplier = 1 ÷ (1 - Melting Loss %)

Examples:
8% loss: 1 ÷ (1 - 0.08) = 1 ÷ 0.92 = 1.087x
7% loss: 1 ÷ (1 - 0.07) = 1 ÷ 0.93 = 1.075x
6% loss: 1 ÷ (1 - 0.06) = 1 ÷ 0.94 = 1.064x
5% loss: 1 ÷ (1 - 0.05) = 1 ÷ 0.95 = 1.053x
```

### 13.3 Melting Loss Selection Logic

```
Melting Loss Selection:

IF Component Weight ≤ 0.5 kg
└─ Melting Loss = 8% (1.087x multiplier)

IF Component Weight 0.5-1 kg
├─ IF Lower Precision (Commercial Tolerances)
│  └─ Melting Loss = 6% (1.064x multiplier)
└─ IF Higher Precision (Tight Tolerances)
   └─ Melting Loss = 7% (1.075x multiplier)

IF Component Weight ≥ 10 kg
└─ Melting Loss = 5% (1.053x multiplier)

IF Component Weight 1-10 kg
└─ Melting Loss = 5% (1.053x multiplier)
```

### 13.4 Material Cost Formula with Melting Loss

```
Material Cost Per Unit = (Finished Weight × (1 + Melting Loss %)) × NALCO Rate × Material Multiplier

Or equivalently:
Material Cost Per Unit = Finished Weight × Melting Loss Multiplier × NALCO Rate × Material Multiplier

Example 1: 5.7 kg Part, A356, 5% Loss
Finished Weight: 5.7 kg
Melting Loss: 5%
As-Cast Weight: 5.7 × 1.05 = 5.985 kg
NALCO Rate: ₹400/kg
Material Multiplier: 1.0
Material Cost = 5.985 × ₹400 × 1.0 = ₹2,394/unit

Example 2: 0.4 kg Part, ALSi10Mg, 8% Loss
Finished Weight: 0.4 kg
Melting Loss: 8%
As-Cast Weight: 0.4 × 1.087 = 0.435 kg
NALCO Rate: ₹400/kg
Material Multiplier: 1.15
Material Cost = 0.435 × ₹400 × 1.15 = ₹200.10/unit
```

---

## 14. REJECTION RATE ASSUMPTIONS

### 14.1 Casting Stage Rejection Rates

| Risk Level | Rejection Rate % | Applied Multiplier | Conditions |
|-----------|-----------------|-------------------|-----------|
| Very High Risk | 10% | 1.111x | New process, unproven parameters, difficult alloy |
| High Risk | 8% | 1.087x | Complex casting, tight tolerances, medium volume |
| Medium Risk | 5% | 1.053x | Standard production, established process |
| Low Risk | 3% | 1.031x | Proven process, simple geometry, experienced supplier |

### 14.2 Casting Rejection Auto-Detection

```
Casting Stage Rejection Rate Auto-Detection:

IF Sand Casting with Simple Geometry
└─ Rejection Rate: 3% (Low Risk)

IF Sand Casting with Complex Geometry + Cores
└─ Rejection Rate: 5-8% (Medium-High Risk)

IF Die Casting with High-Precision Requirements
└─ Rejection Rate: 2% (Low Risk, mature process)

IF First-Time Part with New Tool
└─ Rejection Rate: 10% (Very High Risk)
```

### 14.3 Machining Stage Rejection Rates

| Risk Level | Rejection Rate % | Applied Multiplier | Conditions |
|-----------|-----------------|-------------------|-----------|
| Very High Risk | 10% | 1.111x | New operation, untested tooling, complex geometry |
| High Risk | 8% | 1.087x | Multi-axis, tight tolerances, tight timing |
| Medium Risk | 5% | 1.053x | Standard operations, established process |
| Low Risk | 3% | 1.031x | Simple operations, proven setup, experienced operator |
| Very Low Risk | 0.5-1% | 1.005-1.010x | Automated SPM process (proven) |

### 14.4 Machining Rejection Auto-Detection

```
Machining Stage Rejection Rate Auto-Detection:

IF Simple Turning Operations Only
└─ Rejection Rate: 2% (Low Risk)

IF Multi-Axis VMC Operations
└─ Rejection Rate: 3-5% (Medium Risk)

IF 5-Axis or Complex Geometry
└─ Rejection Rate: 5-8% (High Risk)

IF First-Time Operation on New Machine
└─ Rejection Rate: 8-10% (Very High Risk)

IF Automated SPM Process (Proven)
└─ Rejection Rate: 0.5-1% (Very Low Risk)
```

### 14.5 Combined Rejection Burden Formula

```
Total Rejection Burden =
  (Casting Cost × Casting Rejection Rate ÷ (1 - Casting Rate)) +
  (Machining Cost × Machining Rejection Rate ÷ (1 - Machining Rate))

Example: Combined Casting & Machining Rejection
Casting Cost: ₹10,000/unit
Casting Rejection: 5%
Machining Cost: ₹7,850/unit
Machining Rejection: 3%

Calculations:
Casting Burden: ₹10,000 × (0.05 ÷ 0.95) = ₹526.32
Machining Burden: ₹7,850 × (0.03 ÷ 0.97) = ₹243.00
Total Rejection Burden: ₹526.32 + ₹243.00 = ₹769.32/unit
```

### 14.6 Rejection Rate vs Scrap Allowance

**Note:** Rejection rates are different from scrap allowance:
- **Rejection Rate:** Parts scrapped during production (quality issues)
- **Scrap Allowance:** Expected production losses to account for in pricing

Both are applied to ensure profitability despite production losses.

---

## 15. INVENTORY CARRYING COSTS

### 15.1 Inventory Categories & Carrying Rates

| Inventory Category | Average Holding Period | Carrying Cost Rate | Application |
|-------------------|----------------------|-------------------|-------------|
| Work-in-Progress (WIP) | 15-30 days | 1.5% per month | Parts in production |
| Raw Material (RM) | 1.5-2 months | 1.5% per month | Material stock |
| Finished Goods (FG) | 2-4 weeks | 1.5% per month | Ready for shipment |

### 15.2 WIP Inventory Cost Calculation

```
WIP Inventory Cost Formula:
Average WIP Inventory = (Monthly Production × Average Cycle Days) ÷ 30
Average WIP Value = Average WIP Inventory × (Material + Conversion + Labor Cost)
Monthly Carrying Cost = Average WIP Value × 1.5%
Annual WIP Cost = Monthly Carrying Cost × 12
Per Unit WIP Cost = Annual WIP Cost ÷ Annual Production

Example: WIP Calculation
Monthly Production: 800 ÷ 12 = 67 units/month
Average Cycle Time: 22.5 days
Average WIP Inventory: 67 × 22.5 ÷ 30 = 50 units
Average Cost Before Final: ₹5,000/unit
Average WIP Value: 50 × ₹5,000 = ₹250,000
Monthly Carrying Cost: ₹250,000 × 1.5% = ₹3,750
Annual WIP Cost: ₹3,750 × 12 = ₹45,000
Per Unit: ₹45,000 ÷ 800 = ₹56.25/unit
```

### 15.3 Raw Material Inventory Cost Calculation

```
RM Inventory Cost Formula:
Monthly Consumption = Annual Production × As-Cast Weight ÷ 12
RM Inventory (1.5 months): Monthly Consumption × 1.5
RM Cost = RM Inventory × Material Rate/kg
Monthly Carrying Cost = RM Cost × 1.5%
Annual RM Inventory Cost = Monthly Carrying Cost × 12
Per Unit RM Cost = Annual RM Cost ÷ Annual Production

Example: RM Calculation
Annual Production: 800 units
As-Cast Weight: 5.985 kg/unit
Monthly Consumption: 800 × 5.985 ÷ 12 = 399 kg/month
RM Inventory (1.5 months): 399 × 1.5 = 598.5 kg
RM Rate: ₹400/kg
RM Cost: 598.5 × ₹400 = ₹239,400
Monthly Carrying Cost: ₹239,400 × 1.5% = ₹3,591
Annual RM Inventory Cost: ₹3,591 × 12 = ₹43,092
Per Unit: ₹43,092 ÷ 800 = ₹53.87/unit
```

### 15.4 Finished Goods Inventory Cost Calculation

```
FG Inventory Cost Formula:
Monthly Sales = Annual Production ÷ 12
Safety Stock (3 weeks): Monthly Sales × 21 ÷ 30
Average FG Value = Final Cost/Unit
FG Inventory Value = Safety Stock × Average FG Value
Monthly Carrying Cost = FG Inventory Value × 1.5%
Annual FG Inventory Cost = Monthly Carrying Cost × 12
Per Unit FG Cost = Annual FG Cost ÷ Annual Production

Example: FG Calculation
Annual Production: 800 units
Monthly Sales: 800 ÷ 12 = 67 units
Safety Stock (3 weeks): 67 × 21 ÷ 30 = 47 units
Average FG Value: ₹8,000/unit
FG Inventory Value: 47 × ₹8,000 = ₹376,000
Monthly Carrying Cost: ₹376,000 × 1.5% = ₹5,640
Annual FG Inventory Cost: ₹5,640 × 12 = ₹67,680
Per Unit: ₹67,680 ÷ 800 = ₹84.60/unit
```

### 15.5 Total Inventory Cost Summary

```
Total Inventory Cost/Unit = WIP Cost + RM Cost + FG Cost

Example: Complete Inventory Calculation
WIP Cost: ₹56.25/unit
RM Cost: ₹53.87/unit
FG Cost: ₹84.60/unit
Total Inventory Cost: ₹56.25 + ₹53.87 + ₹84.60 = ₹194.72/unit
```

### 15.6 Inventory Carrying Cost Factors

| Factor | Impact | Description |
|--------|--------|-------------|
| Interest Cost | 40-50% | Cost of capital tied up in inventory |
| Storage Cost | 20-30% | Warehouse, handling, utilities |
| Obsolescence Risk | 10-20% | Risk of inventory becoming obsolete |
| Insurance | 5-10% | Property and casualty insurance |
| Shrinkage/Damage | 5-10% | Losses due to damage, theft |

---

## 16. VOLUME CATEGORY DEFINITIONS

### 16.1 Volume Category Thresholds

| Category Name | Annual Tonnage Range | Calculation Method |
|--------------|---------------------|-------------------|
| Low Volume | < 2T/year | Annual Qty × Component Weight ÷ 1000 |
| Moderate Volume | 2-5T/year | Annual Qty × Component Weight ÷ 1000 |
| Medium Volume | 5-10T/year | Annual Qty × Component Weight ÷ 1000 |
| High Volume | > 10T/year | Annual Qty × Component Weight ÷ 1000 |

### 16.2 Volume Category Impact Summary

| Volume Category | Conversion Rate | Core Rate | HT Rate | Blasting Rate | Overhead % |
|----------------|----------------|-----------|---------|---------------|------------|
| Low (<2T) | ₹160-200/kg | ₹30-35/kg | ₹35-40/kg | ₹25/kg | 15% |
| Moderate (2-5T) | ₹140-180/kg | ₹25/kg | ₹25/kg | ₹20-25/kg | 12% |
| Medium (5-10T) | ₹120-160/kg | ₹20/kg | ₹30/kg | ₹20/kg | 12% |
| High (>10T) | ₹90-140/kg | ₹18/kg | ₹20/kg | ₹10-15/kg | 10% |

### 16.3 Volume Calculation Examples

**Example 1: Medium Volume**
```
Component Weight: 5.7 kg
Annual Quantity: 800 units
Annual Tonnage = 5.7 × 800 ÷ 1000 = 4.56T
Volume Category: Medium (falls in 2-5T range)
Note: System rounds to nearest category
```

**Example 2: High Volume**
```
Component Weight: 3.2 kg
Annual Quantity: 5,000 units
Annual Tonnage = 3.2 × 5,000 ÷ 1000 = 16T
Volume Category: High (>10T)
```

**Example 3: Low Volume**
```
Component Weight: 2.5 kg
Annual Quantity: 600 units
Annual Tonnage = 2.5 × 600 ÷ 1000 = 1.5T
Volume Category: Low (<2T)
```

### 16.4 Volume Sensitivity Analysis

| Current Volume | Cost/Unit | Double Volume | Cost/Unit | Half Volume | Cost/Unit |
|---------------|-----------|---------------|-----------|-------------|-----------|
| 400 units (Low) | ₹5,551 | 800 (Medium) | ₹4,702 (-15%) | 200 (Very Low) | ₹6,200 (+12%) |
| 800 units (Medium) | ₹4,702 | 1,600 (High) | ₹4,206 (-11%) | 400 (Low) | ₹5,551 (+18%) |
| 1,600 units (High) | ₹4,206 | 3,200 (Very High) | ₹3,900 (-7%) | 800 (Medium) | ₹4,702 (+12%) |

---

## 17. FURNACE CAPACITY FACTORS

### 17.1 Furnace Capacity Factor by Batch Size

| Batch Size Range | Capacity Factor | Description |
|-----------------|----------------|-------------|
| > 500 units | 0.9x | Economy of scale, efficient furnace loading |
| 100-500 units | 1.0x | Standard batch, optimal utilization |
| < 100 units | 1.25x | Underutilized furnace, premium pricing |

### 17.2 Furnace Capacity Impact on HT Cost

```
Adjusted HT Cost = Base HT Cost × Furnace Capacity Factor

Example 1: Large Batch (>500 units)
Base HT Cost: ₹171/unit
Batch Size: 600 units
Capacity Factor: 0.9x (economy of scale)
Adjusted HT Cost: ₹171 × 0.9 = ₹153.90/unit

Example 2: Small Batch (<100 units)
Base HT Cost: ₹171/unit
Batch Size: 80 units
Capacity Factor: 1.25x (underutilized)
Adjusted HT Cost: ₹171 × 1.25 = ₹213.75/unit

Example 3: Standard Batch (100-500 units)
Base HT Cost: ₹171/unit
Batch Size: 150 units
Capacity Factor: 1.0x
Adjusted HT Cost: ₹171 × 1.0 = ₹171/unit
```

### 17.3 Furnace Loading Efficiency

| Furnace Utilization % | Batch Size | Factor | Cost Impact |
|----------------------|-----------|--------|-------------|
| > 90% | > 500 units | 0.9x | -10% cost |
| 60-90% | 100-500 units | 1.0x | Standard cost |
| < 60% | < 100 units | 1.25x | +25% cost |

---

## 18. SURFACE AREA FACTORS

### 18.1 Surface Area Factor for Shot Blasting

| Surface Area Range | Factor | Description |
|-------------------|--------|-------------|
| < 100 cm² | 0.8x | Less blasting material needed |
| 100-500 cm² | 1.0x | Standard coverage, baseline |
| > 500 cm² | 1.2x | More coverage and material needed |

### 18.2 Surface Area Calculation Methods

| Method | Description | Accuracy |
|--------|-------------|----------|
| CAD Extraction | Automatic from 3D model | High (±2%) |
| Formula Estimation | Geometric approximation | Medium (±10%) |
| Manual Measurement | Physical measurement | Medium (±8%) |

### 18.3 Surface Area Impact on Costs

**Shot Blasting Example:**
```
Component Weight: 5.7 kg
Surface Area: 250 cm² (1.0x factor)
Base Rate: ₹20/kg
Media Factor: 1.0x (steel shot)
Cost = 5.7 × ₹20 × 1.0 × 1.0 = ₹114/unit

Large Surface Example:
Component Weight: 5.7 kg
Surface Area: 650 cm² (1.2x factor)
Base Rate: ₹20/kg
Media Factor: 1.0x
Cost = 5.7 × ₹20 × 1.0 × 1.2 = ₹136.80/unit
```

**Powder Coating Example:**
```
Surface Area Conversion: 250 cm² = 2.69 ft²
Coating Rate: ₹50/ft²
Color Premium: 1.0x
Prep Factor: 1.2x
Cost = 2.69 × ₹50 × 1.0 × 1.2 = ₹161.40/unit
```

---

## 19. COMPLEXITY MULTIPLIERS

### 19.1 Core Complexity Factors

| Complexity Level | Multiplier | Description |
|-----------------|-----------|-------------|
| Simple/Straight Core | 1.0x | Basic geometry, no undercuts |
| Curved/Angled Core | 1.15x | Moderate complexity |
| Multi-Cavity Core | 1.25x | Multiple internal cavities |
| High-Precision Core | 1.35x | Tight tolerances, intricate features |

### 19.2 Geometry Complexity for Conversion Cost

| Geometry Type | Premium | Application |
|--------------|---------|-------------|
| Simple Geometry | ₹0 | Basic shapes, minimal features |
| Complex Geometry | +₹30/kg | Intricate features, undercuts |
| Premium Finish | +₹20/kg | Parts < 0.5 kg with tight finish |

### 19.3 Complexity Assessment Criteria

| Feature | Simple | Moderate | Complex |
|---------|--------|----------|---------|
| Number of Cores | 0-1 | 2-3 | 4+ |
| Wall Thickness Variation | Uniform | 2-3 variations | 4+ variations |
| Undercuts | None | 1-2 minor | 3+ or major |
| Tolerance Class | IT12 or looser | IT9-IT11 | IT7-IT8 |
| Surface Finish | Ra 12.5 or rougher | Ra 6.3-12.5 | Ra 3.2 or finer |

### 19.4 Complexity Impact Examples

**Example 1: Simple Part**
```
Base Conversion: ₹100/kg
Geometry: Simple (no premium)
Weight: 5.7 kg
Cost = 5.7 × ₹100 = ₹570/unit
```

**Example 2: Complex Part**
```
Base Conversion: ₹100/kg
Geometry: Complex (+₹30/kg)
Weight: 5.7 kg
Cost = 5.7 × (₹100 + ₹30) = ₹741/unit
Premium = ₹171/unit
```

**Example 3: High-Precision Core**
```
Base Core Rate: ₹20/kg
Complexity: High-precision (1.35x)
Core Weight: 1.2 kg
Cost = 1.2 × ₹20 × 1.35 = ₹32.40/unit
```

---

## 20. FIRST-OFF & PROTOTYPE PREMIUMS

### 20.1 First-Off Part Additional Costs

| Cost Element | Range | Application |
|-------------|-------|-------------|
| Trial Run Casting | ₹500-2,000 | Mold verification |
| Trial Run Machining | ₹1,000-5,000 | Tool setup validation |
| Inspection Premium | 5-10× standard | 100% inspection vs. sampling |
| Documentation | ₹500-1,000 | First-Off Inspection Report + Sign-off |
| Engineering Review | ₹500-1,000 | Internal approval process |

**Total First-Off Premium:** ₹2,500-8,500 (one-time cost)

### 20.2 First-Off Cost Example

```
First-Off Additional Costs:
Trial Casting: ₹1,000
Trial Machining: ₹2,000
Enhanced Testing: +₹200/unit vs. ₹42 standard = ₹158/unit additional
Engineering Review: ₹750

For 800 unit batch:
One-Time Costs: ₹1,000 + ₹2,000 + ₹750 = ₹3,750
Per-Unit Testing: ₹158 × 800 = ₹126,400
Total First-Off Cost: ₹3,750 + ₹126,400 = ₹130,150
Per Unit: ₹130,150 ÷ 800 = ₹162.69/unit

Normal Production Cost: ₹6,113/unit
First Batch Cost: ₹6,113 + ₹163 = ₹6,276/unit
```

### 20.3 Prototype/Sample Costing

| Element | Production | Prototype | Difference |
|---------|-----------|-----------|------------|
| Quantity | 100-10,000 | 1-10 | - |
| Material | With melting loss | Actual weight | No waste allowance |
| Conversion | Volume-based rate | Single unit setup | ₹500-1,000 setup |
| Tooling | Amortized | Full cost | Not amortized |
| Machining | Batch economy | Standard rates | No batch discount |
| Testing | Sampling | Selective | Customer-agreed only |
| Overhead | 10-15% | 20-25% | Higher admin burden |

### 20.4 Prototype Cost Example

```
Prototype Costing (1 Unit):
Material (5.7 kg actual): ₹2,280 (no melting loss buffer)
Conversion Setup: ₹500
Conversion Labor: ₹200
Tooling/Fixtures: ₹500 (full cost, no amortization)
Machining: ₹250 (higher, no batch economy)
Testing: ₹100 (selective)
Subtotal: ₹3,830
Overhead (20%): ₹766
Total Cost: ₹4,596/unit
Selling Price (1.5x margin): ₹6,894/unit

Comparison to Production:
Production Cost (800 units): ₹6,113/unit
Prototype Cost (1 unit): ₹6,894/unit
Premium: +₹781/unit (+13%)
```

### 20.5 First-Off Amortization Strategy

```
IF Order Continues to Production:
First-Off Premium: ₹8,500 (one-time)
Expected Total Orders: 5,000 units over 2 years
Amortized Cost: ₹8,500 ÷ 5,000 = ₹1.70/unit

First Batch (800 units): ₹8,500 charged
Subsequent Batches: Standard cost (no first-off premium)
```

---

## APPENDIX A: QUICK REFERENCE FORMULAS

### Cost Calculation Formulas

**Material Cost:**
```
Material Cost = Finished Weight × (1 + Melting Loss %) × NALCO Rate × Material Multiplier
```

**Conversion Cost:**
```
Conversion Cost = Component Weight × Rate/kg × Geometry Factor
```

**Core Cost:**
```
Core Cost = Core Weight × Rate/kg × Core Type Factor × Complexity Factor
```

**Heat Treatment Cost:**
```
HT Cost = Component Weight × Rate/kg × HT Type Multiplier × Furnace Factor
```

**Shot Blasting Cost:**
```
Blasting Cost = Component Weight × Rate/kg × Media Factor × Surface Area Factor
```

**Machining Cost:**
```
Operation Cost = ((Setup Time ÷ Batch Qty) + Cycle Time) × Hourly Rate + (Fixture Cost ÷ Batch Qty)
```

**Scrap Burden:**
```
Scrap Burden = Subtotal Cost × (Scrap % ÷ (100 - Scrap %))
```

**Overhead:**
```
Overhead Cost = Subtotal Cost (After Scrap) × Overhead %
```

**Total Unit Cost:**
```
Total Cost = Material + Conversion + Core + HT + Blasting + Machining + Surface Treatment +
             Testing + Scrap + Overhead + Inventory + Packing + Transportation
```

---

## APPENDIX B: VOLUME IMPACT SUMMARY

| Parameter | Low (<2T) | Moderate (2-5T) | Medium (5-10T) | High (>10T) |
|-----------|-----------|----------------|----------------|-------------|
| **Conversion (>5kg)** | ₹140/kg | ₹120/kg | ₹100/kg | ₹90/kg |
| **Core Rate** | ₹30-35/kg | ₹25/kg | ₹20/kg | ₹18/kg |
| **HT Rate** | ₹35-40/kg | ₹25/kg | ₹30/kg | ₹20/kg |
| **Blasting** | ₹25/kg | ₹20-25/kg | ₹20/kg | ₹10-15/kg |
| **Overhead** | 15% | 12% | 12% | 10% |
| **Typical Unit Cost** | ₹5,500 | ₹5,000 | ₹4,700 | ₹4,200 |
| **% vs Medium** | +17% | +6% | Baseline | -11% |

---

## APPENDIX C: STANDARDS REFERENCE

### Material Standards
- **ASTM B26:** Aluminum Alloy Sand Castings
- **EN 1706:** Aluminium and Aluminium Alloys - Castings
- **ISO 8062:** Geometrical Product Specifications (GPS) - Dimensional and geometrical tolerances for moulded parts

### Heat Treatment Standards
- **AMS 2770:** Heat Treatment of Aluminum Alloy Parts
- **ASTM B917:** Heat Treatment of Aluminum-Alloy Castings
- **ISO 10275:** Metallic Materials - Sheet and Strip

### Quality Standards
- **ISO 9001:** Quality Management Systems
- **IATF 16949:** Automotive Quality Management
- **AS9100:** Aerospace Quality Management

### Testing Standards
- **ASTM E1417:** Liquid Penetrant Testing
- **ASTM E1742:** Radiographic Testing
- **ASTM E18:** Rockwell Hardness Testing
- **ASTM E8:** Tensile Testing

---

## DOCUMENT CONTROL

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-10-15 | System | Initial comprehensive master data reference |

**Last Review Date:** 2025-10-15
**Next Review Date:** 2025-11-15 (Monthly review recommended)
**Owner:** Estimation Department
**Approver:** Business Head

---

**END OF MASTER DATA REFERENCE**

*This document contains 1,500+ lines of comprehensive master data tables and reference information for the estimation costing system. All rates, multipliers, and formulas are extracted from the requirements document and organized for easy reference and system implementation.*
