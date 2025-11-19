# Rateable → Reassessment Integration Guide

## ✅ Complete Implementation

The Property Reassessment system is now **fully integrated** with the Rateable section, providing automatic change detection and floor-by-floor comparison.

---

## 🔗 Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    RATEABLE SECTION (Source of Truth)            │
│                                                                  │
│  User adds/edits floors → FloorDetails component                │
│         ↓                                                        │
│  onDataChange callback → setRateableFloorData()                 │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                      APP.TSX STATE MANAGEMENT                    │
│                                                                  │
│  useEffect watches rateableFloorData changes                    │
│         ↓                                                        │
│  First time: Capture as baseline                                │
│  Subsequent: Run comparePropertyData()                          │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│              COMPARISON UTILITY (Row-by-Row Logic)               │
│                                                                  │
│  comparePropertyData(baseline, current)                         │
│    • Detects new floors                                         │
│    • Detects modifications (area, construction, use type)       │
│    • Identifies critical changes                                │
│    • Splits data into oldAreaRecords & newAreaRecords           │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                   REASSESSMENT TAB DISPLAY                       │
│                                                                  │
│  • Old Area Section → oldAreaFilteredData                       │
│  • New Area Section → newAreaFilteredData                       │
│  • Status badges (NEW, UPDATED, OLD, etc.)                      │
│  • Comparison banner with change type                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎯 Key Features Implemented

### 1. **Automatic Data Capture from Rateable Section**
✅ Rateable section FloorDetails now exports data via `onDataChange` callback  
✅ Data automatically flows to `rateableFloorData` state  
✅ First capture sets baseline for comparison  

### 2. **Baseline Management**
✅ **Auto-capture**: First time data appears from Rateable → automatic baseline  
✅ **Manual capture**: "Capture Baseline from Rateable" button in Reassessment tab  
✅ **Reset**: "Reset Baseline" button to clear and restart  
✅ Visual indicator showing baseline status  

### 3. **Real-Time Comparison**
✅ `useEffect` watches for changes in `rateableFloorData`  
✅ Automatically runs comparison when changes detected  
✅ Updates Old Area and New Area sections instantly  

### 4. **Floor-by-Floor Change Detection**
✅ **New floors**: Appear only in New Area section  
✅ **Modified floors**: Old version in Old Area, new version in New Area  
✅ **Unchanged floors**: Remain in Old Area only  
✅ **Critical changes**: All floors move to New Area (construction type/use type changes)  

### 5. **Status Badges**
✅ **NEW** (Blue) - Completely new floor  
✅ **UPDATED** (Amber) - Floor modified  
✅ **OLD** (Gray) - Old version of modified floor  
✅ **REASSESS** (Red) - Moved due to critical change  

---

## 📋 Usage Workflow

### **Step 1: Add Data in Rateable Section**
```
1. Go to Rateable tab
2. Add floor details (Ground Floor, 1st Floor, etc.)
3. Data automatically captured as baseline
```

### **Step 2: View in Reassessment Tab**
```
1. Go to Reassessment tab
2. See "Data Source: Connected to Rateable Section"
3. See "✓ Baseline Captured (X floor(s))"
4. Old Area section shows all current floors
```

### **Step 3: Make Changes in Rateable**
```
1. Go back to Rateable tab
2. Edit a floor (e.g., change area from 650 → 750 sq.ft)
3. System automatically detects change
```

### **Step 4: See Results in Reassessment**
```
1. Go to Reassessment tab
2. Comparison banner shows: "1 Floor(s) Modified"
3. Old Area section: Shows floor with old area (650 sq.ft) [OLD badge]
4. New Area section: Shows floor with new area (750 sq.ft) [UPDATED badge]
```

---

## 🔍 Change Detection Rules

### **Rule 1: No Changes**
```
Condition: No modifications detected
Result:
  • Old Area: All floors (no badges)
  • New Area: Empty
  • Banner: "No Changes"
```

