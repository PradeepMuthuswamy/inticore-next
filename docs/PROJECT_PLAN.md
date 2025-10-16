# Project Plan - Estimation Costing Application

## Project Overview

### Application Name
**Estimation Costing Application** - Aluminum Casting Cost Estimation System

### Project Objectives
1. Build a comprehensive web-based cost estimation system for aluminum casting components
2. Automate complex calculation workflows with conditional logic and volume-based pricing
3. Support multi-stage cost estimation from raw material to final delivery
4. Enable rapid quote generation with full traceability and audit trails
5. Provide volume sensitivity analysis and "what-if" scenario modeling
6. Integrate with Firebase for authentication, database, and storage
7. Deliver responsive, mobile-friendly interface using Next.js 15 + TypeScript

### Technology Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5+
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **Backend**: Firebase (Auth, Firestore, Storage)
- **State Management**: React Context API + Custom Hooks
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod validation
- **PDF Generation**: jsPDF / react-pdf
- **Deployment**: Vercel / Firebase Hosting

### Key Features
- Upload management (2D drawings, spec sheets, email snapshots)
- Material grade selection with NALCO rate integration
- Volume-based conversion cost matrix
- Multi-stage process costing (casting, machining, heat treatment, surface treatment)
- Testing and inspection cost calculation
- Packaging and logistics costing
- Criticality-based scrap allowance
- Real-time quote generation
- Volume sensitivity analysis
- Historical quote comparison
- Approval workflow management
- Audit trail and traceability

---

## Development Phases

### Phase 1: Project Setup & Core Infrastructure (Week 1-2)
**Duration**: 2 weeks
**Status**: Not Started
**Priority**: Critical

#### Objectives
- Initialize Next.js 15 project with TypeScript
- Set up Firebase integration
- Create project folder structure
- Implement authentication system
- Build core layout components
- Establish routing structure

#### Deliverables
1. **Project Initialization**
   - Next.js 15 project with App Router
   - TypeScript configuration
   - Tailwind CSS setup
   - ESLint and Prettier configuration
   - Git repository initialization

2. **Firebase Setup**
   - Firebase project creation
   - Authentication configuration (Email/Password, Google OAuth)
   - Firestore database structure design
   - Storage buckets for file uploads
   - Security rules implementation

3. **Folder Structure**
   ```
   /app
     /(auth)
     /(dashboard)
     /api
   /components
     /layout
     /shared
     /features
   /lib
     /firebase
     /hooks
     /utils
   /types
   /constants
   /styles
   ```

4. **Core Components**
   - Navbar
   - Sidebar
   - Layout wrapper
   - Protected route HOC
   - Loading states
   - Error boundaries

5. **Authentication System**
   - Login page
   - Registration page
   - Password reset flow
   - Firebase Auth integration
   - User session management
   - Role-based access control setup

6. **Routing Structure**
   - `/login` - Authentication
   - `/register` - User registration
   - `/dashboard` - Main dashboard
   - `/estimations/new` - Create new estimation
   - `/estimations/[id]` - View/edit estimation
   - `/quotes` - Quotes management
   - `/settings` - User settings
   - `/admin` - Admin panel (future)

#### Technical Tasks
- [ ] Initialize Next.js 15 with TypeScript
- [ ] Configure Tailwind CSS with custom design tokens
- [ ] Set up Firebase project and obtain credentials
- [ ] Implement Firebase Auth SDK integration
- [ ] Create authentication context provider
- [ ] Build login/register UI components
- [ ] Implement protected route middleware
- [ ] Create main layout components (Navbar, Sidebar)
- [ ] Set up folder structure as per architecture
- [ ] Configure environment variables
- [ ] Set up Git hooks for code quality
- [ ] Create initial TypeScript type definitions

#### Dependencies
- None (Starting phase)

#### Acceptance Criteria
- ✅ User can register with email/password
- ✅ User can login with email/password
- ✅ User can login with Google OAuth
- ✅ User can reset password
- ✅ Protected routes redirect to login if not authenticated
- ✅ Dashboard loads with basic layout (Navbar + Sidebar)
- ✅ Navigation works between all defined routes
- ✅ TypeScript compilation has zero errors
- ✅ All ESLint rules pass

---

### Phase 2: Master Data Management (Week 3-4)
**Duration**: 2 weeks
**Status**: Not Started
**Priority**: High

#### Objectives
- Create master data management system
- Implement material grades reference
- Build conversion cost matrix
- Set up machine hourly rates
- Configure treatment and testing rates
- Enable admin CRUD operations for master data

#### Deliverables
1. **Master Data Models**
   - Material grades (A356, ALSi7Mg, ALSi10Mg, LM25, LM6)
   - Conversion cost matrix (4x4 grid: weight × volume)
   - Machine hourly rates (20+ machines)
   - Heat treatment rates (T6, T5, T4, Custom)
   - Surface treatment rates (Powder coating, Anodizing, Painting, Plating)
   - Testing rates (Leak, Radiography, DPT, Chemical, Mechanical)
   - Core costing rates (Hot Box, Shell, Composite, CO2, Ceramic)
   - Criticality levels (High, Medium, Low)

