# Design Documentation
## Thane Municipal Corporation - Property Tax Information System

**Version:** 1.0  
**Last Updated:** October 13, 2025  
**Design System:** Tailwind CSS v4.0 + shadcn/ui Components

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Screen Summaries](#screen-summaries)
3. [Color Palette & Typography](#color-palette--typography)
4. [Components & Reusable Elements](#components--reusable-elements)
5. [Layout & Grid System](#layout--grid-system)
6. [User Flow & Navigation](#user-flow--navigation)
7. [Interaction & Motion Design](#interaction--motion-design)
8. [Developer Handoff Notes](#developer-handoff-notes)

---

## Project Overview

### Purpose and Goals
The **Thane Municipal Corporation Property Tax Information System** is a comprehensive web-based platform designed to manage property tax assessments, floor details, renter information, and taxation calculations for municipal properties. The system implements multiple taxation methodologies including Rateable Value (RV), Capital Value (CV), Dual Method, and Reassessment calculations.

**Primary Goals:**
- Streamline property tax assessment and management workflows
- Provide accurate dual-method tax calculations (Rateable vs Capital)
- Support reassessment scenarios with old vs new area comparisons
- Enable efficient data entry with keyboard navigation
- Maintain comprehensive property records including media documentation
- Link apartment properties across multiple taxation methods
- Generate real-time tax calculations based on Maharashtra Municipal Corporation Act 129

### Target Audience and User Personas

**Primary Users:**
1. **Tax Assessment Officers**
   - Need: Quick data entry, accurate calculations, bulk property management
   - Technical Level: Moderate
   - Usage Pattern: Daily, 6-8 hours/day

2. **Property Tax Clerks**
   - Need: Property record updates, document management, basic data entry
   - Technical Level: Basic to Moderate
   - Usage Pattern: Daily, 4-6 hours/day

3. **Municipal Supervisors**
   - Need: Data verification, report review, system oversight
   - Technical Level: Moderate to Advanced
   - Usage Pattern: Periodic reviews, 2-4 hours/day

4. **Property Owners (View Only)**
   - Need: View property details, tax calculations, payment information
   - Technical Level: Basic
   - Usage Pattern: Occasional, 15-30 minutes/session

### Design Principles

**1. Efficiency-First Design**
- Keyboard-first navigation (Tab, Enter, Shift+Tab)
- Real-time calculations and updates
- Minimal clicks to complete tasks
- Auto-save and data persistence

**2. Data Accuracy & Validation**
- Real-time field validation
- Clear error messaging
- Required field indicators (red asterisks)
- Calculation transparency with visible formulas

**3. Visual Hierarchy & Clarity**
- Color-coded sections for different tax methods
- Consistent gradient headers for visual grouping
- Boxed layouts with clear boundaries
- Status indicators and badges

**4. Accessibility Standards**
- WCAG 2.1 AA compliance
- Keyboard navigation throughout
- High contrast ratios for text
- Clear focus indicators
- Screen reader compatible labels

**5. Responsive & Adaptive**
- Desktop-first (primary use case)
- Tablet support for supervisory reviews
- Fixed header and bottom bar for navigation
- Scrollable content areas with sticky summaries

**6. Professional Municipal Aesthetic**
- Corporate gray/slate backgrounds
- Professional gradient accents
- Structured table layouts
- Official government color scheme

---

## Screen Summaries

### 1. Master Dashboard Header
**Purpose:** Primary navigation and user context  
**File:** `/components/MasterDashboardHeader.tsx`

**Key Features:**
- TMC logo with animated glow effect
- "Thane Municipal Corporation" title with gradient shine
- Subtitle: "Property Tax Information System"
- User profile with avatar (Rajesh Kumar, TMC2024001)
- Settings and Logout actions
- Fixed position at top (z-40)

**UI Components:**
- Gradient background: slate-800 to slate-700
- Floating particle animations
- Animated border flow effects
- User profile card with gradient ring
- Mobile menu toggle

**Navigation Flow:**
- No direct screen navigation (contextual header only)
- Settings opens configuration modal
- Logout returns to login screen

---

### 2. Property Details Section
**Purpose:** Core property information management with tabbed sub-sections  
**File:** `/components/PropertyDetails.tsx`

**Tabs Structure:**
1. **Property Details** (Blue gradient theme)
   - Division, Ward No, Property No (required fields)
   - Partition No, UPIC ID, Tax Zone No
   - Survey No, Plot No, Property Description
   - Plot Area, Total Carpet Area, Buildup Area

2. **Old Details** (Purple gradient theme - NEW DESIGN)
   - Comprehensive "Old Information" form
   - Owner details (Name, Address, Flat/Shop, Society)
   - Contact info (Wing, Mobile, Egov No, Assessment Date)
   - Old Floor Information table with add functionality
   - Old Taxation Details panel (RV, ALV, Prop Tax, etc.)
   - Color-coded boxed sections:
     - Blue gradient: Owner information
     - Indigo gradient: Property details
     - Slate/gray: Floor information with table
     - Amber/orange: Taxation details sidebar

3. **KYC Details** (Blue gradient theme)
   - Property Holder Name, Occupier Name
   - Wing No, Flat No, Mobile Number
   - Shop No, Shop Name, Email
   - Address, Landmark, Pin Code

4. **Society Details** (Teal gradient theme)
   - Building/Society Name, Builder Name
   - Land Owner (required), Secretary Name
   - Secretary Mobile, Society Email
   - OC Date, OC Number
   - Apartment mode: Shows wing selection and property count

5. **Discount Data** (Separate component)
   - Discount rules and applications

6. **Building Permission** (Slate theme)
   - Completion Certificate (Yes/No, CC No, Date, Document)
   - Occupancy Certificate (Yes/No, OC No, Date, Document)
   - Possession Certificate (Yes/No, PC No, Date, Document)
   - Index 2 (Yes/No, Number, Date, Document)

**Key Features:**
- Keyboard navigation: Enter moves to next field, Tab switches sections
- Real-time filtering by Ward No and Property No
- Auto-focus on tab change
- Required field indicators (red asterisks)
- Color-coded gradients for visual separation
- Compact field heights (h-5) with 10px text
- Boxed layouts with borders and shadows

**Interactions:**
- Tab navigation between sections
- Enter key for field-to-field navigation
- Shift+Tab for reverse navigation
- Auto-save on blur
- Real-time filter updates across all linked tables

---

### 3. Main Taxation Tabs
**Purpose:** Primary tax calculation methods  
**File:** `/App.tsx` (Main tab control)

**Tab Structure:**

#### 3.1 Rateable Tab (Indigo gradient)
- Floor Details table with RV calculations
- Tax Details with 13 tax types
- Display totals: Total RV, Total Tax
- Reassessment summary: Reassess RV, Reassess Total Tax

#### 3.2 Capital Tab (Purple gradient)
- Floor Details table with CV calculations
- Tax Details with 13 tax types
- Display totals: Total CV, Total Tax
- Reassessment summary: Reassess CV, Reassess Total Tax

#### 3.3 Dual Method Tab (Orange/Red gradient)
- Two sections: Rateable Method + Capital Method
- Shared floor data between methods
- RV CV Comparison section with Maharashtra Act 129 logic
- Split calculations: Residential vs Commercial
- Display totals: RV, RV Tax, CV, CV Tax

#### 3.4 Reassessment Tab (Emerald/Teal gradient)
- "As per old Record" section (amber badge)
- "New Area (Increased Area Only)" section (blue badge)
- Total section combining old tax + new area tax
- Display: Old RV, Old Tax, New RV, New Tax, Total RV, Total Tax

#### 3.5 Renter Details Tab (Cyan gradient)
- Comprehensive renter management
- Linked to floor details
- Contract information and rental history

#### 3.6 Apartment Tab (Amber/Orange gradient)
- Multi-property apartment management
- Wing-based property listing
- Click row to open Property Owner Dialog
- Links selected property to other tabs

---

### 4. Floor Details Component
**Purpose:** Floor-by-floor property area and valuation management  
**File:** `/components/FloorDetails.tsx`

**Key Features:**
- Dynamic floor addition/removal
- Construction year, type, and occupancy tracking
- Area calculations (carpet area in sq ft and sq mtr)
- Use type: Residential, Commercial, Mixed
- Real-time RV/CV calculations based on method
- Right-click context menu for row operations
- Inline cell editing with validation
- Keyboard navigation (Tab, Enter)

**UI Components:**
- Compact table with color-coded headers
- Add Floor button with modal form
- Edit/Delete/Duplicate row actions
- Total summary row with gradient background
- Registration status indicators

**Calculations:**
- Auto-calculation of built-up area from carpet area
- Zone-based valuation rates
- Age-based depreciation factors
- Use-type multipliers

---

### 5. Tax Details Component
**Purpose:** 13-type tax breakdown and calculation  
**File:** `/components/TaxDetails.tsx`

**Tax Types (13 Columns):**
1. General Tax
2. Water Tax
3. Drainage Tax
4. Street Light Tax
5. Road Tax
6. Conservancy Tax
7. Fire Tax
8. Education Tax
9. Tree Tax
10. Development Tax
11. Employment Tax
12. Sewerage Tax
13. Total Tax (auto-calculated)

**Key Features:**
- Separate tabs: Rateable, Capital (matching main tabs)
- Percentage-based calculation from base RV/CV
- Manual override capability
- Real-time total updates
- Color-coded by method (blue for RV, purple for CV)

**Calculations:**
- Base Value × Tax Percentage = Tax Amount
- Sum of all taxes = Total Tax
- Linked to Floor Details total

---

### 6. Dual Method Tax Comparison
**Purpose:** Maharashtra Municipal Corporation Act 129 implementation  
**File:** `/components/DualMethodTaxComparison.tsx`

**Section 129 Logic:**
- Compare RV-based tax vs CV-based tax
- Select lower tax amount for property owner benefit
- Split residential vs commercial calculations
- Display comparison table with highlighted winner

**Key Features:**
- Side-by-side RV and CV tax breakdown
- 13 tax types for each method
- Residential and Commercial split totals
- Visual indicator for selected method (green highlight)
- Final tax calculation display

**Calculations:**
```
Final Tax = MIN(Total RV Tax, Total CV Tax)
```

**UI Components:**
- Dual-column comparison table
- Gradient headers (blue for RV, purple for CV)
- Winner badge with green gradient
- Section 129 reference badge

---

### 7. Property Media Panel
**Purpose:** Property documentation and media management  
**File:** `/components/PropertyMediaPanel.tsx`

**Features:**
- Fixed right sidebar (w-56, sticky positioning)
- Property images with hover preview
- Document attachments
- Media categorization
- Image gallery view

**Hover Preview:**
- Large preview overlay on image hover
- Positioned: right-60, top-[100px]
- Blue border (border-6)
- Image title caption
- Smooth fade-in animation (200ms)
- Pointer-events: none (non-blocking)

**UI Components:**
- Thumbnail grid
- Upload buttons
- Image titles
- Delete/Replace actions

---

### 8. Apartment Details Component
**Purpose:** Multi-unit property management  
**File:** `/components/ApartmentDetails.tsx`

**Key Features:**
- Wing-based property listing
- Property count per wing
- Owner information summary
- Flat/Shop number tracking
- Click row to view full owner details

**Interactions:**
- Row click → Opens Property Owner Dialog
- Selected property links to other tabs
- Hover effect with glow animation
- Scrolling shimmer effect on hover

**Table Columns:**
- Wing, Flat/Shop No, Owner Name
- Contact, Property Type, Area
- Status, Actions

---

### 9. Property Owner Dialog
**Purpose:** Detailed owner information modal  
**File:** `/components/PropertyOwnerDialog.tsx`

**Content Sections:**
- Owner personal details
- Contact information
- Property linkage details
- Document references
- Payment history

**UI Components:**
- shadcn Dialog component
- Form fields with labels
- Action buttons (Save, Cancel)
- Validation indicators

---

### 10. Bottom Action Bar
**Purpose:** Global actions and status display  
**File:** `/components/BottomActionBar.tsx`

**Features:**
- Fixed bottom position (z-50)
- Global action buttons:
  - Refresh Taxes: Recalculate all tax values
  - Save Last Row: Quick save of current edits
- Status indicators
- Calculation summaries

**UI Components:**
- Gradient background
- Icon buttons with tooltips
- Status badges
- Loading indicators

---

## Color Palette & Typography

### Primary Colors

**Indigo Theme (Rateable Method)**
```css
Primary:   #6366f1 (--color-primary)
Light:     #e0e7ff (indigo-100)
Medium:    #818cf8 (indigo-400)
Dark:      #4338ca (indigo-700)
Gradient:  from-indigo-600 to-purple-600
```

**Purple Theme (Capital Method)**
```css
Primary:   #8b5cf6 (purple-600)
Light:     #f3e8ff (purple-100)
Medium:    #a78bfa (purple-400)
Dark:      #6d28d9 (purple-700)
Gradient:  from-purple-600 to-pink-600
```

**Emerald Theme (Reassessment)**
```css
Primary:   #10b981 (emerald-500)
Light:     #d1fae5 (emerald-100)
Medium:    #34d399 (emerald-400)
Dark:      #047857 (emerald-700)
Gradient:  from-emerald-600 to-teal-600
```

**Orange Theme (Dual Method)**
```css
Primary:   #f97316 (orange-500)
Light:     #ffedd5 (orange-100)
Medium:    #fb923c (orange-400)
Dark:      #c2410c (orange-700)
Gradient:  from-orange-600 to-red-600
```

**Cyan Theme (Renter Details)**
```css
Primary:   #06b6d4 (cyan-500)
Light:     #cffafe (cyan-100)
Medium:    #22d3ee (cyan-400)
Dark:      #0e7490 (cyan-700)
Gradient:  from-cyan-600 to-blue-600
```

**Amber Theme (Apartment)**
```css
Primary:   #f59e0b (amber-500)
Light:     #fef3c7 (amber-100)
Medium:    #fbbf24 (amber-400)
Dark:      #b45309 (amber-700)
Gradient:  from-amber-600 to-orange-600
```

### Neutral Colors (Slate/Gray System)

**Backgrounds**
```css
App Background:    from-slate-50 via-gray-50 to-slate-100
Header:            from-slate-800 via-slate-700 to-slate-800
Card:              #ffffff (white)
Muted:             #f1f5f9 (slate-100)
```

**Borders**
```css
Default:           #e2e8f0 (slate-200)
Medium:            #cbd5e1 (slate-300)
Dark:              #94a3b8 (slate-400)
```

**Text Colors**
```css
Primary:           #1e293b (slate-800)
Secondary:         #64748b (slate-500)
Muted:             #94a3b8 (slate-400)
Light:             #cbd5e1 (slate-300)
```

### Semantic Colors

**Success**
```css
Background:        #d1fae5 (green-100)
Text:              #047857 (green-700)
Border:            #34d399 (green-400)
```

**Error/Destructive**
```css
Background:        #fee2e2 (red-100)
Text:              #dc2626 (red-600)
Border:            #ef4444 (red-500)
Required Asterisk: #dc2626 (red-600)
```

**Warning**
```css
Background:        #fef3c7 (amber-100)
Text:              #b45309 (amber-700)
Border:            #fbbf24 (amber-400)
```

**Info**
```css
Background:        #dbeafe (blue-100)
Text:              #1e40af (blue-800)
Border:            #3b82f6 (blue-500)
```

### Typography System

**Font Family**
```css
Primary: System font stack (default Tailwind)
Monospace: For IDs and codes (font-mono)
Headings: Georgia, "Times New Roman", serif (Header title only)
```

**Font Sizes (Tailwind V4)**
```css
Base:       16px (--font-size: 16px)
text-xs:    12px (0.75rem)
text-sm:    14px (0.875rem)
text-base:  16px (1rem)
text-lg:    18px (1.125rem)
text-xl:    20px (1.25rem)
text-2xl:   24px (1.5rem)

Compact UI: text-[10px] (10px for dense tables)
```

**Font Weights**
```css
Normal:     400 (--font-weight-normal)
Medium:     500 (--font-weight-medium)
Bold:       700 (for emphasis only)
```

**Line Heights**
```css
Default:    1.5 (all typography)
None:       1 (leading-none for compact UI)
Tight:      1.25 (leading-tight for badges)
```

**Usage Rules**

**Headers:**
- H1: text-2xl, medium weight (Thane Municipal Corporation)
- H2: text-xl, medium weight (Section titles)
- H3: text-lg, medium weight (Subsection titles)
- H4: text-base, medium weight (Card titles)

**Body Text:**
- Paragraph: text-base, normal weight
- Label: text-base, medium weight (or text-xs/text-[10px] for compact forms)
- Button: text-base, medium weight

**Compact UI (Tables, Forms):**
- Labels: text-xs or text-[10px], leading-none
- Inputs: h-5 (height), text-xs or text-[10px]
- Table cells: text-xs or text-[10px], px-1 py-0.5

**Special Typography:**
- Required fields: Red asterisk before label
- Placeholder: opacity-50
- Disabled: opacity-50, cursor-not-allowed
- Code/IDs: font-mono, text-sm

---

## Components & Reusable Elements

### ShadCN UI Components Used

**Form Elements:**
1. **Input** (`/components/ui/input.tsx`)
   - States: default, focus, disabled, error
   - Sizes: h-5 (compact), h-6 (standard), h-8 (large)
   - Borders: Consistent with theme colors
   - Focus: Ring effect with color-ring

2. **Select** (`/components/ui/select.tsx`)
   - Dropdown with searchable options
   - States: default, focus, disabled
   - Custom styling per section theme

3. **Checkbox** (`/components/ui/checkbox.tsx`)
   - Sizes: h-3 w-3 (compact), h-4 w-4 (standard)
   - States: unchecked, checked, disabled
   - Theme colors for checked state

4. **Button** (`/components/ui/button.tsx`)
   - Variants: default, ghost, outline, destructive
   - Sizes: sm (h-5), default (h-8), lg (h-10)
   - Gradients: Applied via className
   - Hover: Scale and color transitions

5. **Label** (`/components/ui/label.tsx`)
   - Associated with form controls
   - Required indicator: Red asterisk
   - Sizes: text-xs, text-[10px] for compact

6. **Textarea** (`/components/ui/textarea.tsx`)
   - Multi-line text input
   - Auto-resize capability
   - Same styling as Input

**Layout Components:**

7. **Tabs** (`/components/ui/tabs.tsx`)
   - Main navigation: TabsList with TabsTrigger
   - Content: TabsContent with smooth transitions
   - Active state: Gradient backgrounds
   - Inactive state: Muted colors

8. **Dialog** (`/components/ui/dialog.tsx`)
   - Modal overlays for Property Owner details
   - Backdrop: Semi-transparent dark overlay
   - Content: White card with shadow
   - Actions: Footer with buttons

9. **Card** (`/components/ui/card.tsx`)
   - Container component with header, content, footer
   - Shadow: shadow-lg
   - Border: border-slate-200
   - Rounded: rounded-lg

10. **Popover** (`/components/ui/popover.tsx`)
    - Trigger-based overlays
    - Used for Calendar date pickers
    - Position: Auto-adjusted

**Display Components:**

11. **Calendar** (`/components/ui/calendar.tsx`)
    - Date selection for Building Permission dates
    - Mode: single date selection
    - Format: DD/MM/YYYY

12. **Badge** (`/components/ui/badge.tsx`)
    - Status indicators
    - Variants: default, secondary, destructive, outline
    - Sizes: Compact with px-2 py-0.5

13. **Table** (`/components/ui/table.tsx`)
    - Structured data display
    - Header: Gradient backgrounds
    - Rows: Hover effects with row-shimmer animation
    - Borders: Consistent grid lines

14. **Separator** (`/components/ui/separator.tsx`)
    - Visual dividers between sections
    - Orientation: horizontal, vertical

### Custom Components

**15. ImageWithFallback** (`/components/figma/ImageWithFallback.tsx`)
- Protected system component
- Image loading with fallback
- Error handling for missing images

**16. EditFloorInformation** (`/components/EditFloorInformation.tsx`)
- Modal form for floor editing
- Validation and calculation logic
- Save/Cancel actions

**17. PropertyEntryDialog** (`/components/PropertyEntryDialog.tsx`)
- Quick property entry form
- Multi-step wizard interface

**18. RoomSubmissionForm** (`/components/RoomSubmissionForm.tsx`)
- Room-wise area details
- Dynamic form fields

### Component States

**Input States:**
```typescript
default:    border-slate-300, bg-white
focus:      ring-2, ring-blue-500, border-blue-500
error:      border-red-500, ring-red-500
disabled:   opacity-50, cursor-not-allowed, bg-slate-100
```

**Button States:**
```typescript
default:    bg-primary, text-white
hover:      brightness-110, scale-105
active:     scale-95
disabled:   opacity-50, cursor-not-allowed
loading:    opacity-70, cursor-wait, spinner icon
```

**Table Row States:**
```typescript
default:    bg-white
hover:      bg-blue-50, row-shimmer animation
selected:   bg-blue-100, border-l-4 border-blue-600
edited:     bg-yellow-50 (unsaved changes)
```

**Checkbox States:**
```typescript
unchecked:  border-slate-300, bg-white
checked:    bg-blue-600, text-white, checkmark
indeterminate: bg-blue-600, text-white, dash
disabled:   opacity-50, cursor-not-allowed
```

### Component Variants

**Button Variants:**
- `default`: Solid background with theme color
- `ghost`: Transparent with hover background
- `outline`: Border with transparent background
- `destructive`: Red background for delete actions
- `link`: Text-only with underline on hover

**Badge Variants:**
- `default`: Solid background, white text
- `secondary`: Muted background, dark text
- `outline`: Border only, transparent background
- `destructive`: Red background for errors

**Input Variants:**
- `default`: Standard input with border
- `ghost`: Borderless with bottom border only
- `filled`: Background color, no border (used in compact forms)

---

## Layout & Grid System

### Spacing System (Tailwind)

**Base Unit:** 0.25rem (4px)

**Common Spacings:**
```css
0.5:  2px   (Ultra compact)
1:    4px   (Minimal spacing)
2:    8px   (Tight spacing)
3:    12px  (Compact spacing)
4:    16px  (Standard spacing)
6:    24px  (Comfortable spacing)
8:    32px  (Loose spacing)
```

**Padding Conventions:**
```css
Containers:     p-0.5 to p-1 (compact sections)
Cards:          p-2 to p-4 (standard sections)
Buttons:        px-3 py-1.5 (compact), px-4 py-2 (standard)
Table cells:    px-1 py-0.5 (compact), px-2 py-1 (standard)
Form fields:    px-2 py-1
```

**Gap Conventions:**
```css
Tight grids:    gap-0.5 (2px)
Standard:       gap-1 to gap-2 (4-8px)
Comfortable:    gap-4 (16px)
Sections:       space-y-0.5 to space-y-1
```

### Grid Layouts

**Property Details Grids:**
- Property Details: `grid-cols-7` (7-column layout)
- Old Details Owner: `grid-cols-6` (6-column layout)
- Old Details Property: `grid-cols-8` (8-column layout)
- KYC Details: `grid-cols-7` (7-column layout)
- Society Details: `grid-cols-4` (4-column layout)

**Floor Details Table:**
- Dynamic columns based on tab
- Rateable: 15+ columns
- Capital: 15+ columns
- Auto-calculated columns (read-only)

**Tax Details Table:**
- Fixed 13 columns for tax types
- Responsive column widths
- Sticky header on scroll

**Old Details Layout:**
```css
Main Container:     flex gap-0.5
  Left Section:     flex-1 space-y-0.5
    Form Rows:      grid-cols-6, grid-cols-8
    Floor Section:  Full width with table
  Right Section:    w-40 (Taxation details)
```

### Responsive Breakpoints

**Desktop (Primary):** 1920px+ (Full featured)
```css
Header:             Full navigation
Sidebar:            Fixed 224px (w-56) right panel
Main Content:       Flex-1 with gap-2
Tables:             All columns visible
Forms:              Multi-column grids
```

**Laptop:** 1366px - 1919px
```css
Header:             Compact navigation
Sidebar:            Hidden or collapsible
Main Content:       Full width
Tables:             Horizontal scroll
Forms:              Reduced columns
```

**Tablet:** 768px - 1365px
```css
Header:             Mobile menu
Sidebar:            Bottom sheet or hidden
Main Content:       Full width, stacked
Tables:             Card view or scroll
Forms:              Single column
```

**Mobile:** < 768px
```css
Not primary use case - minimal support
Card-based layouts for critical paths
```

### Container Widths

**Max Width:** None (full viewport width)
**Main Container:** `px-2` (horizontal padding)
**Content Area:** `flex gap-2` (Two-column: main + sidebar)
**Left Column:** `flex-1` (dynamic width)
**Right Column:** `w-56` (224px fixed)

### Alignment Rules

**Text Alignment:**
- Labels: Left-aligned
- Input values: Left-aligned
- Numbers/Currency: Right-aligned
- Table headers: Center or left
- Table cells: Left (text), right (numbers), center (status)

**Vertical Alignment:**
- Form rows: `items-center` or `items-end`
- Table cells: `align-middle`
- Badges: `inline-flex items-center`

**Horizontal Alignment:**
- Headers: `justify-between` (title left, actions right)
- Buttons: `justify-end` or `justify-center`
- Form groups: `justify-start`

### Z-Index Layers

**Stacking Context:**
```css
z-0:     Base content (default)
z-10:    Sidebar panel
z-20:    Sticky table headers
z-30:    Dropdown menus
z-40:    Fixed header
z-50:    Bottom action bar, dialogs
z-9999:  Image hover preview (top layer)
```

### Fixed Positioning

**Header:**
```css
Position: fixed top-0 inset-x-0 z-40
Height:   80px (h-20)
Offset:   Content padding-top: 84px (pt-[84px])
```

**Bottom Bar:**
```css
Position: fixed bottom-0 inset-x-0 z-50
Height:   48px (h-12)
Offset:   Content padding-bottom: 48px (pb-12)
```

**Sidebar:**
```css
Position: sticky top-[60px]
Height:   calc(100vh - 68px)
Width:    224px (w-56)
```

---

## User Flow & Navigation

### Primary Navigation Paths

**1. Property Entry Flow**
```
Login → Dashboard → Property Details (Ward No, Property No) →
  ├─ Floor Details (Add floors, areas) →
  ├─ Tax Details (Calculate taxes) →
  └─ Save Property
```

**2. Tax Calculation Flow**
```
Select Property → Choose Method (Rateable/Capital/Dual) →
  ├─ Rateable: RV calculation → Tax breakdown
  ├─ Capital: CV calculation → Tax breakdown
  ├─ Dual Method: RV + CV → Section 129 comparison
  └─ Reassessment: Old Area + New Area → Combined tax
```

**3. Apartment Management Flow**
```
Apartment Tab → View Wing Properties →
  ├─ Click Row → Property Owner Dialog
  ├─ Select Property → Links to Rateable/Capital tabs
  └─ Edit Property → Property Details section
```

**4. Document Upload Flow**
```
Property Media Panel → Upload Document →
  ├─ Select Category
  ├─ Choose File
  └─ Confirm Upload
```

**5. Renter Details Flow**
```
Renter Details Tab → View Renters →
  ├─ Add Renter → Entry Form
  ├─ Edit Renter → Inline editing
  └─ Link to Floor → Floor assignment
```

### Tab Navigation Structure

**Main Tabs (Top Level):**
```
Rateable ←→ Capital ←→ Dual Method ←→ Reassessment ←→ Renter Details ←→ Apartment
    ↓           ↓            ↓              ↓                ↓               ↓
 Floor +     Floor +    RV Floor +      Old Area +      Renter List     Apartment
  Tax         Tax      CV Floor +      New Area +                        List
                       Comparison      Combined Tax
```

**Property Details Sub-Tabs:**
```
Property Details ←→ Old Details ←→ KYC Details ←→ Society Details ←→ Discount Data ←→ Building Permission
```

**Tax Details Sub-Tabs (Within Rateable/Capital):**
```
Rateable ←→ Capital
   ↓           ↓
13 Tax     13 Tax
 Types      Types
```

### Keyboard Navigation Map

**Global Shortcuts:**
- `Tab`: Next field/section
- `Shift + Tab`: Previous field/section
- `Enter`: Next field (in forms) / Confirm action (in dialogs)
- `Escape`: Close modal / Cancel action
- `Ctrl + S`: Save current data
- `Ctrl + R`: Refresh taxes

**Form Navigation:**
1. Focus on first field (auto-focus)
2. `Enter` → Next field in same section
3. `Enter` at last field → Next tab section
4. `Tab` at last field → Next tab
5. `Shift + Tab` at first field → Previous tab

**Table Navigation:**
- `Arrow Up/Down`: Move between rows
- `Arrow Left/Right`: Move between cells
- `Enter`: Edit cell (if editable)
- `Escape`: Cancel edit
- `Tab`: Save and move to next cell

**Context Menu:**
- `Right Click`: Show row actions
- `Delete`: Delete row (with confirmation)
- `Ctrl + D`: Duplicate row
- `Ctrl + E`: Edit row

### Linking and Data Flow

**Property Linking:**
```
Ward No + Property No (Property Details)
    ↓ (Auto-filter)
Floor Details (All Tabs) → Linked by Ward No + Property No
Tax Details (All Tabs) → Linked by Ward No + Property No
Renter Details → Linked by Ward No + Property No + Floor
Apartment → Links selected property to other tabs
```

**Calculation Flow:**
```
Floor Details (Areas + Rates)
    ↓ (Auto-calculate)
Total RV/CV
    ↓ (Feed into)
Tax Details (13 tax types)
    ↓ (Calculate)
Total Tax
    ↓ (Display)
Summary Badges (Top right of each section)
```

**Dual Method Linking:**
```
Rateable Floor Details
    ↓ (Shared floor data)
Capital Floor Details (Same base data, different rates)
    ↓ (Both feed into)
RV CV Comparison (Section 129)
    ↓ (Select lower tax)
Final Tax Amount
```

**Reassessment Linking:**
```
Old Area Floors (June data)
    ↓ (Calculate)
Old Area RV + Old Tax
    ↓ (Keep old tax)

New Area Floors (Increased area only)
    ↓ (Calculate)
New Area RV + New Tax
    ↓ (Add both)

Total RV = Old RV + New RV
Total Tax = Old Tax (unchanged) + New Tax
```

### Modal/Dialog Flows

**Property Owner Dialog:**
```
Apartment Row Click → Open Dialog →
  ├─ View Owner Details
  ├─ Edit Information
  ├─ Save Changes → Close Dialog
  └─ Cancel → Close Dialog (no changes)
```

**Add Floor Dialog:**
```
Click "Add Floor" → Open Dialog →
  ├─ Fill Form (Floor, Year, Type, Area)
  ├─ Save → Add to table → Close Dialog
  └─ Cancel → Close Dialog (no add)
```

**Edit Floor Dialog:**
```
Right Click Row → Edit → Open Dialog →
  ├─ Modify Data
  ├─ Save → Update table → Close Dialog
  └─ Cancel → Close Dialog (no update)
```

### Error Handling Navigation

**Validation Errors:**
```
Submit Form → Validation Check →
  ├─ Valid: Save and continue
  └─ Invalid: Show errors → Focus first error field
```

**Calculation Errors:**
```
Tax Calculation → Check Data →
  ├─ Complete: Display results
  └─ Missing Data: Show warning → Focus missing field
```

**Network Errors:**
```
API Call → Error Response →
  ├─ Retry: Auto-retry 3 times
  └─ Failed: Show error message → Manual refresh
```

---

## Interaction & Motion Design

### Animations and Transitions

**Page Load Animations:**

1. **Header Slide Down**
```css
Animation: header-slide-down
Duration: 0.6s
Easing: ease-out
Effect: Translates from -100% to 0 with fade-in
```

2. **Logo Rotation**
```css
Animation: logo-rotate
Duration: 4s
Loop: infinite
Effect: Subtle rotation (0deg → 5deg → 0deg) with scale (1 → 1.05 → 1)
```

3. **Title Glow**
```css
Animation: title-glow
Duration: 3s
Loop: infinite
Effect: Pulsing text-shadow with orange/white glow
```

4. **Gradient Flow**
```css
Animation: gradient-flow
Duration: 8s
Loop: infinite
Effect: Animated background gradient (0% → 100% → 0%)
```

5. **Floating Particles**
```css
Animation: particle-float, particle-float-slow
Duration: 6s, 8s
Loop: infinite
Effect: Circular blur elements floating with rotation
Stagger: 0.5s, 1s, 2s delays
```

**Component Animations:**

6. **Button Hover**
```css
Transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
Hover: Scale(1.05), brightness(110%)
Active: Scale(0.95)
```

7. **Table Row Hover**
```css
Animation: row-shimmer
Duration: 1.2s
Loop: infinite (on hover only)
Effect: Horizontal gradient sweep with white highlight
Background: bg-blue-50
Transform: translateY(-1px)
```

8. **Apartment Row Glow**
```css
Animation: row-glow
Duration: 1.5s
Loop: infinite (on hover only)
Effect: Pulsing blue box-shadow
Transform: translateY(-1px)
```

9. **Badge Pulse**
```css
Animation: badge-pulse
Duration: 2s
Loop: infinite
Effect: Scale(1 → 1.1 → 1) with radiating shadow
```

10. **Tab Switch**
```css
Transition: all 0.2s ease
Effect: Smooth gradient background change on active state
```

11. **Dialog Fade In**
```css
Animation: fade-in + zoom-in-95
Duration: 0.2s
Effect: Opacity 0 → 1, Scale 0.95 → 1
```

**Keyboard Navigation Feedback:**

12. **Focus Ring**
```css
Transition: ring 0.15s ease
Effect: ring-2 ring-blue-500 ring-offset-2
Opacity: 50% for outline
```

13. **Enter Key Press**
```css
Effect: Instant focus move to next field
Visual: Brief scale pulse (1 → 0.98 → 1) on source field
Duration: 150ms
```

### Hover Effects

**Input Fields:**
```css
Default: border-slate-300
Hover: border-blue-400
Focus: border-blue-500, ring-2 ring-blue-500
Transition: all 0.15s ease
```

**Buttons:**
```css
Default: bg-gradient, scale(1)
Hover: brightness(110%), scale(1.05)
Active: scale(0.95)
Transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
```

**Table Rows:**
```css
Default: bg-white
Hover: bg-blue-50 + row-shimmer animation
Click: bg-blue-100 (selected state)
Transition: background 0.2s ease
```

**Badges:**
```css
Default: Static
Hover: brightness(110%), cursor-pointer (if clickable)
Transition: all 0.2s ease
```

**Cards:**
```css
Default: shadow-lg
Hover: shadow-xl, translateY(-2px)
Transition: all 0.3s ease
```

**Image Thumbnails (Media Panel):**
```css
Default: opacity-100, border-2 border-transparent
Hover: border-blue-600, Shows large preview overlay
Transition: border 0.2s ease
Preview: fade-in + zoom-in-95, duration 200ms
```

### Micro-interactions

**Auto-Calculate Indicators:**
- When area changes → Brief green flash on calculated field
- Duration: 300ms
- Effect: bg-green-100 → bg-white

**Save Confirmation:**
- After successful save → Green checkmark icon appears
- Duration: 2s fade-out
- Position: Top-right corner of form section

**Error Shake:**
- On validation error → Horizontal shake animation
- Duration: 0.5s
- Effect: translateX(0 → -10px → 10px → 0)

**Loading Spinners:**
- During API calls → Spinning icon in button
- Color: Matches button color
- Size: 16px (w-4 h-4)

**Drag Indicators:**
- Row reorder → Vertical dots appear on left
- Cursor: grab → grabbing
- Visual: Elevated shadow during drag

**Copy to Clipboard:**
- Click ID/code field → Copies to clipboard
- Feedback: "Copied!" tooltip appears
- Duration: 1.5s

**Delete Confirmation:**
- Click delete → Row turns red (bg-red-50)
- Confirmation dialog slides up
- Duration: 0.3s ease

### Page Transitions

**Tab Switch Animation:**
```css
Exit: fade-out, scale(0.98), duration 150ms
Enter: fade-in, scale(1), duration 150ms, delay 75ms
```

**Modal Open/Close:**
```css
Open: fade-in (backdrop) + zoom-in-95 (dialog)
Close: fade-out + zoom-out-95
Duration: 200ms ease
```

**Dropdown Menu:**
```css
Open: slide-in-from-top-2, fade-in
Close: slide-out-to-top-2, fade-out
Duration: 150ms ease-out
```

**Image Preview Overlay:**
```css
Show: fade-in + zoom-in-95
Hide: fade-out + zoom-out-95
Duration: 200ms
Position: Smooth to right-60 from image source
```

### Scroll Behaviors

**Smooth Scroll:**
```css
html { scroll-behavior: smooth; }
```

**Sticky Headers:**
- Table headers: `sticky top-0 z-20`
- Sidebar panel: `sticky top-[60px]`
- Smooth stick on scroll

**Scroll Shadows:**
- Tables: Shadow appears when scrolled horizontally
- Effect: box-shadow-inset on scroll

**Custom Scrollbars:**

*Visible Scrollbars (Tables):*
```css
Width: 12px
Track: #f1f1f1, rounded
Thumb: #888, rounded, hover #555
```

*Thin Scrollbars (Sidebars):*
```css
Width: 6px
Track: rgba(0,0,0,0.1)
Thumb: rgba(0,0,0,0.3), hover rgba(0,0,0,0.5)
```

### Responsive Interactions

**Touch Interactions (Tablet):**
- Increased tap target sizes: min 44×44px
- Hover effects disabled on touch devices
- Long press for right-click menu
- Swipe gestures for table navigation

**Keyboard Interactions:**
- All interactive elements keyboard accessible
- Visible focus indicators
- Skip links for navigation
- Aria labels for screen readers

**Reduced Motion:**
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Developer Handoff Notes

### Component Architecture

**Technology Stack:**
- **Framework:** React 18+ with TypeScript
- **Styling:** Tailwind CSS v4.0
- **UI Library:** shadcn/ui components
- **Icons:** lucide-react
- **State Management:** React useState, useMemo, useCallback
- **Form Handling:** Native React controlled components
- **Date Handling:** date-fns library

**Component Hierarchy:**
```
App.tsx (Main container)
├── MasterDashboardHeader (Fixed header)
├── PropertyDetails (Tabbed section)
│   ├── Property Details Tab
│   ├── Old Details Tab
│   ├── KYC Details Tab
│   ├── Society Details Tab
│   ├── Discount Data Tab
│   └── Building Permission Tab
├── Main Tabs (Rateable/Capital/Dual/Reassessment/Renter/Apartment)
│   ├── FloorDetails Component
│   ├── TaxDetails Component
│   ├── DualMethodTaxComparison Component
│   ├── RenterDetailsReassessment Component
│   └── ApartmentDetails Component
├── PropertyMediaPanel (Sticky right sidebar)
├── PropertyOwnerDialog (Modal)
└── BottomActionBar (Fixed bottom)
```

### File Structure

**Core Files:**
- `/App.tsx`: Main application container with state management
- `/styles/globals.css`: Tailwind v4 configuration and custom animations

**Component Organization:**
```
/components/
  ├── MasterDashboardHeader.tsx       (Header navigation)
  ├── PropertyDetails.tsx             (Property info tabs)
  ├── FloorDetails.tsx                (Floor management)
  ├── TaxDetails.tsx                  (Tax calculations)
  ├── RenterDetails.tsx               (Renter management)
  ├── ApartmentDetails.tsx            (Apartment list)
  ├── DualMethodTaxComparison.tsx     (Section 129 logic)
  ├── PropertyMediaPanel.tsx          (Media sidebar)
  ├── PropertyOwnerDialog.tsx         (Owner details modal)
  ├── BottomActionBar.tsx             (Global actions)
  ├── ui/                             (shadcn components)
  └── figma/                          (System components - protected)
```

### Naming Conventions

**Components:**
- PascalCase: `FloorDetails`, `TaxDetails`, `PropertyOwnerDialog`
- Descriptive names indicating purpose
- `Dialog` suffix for modals
- `Panel` suffix for sidebars
- `Bar` suffix for fixed bars

**Props:**
- camelCase: `valueType`, `onTotalChange`, `apartmentProperty`
- `on` prefix for event handlers
- `is` prefix for booleans

**State Variables:**
- camelCase: `mainTab`, `floorRateableTotal`, `selectedWing`
- Descriptive names with type suffix if needed

**CSS Classes:**
- Tailwind utility classes only
- Custom animations: kebab-case (`row-shimmer`, `header-slide-down`)
- No custom CSS classes except animations

### State Management

**Main App State:**
```typescript
// Floor totals by method
floorRateableTotal: number
floorCapitalTotal: number
floorReassessmentRateableTotal: number
floorReassessmentCapitalTotal: number

// Tax totals by method
taxRateableTotal: number
taxCapitalTotal: number
taxReassessmentRateableTotal: number
taxReassessmentCapitalTotal: number

// Reassessment specific
oldAreaRV: number
newAreaRV: number
oldAreaTax: number
newAreaTax: number

// Dual method
dualMethodRateableTotal: number
dualMethodCapitalTotal: number
dualMethodRateableTax: number
dualMethodCapitalTax: number
dualMethodSharedFloorData: any[]

// UI state
mainTab: string
selectedApartmentProperty: any
ownerDialogOpen: boolean
hoveredImage: { src: string; title: string } | null
```

**Prop Drilling:**
- Most state managed in App.tsx
- Passed down as props to child components
- Callback functions for state updates

**Data Flow:**
```
User Input (Form/Table)
    ↓
onChange handler
    ↓
Update local component state
    ↓
Call parent callback (onTotalChange, onDataChange)
    ↓
Update App.tsx state
    ↓
Re-render affected components with new props
    ↓
Recalculate dependent values
```

### Key Props Interfaces

**FloorDetails:**
```typescript
interface FloorDetailsProps {
  valueType: 'rateable' | 'capital';
  onTotalChange: (total: number) => void;
  onResidentialTotalChange?: (total: number) => void;
  onCommercialTotalChange?: (total: number) => void;
  onDataChange?: (data: any[]) => void;
  sharedData?: any[] | null;
  apartmentProperty?: any;
}
```

**TaxDetails:**
```typescript
interface TaxDetailsProps {
  valueType: 'rateable' | 'capital';
  onTotalChange: (total: number) => void;
  baseValue: number;
}
```

**DualMethodTaxComparison:**
```typescript
interface DualMethodTaxComparisonProps {
  rvBaseValue: number;
  cvBaseValue: number;
  rvResidentialValue: number;
  rvCommercialValue: number;
  cvResidentialValue: number;
  cvCommercialValue: number;
  onRvTaxChange: (tax: number) => void;
  onCvTaxChange: (tax: number) => void;
  isReassessment?: boolean;
}
```

### Calculation Logic

**RV (Rateable Value) Calculation:**
```typescript
// Base formula
RV = Carpet Area × Rate per Sq Ft × Zone Factor × Age Factor × Use Factor

// Zone factors
Zone A: 1.2
Zone B: 1.0
Zone C: 0.8

// Age factors (depreciation)
0-5 years: 1.0
6-10 years: 0.9
11-20 years: 0.8
20+ years: 0.7

// Use factors
Residential: 1.0
Commercial: 1.5
Mixed: 1.25
```

**CV (Capital Value) Calculation:**
```typescript
// Base formula
CV = Built-up Area × Rate per Sq Ft × Location Factor × Quality Factor

// Different rate table than RV
// Higher base rates
// Less depreciation
```

**Tax Calculation (13 Types):**
```typescript
// Each tax type
Tax Amount = Base Value (RV or CV) × Tax Percentage

// Example
General Tax = RV × 10%
Water Tax = RV × 5%
Education Tax = RV × 2%

// Total
Total Tax = Sum of all 13 tax types
```

**Section 129 Logic (Dual Method):**
```typescript
// Calculate both methods
Total RV Tax = Sum of RV-based 13 taxes
Total CV Tax = Sum of CV-based 13 taxes

// Select lower
Final Tax = Math.min(Total RV Tax, Total CV Tax)

// Split by use
Residential Tax = Residential Area / Total Area × Final Tax
Commercial Tax = Commercial Area / Total Area × Final Tax
```

**Reassessment Calculation:**
```typescript
// Old Area (June data - baseline)
Old Area RV = Old Area × Old Rate (as per June)
Old Area Tax = Old Area RV × Old Tax Rate (frozen)

// New Area (Increased area only)
New Area RV = (New Area - Old Area) × Current Rate
New Area Tax = New Area RV × Current Tax Rate

// Total
Total RV = Old Area RV + New Area RV
Total Tax = Old Area Tax (unchanged) + New Area Tax (new rate)
```

### Auto-Layout Rules

**Form Layouts:**
- Use CSS Grid for multi-column forms
- `grid-cols-{n}` based on field count
- `gap-0.5` to `gap-1` for compact spacing
- `col-span-{n}` for wider fields

**Table Layouts:**
- Use HTML `<table>` element
- Fixed table layout when possible
- Sticky header: `sticky top-0 z-20`
- Horizontal scroll: `overflow-x-auto`

**Flexbox Layouts:**
- Headers: `flex justify-between items-center`
- Action bars: `flex gap-2 justify-end`
- Two-column: `flex gap-2` with `flex-1` and fixed width

**Responsive Approach:**
- Desktop-first design
- Media queries for tablet/mobile adaptations
- Hidden elements: `hidden lg:flex` patterns
- Mobile menu: Hamburger toggle

### Constraints and Variants

**Tailwind Constraints:**
- No custom CSS classes (except animations)
- Use utility classes only
- Custom properties in globals.css for theme colors
- Avoid `!important` - use specificity

**Component Variants:**
- Defined via props (e.g., `valueType: 'rateable' | 'capital'`)
- Conditional styling with ternary operators
- Theme colors via className

**Accessibility Constraints:**
- All inputs must have associated labels
- Focus visible on all interactive elements
- ARIA labels for icon-only buttons
- Keyboard navigation required

**Performance Constraints:**
- Memoize expensive calculations with `useMemo`
- Debounce rapid input changes
- Lazy load modal components with `React.lazy`
- Virtual scrolling for large tables (100+ rows)

### Assets and Resources

**Images:**
- TMC Logo: `figma:asset/c567577dbf7e2b1f479720e2e5753cc2bdf6bc4e.png`
- Property images: Dynamic from media panel
- Fallback handling via ImageWithFallback component

**Icons:**
- Library: lucide-react
- Size: w-4 h-4 (standard), w-3 h-3 (compact), w-5 h-5 (large)
- Color: Inherit from text color

**Fonts:**
- System font stack (default)
- No custom web fonts
- Respects user's system preferences

### Export Guidelines

**For Figma/Design Tools:**
1. Export components as PNG at 2× resolution
2. Name: `ComponentName_State_Variant.png`
3. Include all interactive states (default, hover, focus, disabled)
4. Document animations in separate video/GIF

**For Developers:**
1. All styling in Tailwind classes (no inline styles)
2. TypeScript interfaces for all props
3. JSDoc comments for complex logic
4. README with setup instructions

**Code Quality:**
- ESLint + Prettier configured
- TypeScript strict mode
- React 18 best practices
- Accessibility linting enabled

### Integration Notes

**API Integration Points:**
- Property CRUD operations
- Floor data save/update
- Tax calculation service
- File upload for media panel
- User authentication

**Database Schema:**
```
Properties Table:
  - id, wardNo, propertyNo, division, upicId
  - taxZoneNo, subZoneNo, surveyNo, plotNo
  - ownerName, address, etc.

Floors Table:
  - id, propertyId, floorNumber, constructionYear
  - constructionType, useType, carpetArea
  - rateableValue, capitalValue

Taxes Table:
  - id, propertyId, taxYear, method (RV/CV)
  - generalTax, waterTax, ... (13 columns)
  - totalTax

Renters Table:
  - id, propertyId, floorId, renterName
  - contractDate, rentAmount, etc.

Media Table:
  - id, propertyId, fileUrl, fileType
  - category, uploadDate
```

**State Persistence:**
- Auto-save to localStorage every 30 seconds
- Session storage for form drafts
- IndexedDB for offline capability (future)

**Error Handling:**
- Try-catch blocks for API calls
- User-friendly error messages
- Retry logic for network failures
- Form validation before submission

### Testing Requirements

**Unit Tests:**
- Component rendering tests
- Calculation logic tests
- Validation function tests

**Integration Tests:**
- Form submission flows
- Tab navigation
- Modal open/close

**E2E Tests:**
- Complete property entry workflow
- Tax calculation accuracy
- Apartment linking

**Accessibility Tests:**
- Keyboard navigation
- Screen reader compatibility
- Color contrast ratios

### Browser Support

**Supported:**
- Chrome 90+ (primary)
- Edge 90+
- Firefox 88+
- Safari 14+

**Not Supported:**
- Internet Explorer
- Older mobile browsers

### Performance Targets

**Load Time:**
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Largest Contentful Paint: < 2.5s

**Runtime:**
- 60fps animations
- < 100ms input response
- < 500ms calculation time

---

## Appendix

### Color Reference Table

| Color Name | Hex Code | Usage |
|------------|----------|-------|
| Indigo 600 | #6366f1 | Rateable primary |
| Purple 600 | #8b5cf6 | Capital primary |
| Emerald 600 | #10b981 | Reassessment primary |
| Orange 600 | #f97316 | Dual method primary |
| Cyan 600 | #06b6d4 | Renter details primary |
| Amber 600 | #f59e0b | Apartment primary |
| Slate 800 | #1e293b | Header background |
| Slate 50 | #f8fafc | App background |
| Red 600 | #dc2626 | Required asterisk |
| Green 600 | #16a34a | Success states |

### Typography Scale

| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 | 24px | 500 | 1.5 |
| H2 | 20px | 500 | 1.5 |
| H3 | 18px | 500 | 1.5 |
| H4 | 16px | 500 | 1.5 |
| Body | 16px | 400 | 1.5 |
| Label | 16px | 500 | 1.5 |
| Compact | 12px | 400 | 1.5 |
| Dense | 10px | 400 | 1 |

### Spacing Scale

| Name | Value | Usage |
|------|-------|-------|
| 0.5 | 2px | Ultra tight |
| 1 | 4px | Minimal |
| 2 | 8px | Tight |
| 3 | 12px | Compact |
| 4 | 16px | Standard |
| 6 | 24px | Comfortable |
| 8 | 32px | Loose |

### Animation Timing Functions

| Name | Value | Usage |
|------|-------|-------|
| ease | cubic-bezier(0.25, 0.1, 0.25, 1) | General |
| ease-in-out | cubic-bezier(0.4, 0, 0.2, 1) | Smooth |
| ease-out | cubic-bezier(0, 0, 0.2, 1) | Exit |
| ease-in | cubic-bezier(0.4, 0, 1, 1) | Enter |

---

**Document End**

*For questions or clarifications, contact the development team or refer to the codebase documentation.*