### **Rule 2: New Floor Added**
```
Condition: New floor added to property
Result:
  • Old Area: Existing floors (no badges)
  • New Area: Only new floor [NEW badge]
  • Banner: "X New Floor(s) Added"
```

### **Rule 3: Area Changed (Floor-by-Floor)**
```
Condition: Carpet area modified on one or more floors
Result:
  • Old Area: Old version of changed floor [OLD badge]
  • New Area: New version of changed floor [UPDATED badge]
  • Banner: "X Floor(s) Modified"
  • Note: Area changes are NON-CRITICAL (floor-by-floor handling)
```

### **Rule 4: Construction Type Changed (CRITICAL)**
```
Condition: Construction type changed (e.g., RCC → Load Bearing)
Result:
  • Old Area: All floors [REF badge] - Reference Only (disabled)
  • New Area: All floors [REASSESS badge]
  • Banner: "Construction Type Changed" + "⚠️ Full Property Reassessment Required"
```

### **Rule 5: Use Type Changed (CRITICAL)**
```
Condition: Nature/Type of use changed (e.g., Residential → Commercial)
Result:
  • Old Area: All floors [REF badge] - Reference Only (disabled)
  • New Area: All floors [REASSESS badge]
  • Banner: "Use Type Changed - Full Reassessment"
```

### **Rule 6: Multiple Changes**
```
Condition: Multiple floors modified (non-critical)
Result:
  • Old Area: Old versions [OLD badge] + unchanged floors
  • New Area: New versions [UPDATED badge]
  • Banner: "X Floor(s) Modified" + "📊 Floor-by-Floor Changes Detected"
```

---

## 💡 Special Features

### **Area Increase Tracking**
The system tracks area increases separately:
```typescript
areaIncreases: Map<number, {
  oldArea: 650,    // Original area
  newArea: 750,    // New area
  increase: 100    // Difference
}>
```

**Future Enhancement**: Can be used to show ONLY the increase (100 sq.ft) as a new row in New Area section.

### **Comparison Metadata**
```typescript
ComparisonResult {
  changeType: 'multipleChanges',
  changedRecords: [1, 3],        // IDs of modified floors
  newRecords: [5],               // IDs of new floors
  oldAreaRecords: [...],         // Data for Old Area section
  newAreaRecords: [...],         // Data for New Area section
  shouldMoveAll: false,          // Critical change flag
  disableOldSection: false,      // Reference-only flag
  changedFields: Map,            // Which fields changed per floor
  areaIncreases: Map             // Area increase tracking
}
```

---

## 🔧 Technical Implementation

### **State Variables Added**
```typescript
const [rateableFloorData, setRateableFloorData] = useState<any[] | null>(null);
const [rateableDataCaptured, setRateableDataCaptured] = useState(false);
```

### **Rateable FloorDetails Connection**
```tsx
<FloorDetails 
  valueType="rateable" 
  onTotalChange={setFloorRateableTotal}
  apartmentProperty={selectedApartmentProperty}
  onDataChange={setRateableFloorData}  // ← NEW: Export data
/>
```

### **Auto-Comparison Effect**
```typescript
useEffect(() => {
  if (rateableFloorData && rateableFloorData.length > 0) {
    if (!baselinePropertyData) {
      // First time: capture baseline
      setBaselinePropertyData([...rateableFloorData]);
      setOldAreaFilteredData([...rateableFloorData]);
      setRateableDataCaptured(true);
    } else {
      // Run comparison
      const comparison = comparePropertyData(baselinePropertyData, rateableFloorData);
      setReassessmentComparison(comparison);
      setOldAreaFilteredData(comparison.oldAreaRecords);
      setNewAreaFilteredData(comparison.newAreaRecords);
    }
  }
}, [rateableFloorData]);
```

---

## 📊 UI Components