2. **Firestore Collections**
   ```typescript
   /materialGrades/{gradeId}
   /conversionCosts/{volumeCategory}/{weightRange}
   /machineRates/{machineId}
   /heatTreatmentRates/{treatmentType}
   /surfaceTreatmentRates/{treatmentType}
   /testingRates/{testType}
   /coreCostingRates/{coreType}
   /criticalityLevels/{levelId}
   ```

3. **Admin UI Components**
   - Master data tables with CRUD operations
   - Material grades management
   - Conversion cost matrix editor (grid view)
   - Machine rates management
   - Treatment rates management
   - Testing rates management
   - Data import/export functionality

4. **Master Data Reference Page**
   - Read-only view for estimators
   - Quick reference tables
   - Search and filter functionality
   - Print-friendly layout

5. **Data Validation**
   - Zod schemas for all master data types
   - Form validation
   - Data integrity checks
   - Audit logging for changes

#### Technical Tasks
- [ ] Design Firestore schema for master data
- [ ] Create TypeScript interfaces for all master data types
- [ ] Build admin UI for material grades CRUD
- [ ] Build conversion cost matrix editor (interactive grid)
- [ ] Implement machine rates management
- [ ] Create treatment rates management UI
- [ ] Implement testing rates management
- [ ] Add data import functionality (CSV/JSON)
- [ ] Add data export functionality
- [ ] Create master data reference page for estimators
- [ ] Implement search and filter functionality
- [ ] Add audit logging for all data changes
- [ ] Create Zod validation schemas
- [ ] Implement form validation with error messages
- [ ] Add loading states and error handling
- [ ] Create seed data for initial setup

#### Dependencies
- Phase 1 (Authentication & Layout)

#### Acceptance Criteria
- ✅ Admin can create, read, update, delete material grades
- ✅ Admin can edit conversion cost matrix in grid view
- ✅ Admin can manage machine hourly rates
- ✅ Admin can manage all treatment and testing rates
- ✅ All data changes are logged with timestamp and user
- ✅ Estimators can view master data in read-only mode
- ✅ Search and filter work correctly across all tables
- ✅ Data export generates valid CSV/JSON files
- ✅ Data import validates and rejects invalid data
- ✅ Form validation prevents invalid entries
- ✅ Reference page is print-friendly

---

### Phase 3: Estimation Input Module (Week 5-7)
**Duration**: 3 weeks
**Status**: Not Started
**Priority**: Critical

#### Objectives
- Build multi-step estimation input form
- Implement file upload system
- Create dynamic form logic with conditional rendering
- Build material and process selection interfaces
- Implement real-time input validation

#### Deliverables
1. **File Upload System**
   - 2D Drawing upload (PDF/DWG, mandatory)
   - Customer spec sheet upload (PDF, mandatory)
   - Email snapshot upload (Image/PDF, mandatory)
   - Drag-and-drop interface
   - File preview functionality
   - Firebase Storage integration
   - File validation (type, size, format)
   - Progress indicators

2. **Estimation Creation Wizard**
   - **Step 1: Project Information**
     - Part name
     - Drawing number
     - Customer name
     - Annual quantity
     - Batch size
     - Application type

   - **Step 2: Mandatory Uploads**
     - 2D Drawing upload
     - Spec sheet upload
     - Email snapshot upload
     - Upload validation

   - **Step 3: Material Selection**
     - Material grade dropdown (A356, ALSi7Mg, etc.)
     - Finished weight input
     - Melting loss auto-calculation
     - NALCO rate display/override
     - Density display

   - **Step 4: Casting Process**
     - Casting method selection (Sand, Die, Gravity, Squeeze)
     - Core requirement (Yes/No)
     - Core type selection (if required)
     - Core weight input
     - Volume category auto-calculation
     - Conversion cost auto-calculation

   - **Step 5: Heat Treatment**
     - Heat treatment required (Yes/No)
     - Treatment type (T6, T5, T4, Custom)
     - Volume-based rate calculation
     - Batch size factor

   - **Step 6: Surface Finishing**
     - Shot blasting (Yes/No)
     - Blasting media selection
     - Surface area calculation

   - **Step 7: Machining Operations**
     - Machining required (Yes/No)
     - Multiple operation support
     - Machine type selection (filtered by dimensions)
     - Setup time input
     - Cycle time input
     - Fixture cost input
     - Add/remove operations dynamically

   - **Step 8: Surface Treatment**
     - Treatment type selection (multi-select)
     - Powder coating configuration
     - Anodizing configuration
     - Painting configuration
     - Plating configuration

   - **Step 9: Testing & Inspection**
     - Leak testing configuration
     - Radiography configuration
     - Dye penetrant test configuration
     - Chemical test configuration
     - Mechanical test configuration
     - Other NDT selection

   - **Step 10: Criticality & Packaging**
     - Part criticality level (High, Medium, Low)
     - Scrap allowance auto-calculation
     - Packaging type (Domestic/Export)
     - Packing configuration
     - Transportation mode selection

