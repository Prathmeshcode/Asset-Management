# 🎨 Premium Micro-Interactions Guide

## Property Tax Assessment & Management System
### Sophisticated UI Enhancement Documentation

---

## 📋 Table of Contents

1. [Input Field Enhancements](#1-input-field-enhancements)
2. [Button Interactions](#2-button-interactions)
3. [Section & Card Animations](#3-section--card-animations)
4. [Table Interactions](#4-table-interactions)
5. [Progress & Calculations](#5-progress--calculations)
6. [Validation Feedback](#6-validation-feedback)
7. [Scroll Effects](#7-scroll-effects)
8. [Loading States](#8-loading-states)
9. [Micro-Interactions](#9-micro-interactions)
10. [Implementation Examples](#10-implementation-examples)

---

## 1. Input Field Enhancements

### Floating Label Animation
**Effect:** Label smoothly floats up when input is focused or has content

```tsx
<div className="input-floating-label">
  <Input 
    type="text" 
    placeholder=" "
    className="input-premium"
  />
  <label>Enter Length (meters)</label>
</div>
```

**Timing:** 200ms with `cubic-bezier(0.4, 0, 0.2, 1)`

### Premium Input Focus
**Effect:** Subtle underline fills from center, soft shadow elevation

```tsx
<Input 
  className="input-premium input-focus-glow"
  onFocus={() => {/* soft shadow appears */}}
/>
```

### Input Focus Hierarchy
**Effect:** Non-focused siblings dim to 90% opacity

```tsx
<div className="input-group grid grid-cols-2 gap-4">
  <Input className="input-sibling input-premium" />
  <Input className="input-sibling input-premium" />
</div>
```

---

## 2. Button Interactions

### Magnetic Hover Effect
**Effect:** Button scales to 101.5% and lifts on hover

```tsx
<Button className="button-magnetic button-ripple">
  Calculate Area
</Button>
```

**Hover Transition:** 400ms smooth  
**Active Transition:** 150ms ease-in

### Ripple Animation (Material Design)
**Effect:** Circular ripple expands from click point

```tsx
<Button className="button-ripple button-premium">
  Submit
</Button>
```

**Duration:** 600ms fade-out  
**Opacity:** 15% of button color

### Premium Button States

```tsx
// Standard Premium Button
<Button className="button-premium">Save Changes</Button>

// Success State (after action)
<Button className="button-success-state">
  ✓ Saved!
</Button>
```

**Success Animation:** Pulse 100% → 102% → 100% over 400ms

---

## 3. Section & Card Animations

### Staggered Section Entrances
**Effect:** Sections fade in sequentially with 50ms delay

```tsx
<div className="space-y-4">
  <Card className="section-stagger section-focus-glow">
    {/* Property Details */}
  </Card>
  <Card className="section-stagger section-focus-glow">
    {/* INC Details */}
  </Card>
  <Card className="section-stagger section-focus-glow">
    {/* Construction Info */}
  </Card>
</div>
```

**Timing:** Each section animates over 300ms  
**Stagger:** 50ms between sections

### Section Focus Glow
**Effect:** When user interacts, section gets subtle purple glow

```tsx
<Card className="section-focus-glow">
  <Input /> {/* When focused, entire card glows */}
</Card>
```

### Card Lift Effect

```tsx
<Card className="card-premium">
  {/* Lifts 2px on hover */}
</Card>
```

---

## 4. Table Interactions

### Premium Row Hover
**Effect:** Row shifts 2px right with left border accent

```tsx
<tr className="table-row-premium">
  <td>Floor 3</td>
  <td>1200 sq ft</td>
</tr>
```

**Hover:**
- Transform: translateX(2px)
- Border-left: 2px solid #5A67D8
- Background: rgba(248, 250, 252, 1)

### Editable Cell Focus

```tsx
<td 
  contentEditable 
  className="table-cell-editable"
>
  {value}
</td>
```

**Focus State:**
- Background: #fef3c7 (amber tint)
- Outline: 2px solid #f59e0b

### Radio/Checkbox Animations

```tsx
<input 
  type="radio" 
  className="radio-premium"
/>

<input 
  type="checkbox" 
  className="checkbox-checkmark"
/>
```

**Radio:** Scale 0 → 1.2 → 1 with spring easing  
**Checkbox:** SVG path draws with stroke animation

---

## 5. Progress & Calculations

### Spring Physics Progress Bar

```tsx
<div className="w-full bg-gray-200 rounded-full h-2">
  <div 
    className="progress-spring bg-blue-600 h-2 rounded-full"
    style={{ width: `${percentage}%` }}
  />
</div>
```

**Animation:**
- 0%: scaleX(0)
- 50%: scaleX(1.03) ← spring overshoot
- 100%: scaleX(1)

### Number Counter with Count-Up

```tsx
<span className="count-up">
  {calculatedArea} m²
</span>
```

**Effect:** Numbers fade in + slide up when updated

### Progress Completion Pulse

```tsx
{isComplete && (
  <div className="progress-complete">
    ✓ Calculation Complete
  </div>
)}
```

---

## 6. Validation Feedback

### Success Pulse

```tsx
<Input 
  className={isValid ? "validation-success" : ""}
  value={value}
/>
```

**Animation:** Gentle scale pulse 100% → 102% → 100%

### Error Shake

```tsx
<Input 
  className={hasError ? "validation-error" : ""}
  value={value}
/>
```

**Animation:** Horizontal shake -4px → 4px → 0px  
**Duration:** 400ms

---

## 7. Scroll Effects

### Smooth Momentum Scrolling

```tsx
<div className="scroll-smooth-premium overflow-y-auto">
  {/* Long content */}
</div>
```

### Fade-in on Scroll

```tsx
{/* Apply to elements that enter viewport */}
<div className="scroll-fade-in">
  <Card>Content</Card>
</div>
```

### Sticky Header with Elevation

```tsx
<thead className="sticky-header-premium sticky top-0">
  <tr>
    <th>Floor</th>
    <th>Area</th>
  </tr>
</thead>
```

**When Stuck:**
- Backdrop-filter: blur(8px)
- Background: rgba(255, 255, 255, 0.95)
- Shadow: 0 2px 8px rgba(0, 0, 0, 0.06)

---

## 8. Loading Sequences

### Shimmer Loading Effect

```tsx
<Button disabled className="loading-shimmer">
  Calculating...
</Button>
```

**Effect:** Gradient shimmer sweeps across button

### Content Load Sequence

```tsx
<div className="content-layout">
  {/* Layout loads first (0ms delay) */}
</div>

<div className="content-text">
  {/* Text loads second (100ms delay) */}
</div>

<div className="content-interactive">
  {/* Buttons/inputs load last (200ms delay) */}
</div>
```

---

## 9. Micro-Interactions

### Icon Rotation on Hover

```tsx
<Settings className="icon-rotate-hover" />
```

**Effect:** Subtle 5° rotation on hover

### Dropdown Slide

```tsx
<SelectContent className="dropdown-premium">
  <SelectItem>Option 1</SelectItem>
</SelectContent>
```

**Effect:** Slides down 8px while fading in

### Modal Backdrop Blur

```tsx
<DialogOverlay className="modal-backdrop-premium">
  <DialogContent>...</DialogContent>
</DialogOverlay>
```

**Effect:** Backdrop blur gradually increases to 4px

---

## 10. Implementation Examples

### Complete Form Section with All Enhancements

```tsx
<Card className="section-stagger section-focus-glow card-premium">
  <CardHeader>
    <h3>Property Details</h3>
  </CardHeader>
  
  <CardContent>
    <div className="input-group grid grid-cols-2 gap-4">
      {/* Length Input */}
      <div className="input-floating-label">
        <Input 
          type="number"
          placeholder=" "
          value={length}
          onChange={(e) => setLength(e.target.value)}
          className="input-premium input-sibling"
        />
        <label>Enter Length (m)</label>
      </div>
      
      {/* Width Input */}
      <div className="input-floating-label">
        <Input 
          type="number"
          placeholder=" "
          value={width}
          onChange={(e) => setWidth(e.target.value)}
          className="input-premium input-sibling"
        />
        <label>Enter Width (m)</label>
      </div>
    </div>
    
    {/* Calculate Button */}
    <Button 
      onClick={handleCalculate}
      className="button-magnetic button-ripple button-premium mt-4"
    >
      Calculate Area
    </Button>
    
    {/* Result Display */}
    {area && (
      <div className="mt-4 count-up">
        <strong>Total Area:</strong> {area} m²
      </div>
    )}
  </CardContent>
</Card>
```

### Enhanced Table with Premium Interactions

```tsx
<Table className="scroll-smooth-premium">
  <thead className="sticky-header-premium sticky top-0">
    <tr>
      <th>Floor</th>
      <th>Area</th>
      <th>Renter</th>
    </tr>
  </thead>
  <tbody>
    {floors.map((floor) => (
      <tr key={floor.id} className="table-row-premium">
        <td>{floor.number}</td>
        <td 
          contentEditable 
          className="table-cell-editable"
        >
          {floor.area}
        </td>
        <td>{floor.renter}</td>
      </tr>
    ))}
  </tbody>
</Table>
```

### Validation Example

```tsx
const [value, setValue] = useState('');
const [hasError, setHasError] = useState(false);
const [isSuccess, setIsSuccess] = useState(false);

<Input
  value={value}
  onChange={(e) => {
    setValue(e.target.value);
    validate(e.target.value);
  }}
  className={
    hasError ? "validation-error" :
    isSuccess ? "validation-success" :
    "input-premium"
  }
/>
```

---

## 🎯 Premium Timing Reference

| Interaction Type | Duration | Easing Function |
|-----------------|----------|-----------------|
| Input Focus | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Button Hover | 400ms | `cubic-bezier(0.2, 0, 0, 1)` |
| Button Active | 150ms | `ease-in` |
| Section Fade | 300ms | `cubic-bezier(0.2, 0, 0, 1)` |
| Validation | 400ms | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Progress Bar | 600ms | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| Ripple | 600ms | Linear |
| Modal Fade | 300ms | `cubic-bezier(0.4, 0, 0.2, 1)` |

---

## ♿ Accessibility Note

All animations automatically respect `prefers-reduced-motion` preference:

```css
@media (prefers-reduced-motion: reduce) {
  /* All animations reduced to near-instant */
}
```

Users who prefer reduced motion will see instant state changes instead of animations.

---

## 🚀 Performance Considerations

All animations use:
- **transform** and **opacity** (GPU-accelerated)
- **will-change** on interactive elements
- Debounced rapid interactions
- 60fps target

---

## 📝 Quick Class Reference

### Inputs
- `.input-floating-label` - Floating label container
- `.input-premium` - Premium focus effect
- `.input-focus-glow` - Soft glow on focus

### Buttons
- `.button-magnetic` - Magnetic hover lift
- `.button-ripple` - Click ripple effect
- `.button-premium` - Complete premium button
- `.button-success-state` - Success animation

### Sections
- `.section-stagger` - Staggered entrance
- `.section-focus-glow` - Glow on focus
- `.card-premium` - Card lift effect

### Tables
- `.table-row-premium` - Premium row hover
- `.table-cell-editable` - Editable cell focus

### Validation
- `.validation-success` - Success pulse
- `.validation-error` - Error shake

### Loading
- `.loading-shimmer` - Shimmer effect
- `.content-layout` - Layout load sequence

### Misc
- `.icon-rotate-hover` - Icon rotation
- `.scroll-smooth-premium` - Smooth scroll
- `.dropdown-premium` - Dropdown slide

---

**Document Version:** 1.0  
**Last Updated:** November 2025  
**Design Philosophy:** "Invisible Excellence"