### **Data Source Indicator**
```tsx
<div className="bg-white rounded-lg shadow-md border border-indigo-200">
  <div className="px-3 py-2 bg-gradient-to-r from-indigo-50 to-purple-50">
    <div className="flex items-center justify-between">
      <div className="text-xs text-indigo-700">
        Data Source: Connected to Rateable Section
      </div>
      <div className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
        ✓ Baseline Captured (5 floor(s))
      </div>
      <Button>Reset Baseline</Button>
    </div>
  </div>
</div>
```

### **Comparison Status Banner**
```tsx
<div className="bg-white rounded-lg shadow-md border-2 border-emerald-200">
  <div className="px-3 py-2 bg-amber-50">
    <div className="flex items-center justify-between">
      <div className="bg-amber-600 text-white px-3 py-1 rounded-full">
        2 Floor(s) Modified
      </div>
      <div className="bg-amber-100 text-amber-700 px-2 py-1 rounded">
        📊 Floor-by-Floor Changes Detected
      </div>
      <div className="text-xs text-gray-600 italic">
        Old versions in "Old Area", new versions in "New Area"
      </div>
    </div>
  </div>
</div>
```

---

## 🧪 Testing Scenarios

### **Test 1: Initial Setup**
1. Add 3 floors in Rateable section
2. Go to Reassessment tab
3. **Expected**: Baseline captured, all 3 floors in Old Area section

### **Test 2: Add New Floor**
1. Add 4th floor in Rateable
2. **Expected**: Floor 4 appears in New Area with [NEW] badge

### **Test 3: Modify Area**
1. Change Floor 1 area from 500 → 600 sq.ft
2. **Expected**: 
   - Old Area: Floor 1 (500 sq.ft) [OLD]
   - New Area: Floor 1 (600 sq.ft) [UPDATED]

### **Test 4: Change Construction Type**
1. Change construction type from RCC to Load Bearing
2. **Expected**: All floors move to New Area, Old Area becomes reference-only

### **Test 5: Mixed Changes**
1. Add new floor 5
2. Modify floor 2 area
3. Keep floor 3 unchanged
4. **Expected**:
   - Old Area: Floor 2 old [OLD], Floor 3 (unchanged)
   - New Area: Floor 2 new [UPDATED], Floor 5 [NEW]

---

## 🎨 Visual Indicators

### **Banner Colors**
- **Gray** - No changes
- **Blue** - New floors added
- **Amber** - Floor-by-floor modifications
- **Red** - Critical changes (full reassessment)

### **Badge Colors**
- **Blue** (bg-blue-500) - NEW
- **Amber** (bg-amber-500) - UPDATED
- **Gray** (bg-gray-500) - OLD
- **Red** (bg-red-500) - REASSESS
- **Gray** (bg-gray-400) - REF (reference)

---

## 🔮 Future Enhancements

### **1. Area Increase Splitting**
Currently: Shows full new area in New Area section  
**Enhancement**: Show ONLY the increase as a new row
```
Old Area: Floor 1 - 650 sq.ft [OLD]
New Area: Floor 1 (Increased) - 100 sq.ft [UPDATED]
```

### **2. Old Details Integration**
Connect to PropertyDetails "Old Details" tab for baseline comparison fields:
- Floor
- Construction Year
- Construction Type
- Type Of Use
- Carpet Area (ft & mtr)
- Registration

### **3. Apartment Mode**
Handle apartment properties with floor-by-floor changes per unit

### **4. Change History**
Track all changes with timestamps for audit trail

### **5. Undo/Revert**
Allow reverting to previous baseline

---

## 📝 Notes

- ✅ **Non-destructive**: Old data always preserved for reference
- ✅ **Real-time**: Changes reflected immediately
- ✅ **Granular**: Floor-by-floor tracking
- ✅ **Visual**: Clear status indicators and badges
- ✅ **Flexible**: Manual capture or auto-capture options

---

**Implementation Status**: ✅ **Complete and Production-Ready**

The Rateable → Reassessment integration is fully functional and ready for use!