3. **Dynamic Form Logic**
   - Conditional field rendering based on selections
   - Auto-calculations triggered on input changes
   - Volume category determination
   - Weight range classification
   - Real-time cost preview
   - Progress tracking through wizard

4. **Validation System**
   - Step-by-step validation
   - Required field checks
   - Format validation
   - Business logic validation
   - Error message display
   - Warning messages for risky inputs

5. **Draft Save Functionality**
   - Auto-save every 30 seconds
   - Manual save button
   - Draft list view
   - Resume from draft
   - Delete drafts

#### Technical Tasks
- [ ] Design Firestore schema for estimations
- [ ] Create TypeScript interfaces for estimation data
- [ ] Build file upload component with drag-and-drop
- [ ] Implement Firebase Storage integration
- [ ] Create multi-step wizard component
- [ ] Build Step 1: Project Information form
- [ ] Build Step 2: File upload interface
- [ ] Build Step 3: Material selection form
- [ ] Build Step 4: Casting process form with conditional logic
- [ ] Build Step 5: Heat treatment form
- [ ] Build Step 6: Surface finishing form
- [ ] Build Step 7: Machining operations form (dynamic array)
- [ ] Build Step 8: Surface treatment form (multi-select)
- [ ] Build Step 9: Testing configuration form
- [ ] Build Step 10: Criticality and packaging form
- [ ] Implement step navigation (next, previous, jump)
- [ ] Add progress indicator
- [ ] Create validation schemas with Zod
- [ ] Implement real-time validation
- [ ] Add auto-calculation logic for all derived fields
- [ ] Implement draft save functionality
- [ ] Create drafts list page
- [ ] Add resume from draft functionality
- [ ] Implement real-time cost preview
- [ ] Add warning system for high-cost inputs
- [ ] Create responsive mobile-friendly forms

#### Dependencies
- Phase 1 (Authentication & Layout)
- Phase 2 (Master Data Management)

#### Acceptance Criteria
- ✅ User can upload all mandatory files (2D drawing, spec, email)
- ✅ File validation rejects invalid formats/sizes
- ✅ User can navigate through all 10 steps sequentially
- ✅ User can jump to any previously completed step
- ✅ Conditional fields show/hide based on selections
- ✅ Volume category calculates automatically from annual quantity × weight
- ✅ Weight range classifies correctly (<0.5kg, 0.5-1kg, 1-5kg, >5kg)
- ✅ Conversion cost pulls correct rate from matrix
- ✅ Machining operations can be added/removed dynamically
- ✅ Surface treatment supports multiple selections
- ✅ All form fields validate before proceeding to next step
- ✅ Draft saves automatically every 30 seconds
- ✅ User can resume from saved draft
- ✅ Real-time cost preview updates on input changes
- ✅ Forms are responsive and mobile-friendly
- ✅ All calculations match requirements.md formulas

---

### Phase 4: Cost Calculation Engine (Week 8-9)
**Duration**: 2 weeks
**Status**: Not Started
**Priority**: Critical

#### Objectives
- Implement comprehensive cost calculation engine
- Build calculation modules for each cost component
- Apply volume-based pricing logic
- Implement criticality-based adjustments
- Create calculation audit trail

