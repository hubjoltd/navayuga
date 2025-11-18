# Navayuga Toolings Calculator App - Design Guidelines

## Design Approach

**Reference-Based + Modern Mobile App Patterns**
Drawing inspiration from modern calculator and productivity apps like Calculator++, WolframAlpha, and Linear's precision-focused UI, combined with industrial engineering aesthetic. The app prioritizes quick access to tools, clear numerical displays, and professional engineering credibility.

**Core Principles:**
- Engineering precision meets modern design
- Fast access to frequently-used calculators
- Clear numerical hierarchy and results emphasis
- Professional industrial aesthetic with modern polish

## Color System (User-Specified)

**Primary Palette:**
- Dark Blue (Primary): #0A1628, #1A2942, #2A3F5F for backgrounds and containers
- Orange (Accent): #FF6B35, #FF8C42 for CTAs, active states, and highlights
- Supporting: White (#FFFFFF) and light grays (#E5E7EB, #9CA3AF) for text and borders

**Application:**
- Background: Darkest blue (#0A1628)
- Cards/Containers: Mid-dark blue (#1A2942)
- Active/Selected states: Orange (#FF6B35)
- Text: White primary, gray secondary
- Input fields: Dark blue with orange focus rings

## Typography

**Font Stack:**
- Primary: Inter or Poppins (via Google Fonts CDN) - modern, technical clarity
- Monospace: JetBrains Mono for numerical displays and calculation results

**Hierarchy:**
- Calculator titles: 24px/32px, font-semibold
- Section headers: 18px/24px, font-semibold
- Input labels: 14px/20px, font-medium, gray text
- Results/Output: 28px/36px, font-bold, monospace, orange accent
- Body text: 16px/24px, font-normal
- Bottom nav labels: 12px/16px, font-medium

## Layout System

**Spacing Units:** Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 24 (as in p-2, m-4, gap-6, py-8, etc.)

**Container Structure:**
- App container: Full viewport height with bottom nav offset
- Content area: max-w-2xl centered with px-4 horizontal padding
- Calculator cards: Rounded-2xl containers with p-6 padding
- Input groups: mb-6 spacing between form groups
- Bottom navigation: Fixed height h-20 with safe area padding

**Responsive Grid:**
- Single column layout on mobile (primary target)
- Two-column option for tablet landscape views (calculator list)
- Maintain 16px/24px horizontal margins on all viewports

## Component Library

**Bottom Navigation Bar:**
- Fixed bottom position with backdrop blur
- 5 navigation items: Home, Calculators, Charts, Converter, More
- Icon + label combination (16px icons from Heroicons)
- Orange indicator bar above active item (h-1, rounded-t)
- Dark blue background (#1A2942) with subtle border-top

**Calculator Cards:**
- Dark blue background (#1A2942), rounded-2xl, shadow-lg
- Clear visual sections: Inputs (top), Calculate button (middle), Results (bottom)
- Generous internal padding (p-6)
- Subtle border (border-gray-700)

**Input Fields:**
- Dark background with lighter border
- Labels above inputs (text-sm, text-gray-400)
- Select dropdowns and number inputs styled consistently
- Orange focus rings (ring-2 ring-orange-500)
- Clear icons for input clearing (right-aligned)

**Buttons:**
- Primary CTA: Orange background, white text, rounded-xl, py-3 px-6, font-semibold
- Calculate buttons: Full-width, prominent, with subtle icon (calculator or arrow)
- Secondary buttons: Dark blue with orange border
- Disabled state: Reduced opacity (opacity-50)

**Results Display:**
- Prominent card section with subtle background differentiation
- Large monospace numbers in orange
- Unit labels in smaller gray text
- Multiple result rows with label-value pairs
- Optional copy-to-clipboard icon next to values

**Charts/Tables:**
- Material reference charts in collapsible accordions
- Striped table rows (alternating dark blue shades)
- Sticky headers for long tables
- Orange highlight for current selection
- Drill & tap size chart with search/filter functionality

**Icons:**
Use Heroicons (outline style) via CDN for:
- Navigation icons (calculator, chart, beaker, arrows, menu)
- Input accessories (x-mark for clear, magnifying-glass for search)
- Action indicators (clipboard, check-circle for success)

## Navigation & User Flow

**Home Screen:**
- App branding/logo at top
- Quick access grid showing all 6 calculators as cards (2 columns)
- Each card displays calculator icon, name, and brief description
- Recent calculations section (if used before)

**Calculator Screens:**
- Header with calculator name and back/home navigation
- Scrollable input section
- Sticky calculate button
- Results section appears after calculation
- Related charts/reference data in collapsible sections below results

**Screen Transitions:**
Smooth slide transitions between calculator screens (slide-in from right, slide-out to left)

## Animations

**Strategic Animation Usage:**
- Bottom nav: Smooth icon scale + color transition on tap (scale-110, 200ms)
- Active indicator: Smooth slide animation when switching tabs
- Calculate button: Subtle pulse effect on press, loading spinner during calculation
- Results appear: Fade-in + slide-up animation (300ms ease-out)
- Number counters: Brief count-up animation for result values
- Card taps: Scale down slightly on press (scale-95)

**Performance:**
- Use CSS transforms (translate, scale) over position changes
- Limit animations to user interactions, not continuous loops
- Disable animations on low-end devices (prefers-reduced-motion)

## Special Features

**Material Selection Dropdown:**
- Searchable dropdown with common materials
- Grouped by category (Steel, Aluminum, Plastics, etc.)
- Material properties shown on selection (hardness range, typical speeds)

**Unit Toggles:**
- Prominent metric/imperial toggle switches
- Orange active state, gray inactive
- Persists selection across calculators

**Calculation History:**
- Subtle history icon in calculator headers
- Slide-out panel showing recent calculations
- Tap to restore previous inputs

## Images

**App Icon/Logo:**
- Industrial engineering aesthetic combined with modern minimalism
- Orange and dark blue color scheme
- Placement: Top of home screen and app icon

**No Hero Image Required** - This is a utility app focused on tools and functionality, not marketing content.