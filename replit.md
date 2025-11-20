# Navayuga Toolings - Professional Tool Calculator App

## Overview
A professional offline tool engineering calculator application designed for machinists, engineers, and manufacturing professionals. Features a modern dark blue and orange themed UI with smooth animations and comprehensive calculation tools.

## Purpose
Provide instant, accurate calculations for common machining operations without requiring internet connectivity or user registration. All calculations are performed locally on the device with no data collection.

## Current State
**Phase:** Frontend Complete
**Status:** Active Development
- ✅ Design system implemented with dark blue (#0A1628, #1A2942) and orange (#FF6B35, #FF8C42) theme
- ✅ All 6 calculator pages built with beautiful UI and animations
- ✅ Bottom navigation system implemented
- ✅ Responsive design and smooth transitions
- ⏳ Backend calculation utilities pending
- ⏳ Integration and testing pending

## Features

### 1. Cutting Speed Calculator
- Calculate spindle RPM based on material type and tool diameter
- Material database with 16 common materials
- Metric and imperial unit support
- Surface speed calculations
- Material hardness reference

### 2. Feed Rate Calculator
- Calculate optimal feed rates
- Support for 1-8 flutes
- Chip load inputs
- Safe and optimal feed rate recommendations
- Material-specific calculations

### 3. Tool Diameter vs RPM Calculator
- Accurate spindle RPM calculations for CNC, VMC, and drilling
- Metric and imperial units
- Safe RPM range suggestions
- Formula reference included

### 4. Material Removal Rate (MRR) Calculator
- Calculate material removal rates
- Depth and width of cut inputs
- Feed rate integration
- Machining time estimates
- Comprehensive educational content

### 5. Drill & Tap Size Chart
- Complete metric thread chart (M3 to M24)
- Imperial UNC/UNF sizes (1/4" to 3/4")
- Searchable tables
- Tap drill sizes with decimal equivalents
- Quick reference for common threads

### 6. Hardness Converter
- Convert between hardness scales:
  - Rockwell C (HRC)
  - Rockwell B (HRB)
  - Brinell (HB)
  - Vickers (HV)
  - Tensile Strength (MPa)
- Educational content about each scale
- Approximate conversion formulas

## Architecture

### Tech Stack
- **Frontend:** React 18 + TypeScript + Vite
- **Routing:** Wouter (lightweight routing)
- **UI Framework:** Shadcn UI + Tailwind CSS
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod validation
- **Icons:** Lucide React
- **Backend:** Express.js (minimal, serving static files)
- **Storage:** In-memory (calculations are stateless)

### Project Structure
```
client/
  src/
    components/
      BottomNav.tsx          # Bottom navigation bar with animations
      CalculatorCard.tsx     # Reusable calculator card for home grid
      CalculatorLayout.tsx   # Standard layout wrapper for calculator pages
      ResultCard.tsx         # Results display with copy functionality
      ui/                    # Shadcn UI components
    pages/
      Home.tsx              # Landing page with calculator grid
      CuttingSpeed.tsx      # Cutting speed calculator
      FeedRate.tsx          # Feed rate calculator
      ToolRPM.tsx           # Tool diameter vs RPM calculator
      MRR.tsx               # Material removal rate calculator
      DrillTap.tsx          # Drill & tap size chart
      Hardness.tsx          # Hardness converter
      More.tsx              # About/info page
      Privacy.tsx           # Privacy policy page
    App.tsx               # Main app with routing
    index.css             # Global styles and design tokens
    lib/
      calculations.ts       # Calculation utility functions
      queryClient.ts        # React Query configuration
  public/
    favicon.png             # App favicon
    google7d8971bafbdecb3b.html  # Google domain verification file
shared/
  schema.ts               # TypeScript types and material data
server/
  index.ts              # Express server
  routes.ts             # API routes (minimal for this app)
  storage.ts            # Storage interface (unused for calculations)
```

## Design System

### Colors
- **Primary (Orange):** hsl(15, 100%, 61%) - #FF6B35
- **Background (Dark Blue):** hsl(212, 62%, 10%) - #0A1628
- **Card:** hsl(212, 43%, 19%) - #1A2942
- **Muted:** hsl(212, 25%, 22%)
- **Foreground:** hsl(0, 0%, 98%) - White text

### Typography
- **Sans:** Inter, Poppins
- **Mono:** JetBrains Mono (for numerical displays)
- **Heading:** Bold, large sizes (32px+)
- **Results:** Font-mono, 28px, orange accent
- **Labels:** 14px, medium weight, muted

### Spacing
- Consistent use of Tailwind spacing: 2, 4, 6, 8, 12, 16, 24
- Card padding: p-6
- Section gaps: gap-4 to gap-6

### Animations
- Framer Motion for smooth transitions
- Scale effects on tap (0.9-1.02x)
- Slide-in page transitions (y: 20px)
- Bottom nav active indicator with layoutId
- Fade-in results display

### Components
- Bottom navigation: Fixed at bottom, 5 items, smooth animations
- Calculator cards: Dark blue background, rounded-2xl, hover effects
- Input fields: Dark background, orange focus rings
- Results display: Large mono numbers, copy functionality
- Buttons: Orange primary, full-width on calculators

## User Flow
1. **Home:** Grid of 6 calculator cards
2. **Select Calculator:** Tap card to navigate
3. **Input Data:** Fill form fields with validation
4. **Calculate:** Tap calculate button
5. **View Results:** Animated results card appears
6. **Copy Values:** Copy individual results to clipboard
7. **Navigate:** Bottom nav for quick access

## Data & Calculations

### Material Database
16 materials with cutting speed ranges, hardness values, and recommended speeds:
- Steels (low/medium/high carbon, stainless, tool)
- Aluminum (soft/hard)
- Brass, Bronze, Copper
- Cast Iron (gray/ductile)
- Titanium
- Plastics (soft/hard)

### Drill Sizes
- 11 metric thread sizes (M3-M24)
- 10 imperial sizes (1/4"-3/4" UNC/UNF)
- Tap drill sizes with decimal equivalents

### Calculation Formulas
- **Cutting Speed:** RPM = (Speed × 1000) ÷ (π × Diameter)
- **Feed Rate:** Feed = RPM × Chip Load × Flutes
- **MRR:** MRR = Depth × Width × Feed ÷ 1000
- **Hardness:** Approximate conversion tables between scales

## Privacy & Security
- No user registration or login
- No data collection or analytics
- No internet connection required
- All calculations performed client-side
- No data transmission to servers

## Development Notes
- Dark mode only (no toggle needed per design)
- Fully responsive design
- Optimized for mobile-first
- Safe-area padding for notched devices
- PWA-ready architecture
- Offline-first approach

## Recent Changes
- 2025-11-20: Added Privacy Policy page at /privacy
- 2025-11-20: Added Google domain verification file (google7d8971bafbdecb3b.html)
- 2025-11-20: Updated More page with link to Privacy Policy
- 2025-11-18: Initial implementation of all 6 calculators
- 2025-11-18: Design system with dark blue/orange theme
- 2025-11-18: Bottom navigation with smooth animations
- 2025-11-18: Material database and drill size reference data

## Next Steps
1. Implement calculation utility functions
2. Add unit conversion helpers
3. Test all calculations for accuracy
4. Add end-to-end testing
5. Performance optimization
6. PWA manifest and service worker