#### Deliverables
1. **Calculation Modules**

   **A. Raw Material Cost Module**
   ```typescript
   calculateRawMaterialCost({
     finishedWeight: number,
     meltingLossPercentage: number,
     nalcoRate: number,
     materialMultiplier: number
   }): number
   ```
   - Formula: `(finishedWeight × (1 + meltingLoss%)) × nalcoRate × materialMultiplier`
   - Melting loss logic:
     - ≤0.5 kg → 8%
     - 0.5-1 kg → 6-7%
     - ≥10 kg → 5%

   **B. Conversion Cost Module**
   ```typescript
   calculateConversionCost({
     weight: number,
     annualTonnage: number,
     geometryComplexity: string,
     coreRequired: boolean
   }): number
   ```
   - Volume category determination
   - Weight range classification
   - Matrix lookup
   - Geometry premium application

   **C. Core Costing Module**
   ```typescript
   calculateCoreCost({
     coreWeight: number,
     coreType: string,
     annualCoreTonnage: number,
     complexityFactor: number
   }): number
   ```
   - Volume-based rate selection
   - Complexity multiplier application

   **D. Heat Treatment Cost Module**
   ```typescript
   calculateHeatTreatmentCost({
     componentWeight: number,
     treatmentType: string,
     annualTonnage: number,
     batchSize: number
   }): number
   ```
   - Treatment type multiplier
   - Volume-based rate
   - Furnace capacity factor

   **E. Shot Blasting Cost Module**
   ```typescript
   calculateShotBlastingCost({
     componentWeight: number,
     blastingMedia: string,
     annualTonnage: number,
     surfaceArea: number
   }): number
   ```
   - Media cost factor
   - Volume-based rate
   - Surface area factor

   **F. Machining Cost Module**
   ```typescript
   calculateMachiningCost({
     operations: Operation[]
   }): number

   interface Operation {
     machineType: string,
     setupTime: number,
     cycleTime: number,
     batchQty: number,
     hourlyRate: number,
     fixtureCost: number
   }
   ```
   - Per-operation calculation
   - Setup time amortization
   - Fixture cost amortization

   **G. Surface Treatment Cost Module**
   ```typescript
   calculateSurfaceTreatmentCost({
     treatments: Treatment[]
   }): number

   interface Treatment {
     type: 'powder_coating' | 'anodizing' | 'painting' | 'plating',
     surfaceArea: number,
     configuration: object
   }
   ```
   - Multi-treatment support
   - Treatment-specific calculations

   **H. Testing & Inspection Cost Module**
   ```typescript
   calculateTestingCost({
     tests: Test[]
   }): number

   interface Test {
     type: string,
     configuration: object
   }
   ```
   - Leak testing
   - Radiography
   - DPT, Chemical, Mechanical tests

   **I. Scrap Allowance Module**
   ```typescript
   calculateScrapAllowance({
     subtotalCost: number,
     criticalityLevel: string,
     geometryComplexity: string
   }): number
   ```
   - Criticality-based percentage
   - Formula: `subtotal × (scrap% / (100 - scrap%))`

   **J. Overhead Cost Module**
   ```typescript
   calculateOverhead({
     costAfterScrap: number,
     annualTonnage: number,
     isRepeatOrder: boolean
   }): number
   ```
   - Volume-based percentage
   - Repeat order discount

   **K. Inventory Carrying Cost Module**
   ```typescript
   calculateInventoryCost({
     wipCost: number,
     rmCost: number,
     fgCost: number
   }): number
   ```
   - WIP, RM, FG inventory calculations

   **L. Packaging & Logistics Module**
   ```typescript
   calculatePackagingCost({
     packagingType: 'domestic' | 'export',
     weight: number,
     unitsPerPackage: number
   }): number

   calculateTransportationCost({
     totalWeight: number,
     transportMode: string,
     destination: string
   }): number
   ```

2. **Master Calculation Orchestrator**
   ```typescript
   calculateTotalCost(estimation: Estimation): CostBreakdown
   ```
   - Orchestrates all calculation modules
   - Applies calculations in correct sequence
   - Returns detailed breakdown

3. **Calculation Audit Trail**
   - Log all input values
   - Log all intermediate calculations
   - Log all applied formulas
   - Timestamp each calculation
   - Store audit trail in Firestore

4. **Volume Sensitivity Calculator**
   ```typescript
   calculateVolumeSensitivity(
     estimation: Estimation,
     volumeScenarios: number[]
   ): VolumeSensitivityResult[]
   ```
   - Calculate costs at different volumes
   - Show cost reduction/increase percentages
   - Generate comparison table

5. **What-If Scenario Engine**
   ```typescript
   calculateWhatIfScenario(
     baseEstimation: Estimation,
     changes: Partial<Estimation>
   ): ScenarioComparison
   ```
   - Material grade change impact
   - Volume change impact
   - Tolerance relaxation impact
   - Treatment addition/removal impact

#### Technical Tasks
- [ ] Create calculation utility module structure
- [ ] Implement raw material cost calculation
- [ ] Implement conversion cost calculation with matrix lookup
- [ ] Implement core costing calculation
- [ ] Implement heat treatment cost calculation
- [ ] Implement shot blasting cost calculation
- [ ] Implement machining cost calculation (multiple operations)
- [ ] Implement surface treatment cost calculation (multiple treatments)
- [ ] Implement testing cost calculation (multiple tests)
- [ ] Implement scrap allowance calculation
- [ ] Implement overhead cost calculation
- [ ] Implement inventory carrying cost calculation
- [ ] Implement packaging cost calculation
- [ ] Implement transportation cost calculation
- [ ] Create master calculation orchestrator
- [ ] Implement calculation audit trail logging
- [ ] Create volume sensitivity calculator
- [ ] Create what-if scenario engine
- [ ] Write unit tests for all calculation functions
- [ ] Validate calculations against requirements.md examples
- [ ] Add calculation debugging tools for admins
- [ ] Create calculation formula documentation

#### Dependencies
- Phase 2 (Master Data Management)
- Phase 3 (Estimation Input Module)

#### Acceptance Criteria
- ✅ All calculation modules return correct values per requirements.md
- ✅ Master orchestrator calls modules in correct sequence
- ✅ Volume category determines correct conversion rate
- ✅ Weight range selects correct matrix row
- ✅ Scrap allowance applies criticality-based percentage correctly
- ✅ Overhead percentage varies by annual tonnage
- ✅ Multiple machining operations sum correctly
- ✅ Multiple surface treatments sum correctly
- ✅ Multiple tests sum correctly
- ✅ Volume sensitivity shows cost at 3+ volume scenarios
- ✅ What-if scenarios compare correctly to base estimation
- ✅ Calculation audit trail logs all inputs and results
- ✅ All calculations match worked examples in requirements.md
- ✅ Unit tests cover all calculation functions with 90%+ coverage
- ✅ Edge cases (zero values, missing data) handle gracefully

---

### Phase 5: Quote Generation & Management (Week 10-11)
**Duration**: 2 weeks
**Status**: Not Started
**Priority**: High

#### Objectives
- Build quote generation system
- Create detailed cost breakdown display
- Implement PDF export functionality
- Build quote management interface
- Create quote approval workflow

#### Deliverables
1. **Quote Generation System**
   - Auto-generate quote from completed estimation
   - Unique quote reference number generation
   - Quote validity period (30 days default)
   - Quote status tracking (Draft, Pending, Approved, Sent, Accepted, Rejected)

2. **Cost Breakdown Display**
   - **Summary Section**
     - Part details (name, drawing number, material, weight)
     - Volume details (annual quantity, batch size)
     - Total cost per unit
     - Total project value

   - **Detailed Breakdown Table**
     - Raw Material Cost
     - Conversion Cost
     - Core Cost (if applicable)
     - Heat Treatment Cost (if applicable)
     - Shot Blasting Cost (if applicable)
     - Machining Cost (breakdown by operation)
     - Surface Treatment Cost (breakdown by treatment)
     - Testing Cost (breakdown by test type)
     - Subtotal
     - Scrap Allowance
     - After Scrap Subtotal
     - Overhead Cost
     - After Overhead Subtotal
     - Inventory Carrying Cost
     - Packaging Cost
     - Transportation Cost
     - **Total Cost Per Unit**

   - **Category Summary**
     - Material Cost: XX% (₹XXX)
     - Manufacturing Cost: XX% (₹XXX)
     - Quality/Service: XX% (₹XXX)
     - Logistics: XX% (₹XXX)

   - **Volume Impact Section**
     - Cost at current volume
     - Cost if volume doubles
     - Cost if volume halves
     - Percentage changes

3. **Quote Document Components**
   - Header (company logo, quote ref, date, validity)
   - Customer details
   - Part specifications
   - Cost breakdown table
   - Assumptions & conditions
   - Terms & conditions
   - Volume pricing schedule
   - Signature section
   - Footer (page numbers, company info)

4. **PDF Export Functionality**
   - Generate professional PDF quote
   - Include company branding
   - Print-friendly formatting
   - Download functionality
   - Email functionality (future)

5. **Quote Management Interface**
   - Quotes list page (table view)
   - Filter by status, customer, date range
   - Search by quote ref, part name, customer
   - Sort by date, value, status
   - Quote detail view page
   - Edit draft quotes
   - Clone existing quotes
   - Delete draft quotes
   - Quote history tracking

6. **Quote Approval Workflow**
   - Approval routing based on quote value:
     - < ₹10,000/part → Self-approval
     - ₹10,000-₹50,000 → Senior + Sales Manager
     - > ₹50,000 → Senior + Sales + Business Head
   - Approval request notifications
   - Approval/rejection actions
   - Comments on approval/rejection
   - Approval history tracking

7. **Customer Communication Template**
   - Email template for quote submission
   - Auto-populate quote details
   - Attach PDF quote
   - Track email sent status

#### Technical Tasks
- [ ] Design Firestore schema for quotes
- [ ] Create TypeScript interfaces for quote data
- [ ] Implement quote generation from estimation
- [ ] Build cost breakdown display component
- [ ] Create category summary visualization
- [ ] Build volume impact comparison table
- [ ] Implement PDF generation with jsPDF/react-pdf
- [ ] Style PDF for professional appearance
- [ ] Add company branding to PDF
- [ ] Create quotes list page with filters
- [ ] Implement search and sort functionality
- [ ] Build quote detail view page
- [ ] Create edit draft quote functionality
- [ ] Implement clone quote functionality
- [ ] Add delete quote functionality
- [ ] Design approval workflow logic
- [ ] Build approval request UI
- [ ] Create approval/rejection action buttons
- [ ] Implement approval notifications (in-app)
- [ ] Track approval history
- [ ] Create customer communication template
- [ ] Add PDF download functionality
- [ ] Implement quote status transitions
- [ ] Add quote history tracking
- [ ] Create quote comparison feature (compare multiple quotes)

#### Dependencies
- Phase 3 (Estimation Input Module)
- Phase 4 (Cost Calculation Engine)

#### Acceptance Criteria
- ✅ Quote generates automatically from completed estimation
- ✅ Quote has unique reference number
- ✅ Cost breakdown displays all line items correctly
- ✅ Category summary shows correct percentages
- ✅ Volume impact section shows costs at 3 volume levels
- ✅ PDF exports with professional formatting
- ✅ PDF includes all required sections
- ✅ Quotes list page shows all quotes with filters
- ✅ Search finds quotes by ref, part name, customer
- ✅ Sort works on all columns
- ✅ Draft quotes can be edited
- ✅ Quotes can be cloned
- ✅ Approval workflow routes based on quote value
- ✅ Approvers receive notifications
- ✅ Approval/rejection updates quote status
- ✅ Quote history tracks all changes
- ✅ PDF downloads successfully
- ✅ Customer email template auto-populates correctly

---

### Phase 6: Dashboard & Analytics (Week 12-13)
**Duration**: 2 weeks
**Status**: Not Started
**Priority**: Medium

#### Objectives
- Build comprehensive dashboard with KPIs
- Create analytics and reporting features
- Implement data visualizations
- Build estimation history tracking
- Create user activity monitoring

#### Deliverables
1. **Dashboard Overview Page**
   - **KPI Cards**
     - Total Estimations (current month)
     - Total Quotes Generated
     - Quotes Pending Approval
     - Quotes Sent to Customers
     - Quotes Accepted (conversion rate)
     - Total Quote Value (current month)
     - Average Cost Per Unit
     - Average Lead Time

   - **Quick Actions**
     - Create New Estimation
     - View Pending Approvals
     - View Recent Quotes
     - Access Master Data

   - **Recent Activity Feed**
     - Latest estimations created
     - Latest quotes generated
     - Latest approvals
     - Latest acceptances/rejections

2. **Analytics Dashboard**
   - **Cost Analysis Charts**
     - Cost breakdown by category (pie chart)
     - Cost trends over time (line chart)
     - Cost distribution by material grade (bar chart)
     - Cost by criticality level (stacked bar chart)

   - **Volume Analysis**
     - Estimations by volume category (pie chart)
     - Volume sensitivity comparison (line chart)
     - Annual tonnage distribution (histogram)

   - **Process Analysis**
     - Estimations by casting method (pie chart)
     - Heat treatment adoption rate (donut chart)
     - Surface treatment usage (bar chart)
     - Testing frequency by type (grouped bar chart)

   - **Performance Metrics**
     - Quote turnaround time (line chart)
     - Approval time by quote value (scatter plot)
     - Conversion rate trend (line chart)
     - Quote value distribution (histogram)

3. **Estimation History**
   - List view of all estimations
   - Filter by date range, material, volume, criticality
   - Search by part name, drawing number, customer
   - Sort by date, cost, volume
   - Export to CSV/Excel
   - Estimation detail view with full history

4. **Comparison Tools**
   - Compare multiple estimations side-by-side
   - Highlight differences
   - Show cost variance
   - Export comparison report

5. **Reports**
   - Monthly estimation summary report
   - Quote acceptance rate report
   - Material usage report
   - Machine utilization report (based on estimations)
   - Customer-wise quote summary
   - PDF export for all reports

6. **User Activity Monitoring**
   - User login history
   - Estimation creation activity
   - Quote approval activity
   - Master data changes log
   - Export activity logs

#### Technical Tasks
- [ ] Design dashboard layout
- [ ] Create KPI card components
- [ ] Implement KPI data aggregation queries
- [ ] Build quick actions section
- [ ] Create recent activity feed component
- [ ] Set up Recharts for visualizations
- [ ] Build cost analysis charts
- [ ] Build volume analysis charts
- [ ] Build process analysis charts
- [ ] Build performance metrics charts
- [ ] Create estimation history page with filters
- [ ] Implement search functionality
- [ ] Add sort functionality
- [ ] Implement CSV/Excel export
- [ ] Build comparison tool UI
- [ ] Implement side-by-side comparison logic
- [ ] Create monthly summary report generator
- [ ] Create quote acceptance rate report
- [ ] Create material usage report
- [ ] Create machine utilization report
- [ ] Add PDF export for reports
- [ ] Build user activity log viewer
- [ ] Implement activity tracking middleware
- [ ] Add date range picker for all analytics
- [ ] Create responsive chart components
- [ ] Optimize dashboard performance (lazy loading, caching)

#### Dependencies
- Phase 4 (Cost Calculation Engine)
- Phase 5 (Quote Generation & Management)

#### Acceptance Criteria
- ✅ Dashboard displays all KPI cards with correct values
- ✅ KPIs update in real-time when data changes
- ✅ Quick actions navigate to correct pages
- ✅ Recent activity feed shows latest 10 activities
- ✅ All charts render correctly with accurate data
- ✅ Charts are responsive and mobile-friendly
- ✅ Estimation history filters work correctly
- ✅ Search finds estimations accurately
- ✅ CSV export generates valid file with all data
- ✅ Comparison tool shows side-by-side comparison
- ✅ Reports generate with correct data
- ✅ PDF reports download successfully
- ✅ User activity logs track all actions
- ✅ Date range picker filters data correctly
- ✅ Dashboard loads within 2 seconds
- ✅ Charts are interactive (tooltips, legends)

---

### Phase 7: Advanced Features & Polish (Week 14-15)
**Duration**: 2 weeks
**Status**: Not Started
**Priority**: Low

#### Objectives
- Implement advanced features
- Add settings and preferences
- Build admin panel
- Optimize performance
- Conduct thorough testing
- Deploy to production

#### Deliverables
1. **Advanced Features**
   - **Historical Quote Comparison**
     - Find similar past estimations
     - Compare current quote to historical data
     - Identify cost deviations
     - Suggest optimizations

   - **DFM (Design for Manufacturability) Suggestions**
     - Detect high-cost features
     - Suggest design changes
     - Show cost savings potential
     - Flag undercuts, tight tolerances, complex cores

   - **Make-or-Buy Analysis**
     - Compare in-house vs. outsource costs
     - Show cost breakdown for each option
     - Toggle between scenarios

   - **Variance Analysis**
     - Compare quoted vs. actual costs (post-production)
     - Calculate variance percentages
     - Identify root causes
     - Adjust future estimations based on actuals

   - **Notification System**
     - In-app notifications
     - Email notifications (optional)
     - Approval request notifications
     - Quote acceptance/rejection notifications
     - Master data update notifications

2. **Settings & Preferences**
   - **User Profile**
     - Update name, email
     - Change password
     - Profile picture upload
     - Notification preferences

   - **Application Settings**
     - Default margin percentage
     - Default quote validity period
     - Default scrap allowance
     - Default overhead percentage
     - Company information
     - Logo upload

   - **Master Data Settings**
     - NALCO rate auto-update frequency
     - Volume category thresholds
     - Criticality level definitions
     - Approval workflow thresholds

3. **Admin Panel**
   - **User Management**
     - List all users
     - Create new users
     - Edit user roles
     - Deactivate users
     - View user activity

   - **System Monitoring**
     - Database usage statistics
     - Storage usage statistics
     - API call statistics
     - Error logs

   - **Audit Trail Viewer**
     - View all system changes
     - Filter by user, date, action type
     - Export audit logs

   - **Data Management**
     - Backup database
     - Restore from backup
     - Export all data
     - Import data

4. **Performance Optimization**
   - Implement lazy loading for charts
   - Add pagination for large lists
   - Optimize Firestore queries
   - Implement caching for master data
   - Compress uploaded files
   - Optimize images
   - Code splitting
   - Bundle size optimization

5. **Testing**
   - Unit tests for calculation functions
   - Integration tests for API routes
   - Component tests with React Testing Library
   - End-to-end tests with Playwright/Cypress
   - Performance testing
   - Security testing
   - User acceptance testing

6. **Documentation**
   - User guide (PDF)
   - Admin guide (PDF)
   - API documentation
   - Code documentation (JSDoc comments)
   - Deployment guide
   - Troubleshooting guide

7. **Deployment**
   - Set up production Firebase project
   - Configure environment variables
   - Deploy to Vercel/Firebase Hosting
   - Set up custom domain
   - Configure SSL certificate
   - Set up monitoring (Sentry, LogRocket)
   - Create backup strategy

#### Technical Tasks
- [ ] Build historical quote comparison feature
- [ ] Implement DFM suggestion algorithm
- [ ] Build make-or-buy analysis tool
- [ ] Create variance analysis module
- [ ] Implement notification system
- [ ] Build user profile page
- [ ] Create application settings page
- [ ] Build admin panel UI
- [ ] Implement user management features
- [ ] Create system monitoring dashboard
- [ ] Build audit trail viewer
- [ ] Implement data backup/restore functionality
- [ ] Optimize Firestore queries with indexes
- [ ] Implement caching strategy
- [ ] Add lazy loading for heavy components
- [ ] Optimize bundle size (analyze with webpack-bundle-analyzer)
- [ ] Write unit tests for all calculation functions
- [ ] Write integration tests for critical flows
- [ ] Write component tests for major components
- [ ] Write E2E tests for user journeys
- [ ] Conduct performance testing
- [ ] Conduct security audit
- [ ] Write user documentation
- [ ] Write admin documentation
- [ ] Set up production Firebase project
- [ ] Configure production environment variables
- [ ] Deploy to production
- [ ] Set up custom domain
- [ ] Configure monitoring tools
- [ ] Create backup automation script

#### Dependencies
- All previous phases

#### Acceptance Criteria
- ✅ Historical comparison finds similar estimations
- ✅ DFM suggestions identify high-cost features
- ✅ Make-or-buy analysis shows accurate cost comparison
- ✅ Variance analysis calculates percentages correctly
- ✅ Notifications appear for all configured events
- ✅ User can update profile information
- ✅ Admin can manage all users
- ✅ Admin can view system monitoring stats
- ✅ Audit trail logs all system changes
- ✅ Data backup/restore works correctly
- ✅ Dashboard loads in < 2 seconds
- ✅ Large lists paginate smoothly
- ✅ Unit test coverage > 80%
- ✅ Integration test coverage for critical flows
- ✅ E2E tests pass for all user journeys
- ✅ No console errors or warnings
- ✅ Application deployed successfully
- ✅ Custom domain configured
- ✅ SSL certificate active
- ✅ Monitoring tools capturing data
- ✅ Documentation complete and accessible

---

## Project Timeline

### Gantt Chart Overview

```
Week 1-2:   Phase 1 [████████████] Project Setup & Core Infrastructure
Week 3-4:   Phase 2 [████████████] Master Data Management
Week 5-7:   Phase 3 [████████████████████] Estimation Input Module
Week 8-9:   Phase 4 [████████████] Cost Calculation Engine
Week 10-11: Phase 5 [████████████] Quote Generation & Management
Week 12-13: Phase 6 [████████████] Dashboard & Analytics
Week 14-15: Phase 7 [████████████] Advanced Features & Polish
```

### Milestones

| Milestone | Target Date | Description |
|-----------|-------------|-------------|
| M1: Project Setup Complete | End of Week 2 | Authentication, layout, routing functional |
| M2: Master Data Ready | End of Week 4 | All master data tables populated and manageable |
| M3: Estimation Input Complete | End of Week 7 | Full 10-step wizard functional |
| M4: Calculation Engine Live | End of Week 9 | All calculations accurate and tested |
| M5: Quote System Ready | End of Week 11 | Quote generation and PDF export working |
| M6: Dashboard Operational | End of Week 13 | Analytics and reporting functional |
| M7: Production Deployment | End of Week 15 | Application live in production |

---

## Risk Management

### High-Priority Risks

| Risk | Probability | Impact | Mitigation Strategy |
|------|-------------|--------|---------------------|
| Calculation accuracy issues | Medium | High | Extensive unit testing, validation against requirements.md examples |
| Firebase cost overruns | Low | Medium | Implement caching, optimize queries, monitor usage |
| Complex conditional logic bugs | High | High | Thorough testing, code reviews, TypeScript strict mode |
| Performance issues with large datasets | Medium | Medium | Pagination, lazy loading, query optimization |
| File upload size limitations | Low | Medium | File compression, size limits, cloud storage optimization |
| Third-party API failures (NALCO rates) | Low | Medium | Manual override option, cached fallback values |

### Medium-Priority Risks

| Risk | Probability | Impact | Mitigation Strategy |
|------|-------------|--------|---------------------|
| Scope creep | Medium | Medium | Strict phase definitions, change request process |
| Integration testing gaps | Medium | Medium | Comprehensive test coverage, automated testing |
| User adoption challenges | Medium | Low | User training, documentation, intuitive UI |
| Browser compatibility issues | Low | Low | Cross-browser testing, polyfills |

---

## Resource Requirements

### Development Team
- 1 Full-stack Developer (Next.js, TypeScript, Firebase)
- 1 UI/UX Designer (part-time, Weeks 1-3)
- 1 QA Engineer (part-time, Weeks 8-15)
- 1 Technical Writer (part-time, Week 14-15)

### Infrastructure
- Firebase Blaze Plan (pay-as-you-go)
- Vercel Pro Plan (or Firebase Hosting)
- Custom domain and SSL
- Error monitoring (Sentry)
- Analytics (Google Analytics)

### Development Tools
- GitHub (version control)
- VS Code
- Figma (design)
- Postman (API testing)
- Playwright/Cypress (E2E testing)

---

## Success Criteria

### Technical Success Criteria
1. ✅ Zero critical bugs in production
2. ✅ 95%+ uptime
3. ✅ < 2 second page load time
4. ✅ 80%+ test coverage
5. ✅ TypeScript strict mode with zero errors
6. ✅ Lighthouse score > 90 (Performance, Accessibility, Best Practices, SEO)
7. ✅ Mobile responsive on all pages
8. ✅ Cross-browser compatible (Chrome, Firefox, Safari, Edge)

### Business Success Criteria
1. ✅ All calculations match requirements.md examples
2. ✅ Quote generation takes < 5 minutes end-to-end
3. ✅ User can complete estimation without external help
4. ✅ Approval workflow reduces manual email tracking
5. ✅ Historical data enables continuous improvement
6. ✅ System supports 100+ users concurrently

### User Experience Success Criteria
1. ✅ Intuitive navigation (no training required for basic use)
2. ✅ Clear error messages and validation feedback
3. ✅ Responsive on desktop and mobile
4. ✅ Fast interactions (< 500ms for most actions)
5. ✅ Accessible (WCAG 2.1 AA compliance)

---

## Post-Launch Roadmap

### Phase 8: Enhancements (Month 4-6)
- Integration with ERP systems
- Advanced reporting and BI dashboards
- Mobile app (React Native)
- API for third-party integrations
- Machine learning for cost prediction
- OCR for automatic drawing data extraction

### Phase 9: Scale & Optimize (Month 7-12)
- Multi-language support
- Multi-currency support
- Advanced user roles and permissions
- Workflow automation
- Custom calculation formulas
- Integration with CAD software

---

## Conclusion

This project plan provides a comprehensive roadmap for building the Estimation Costing Application. Each phase builds upon the previous, ensuring a solid foundation before adding complexity. The 15-week timeline is aggressive but achievable with focused development and clear priorities.

Key success factors:
1. **Accurate calculations**: The core value proposition
2. **Intuitive UX**: Users must complete estimations quickly
3. **Comprehensive master data**: All rates and logic clearly defined
4. **Audit trail**: Full traceability for compliance and improvement
5. **Performance**: Fast, responsive, reliable

By following this plan and delivering on the acceptance criteria for each phase, we will build a robust, production-ready application that transforms the aluminum casting estimation process.
