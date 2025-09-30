# Design Guidelines: Foodiverse Collection Management Dashboard

## Design Approach
**Selected System**: Material Design with utility-focused adaptations
**Rationale**: Information-dense dashboard requiring clear data presentation, form interactions, and embedded Power BI reports. Material Design provides strong visual hierarchy for data-heavy applications while maintaining mobile responsiveness.

## Core Design Principles
1. **Data Clarity First**: Prioritize readability of schedules, vacancies, and reports
2. **Touch-Optimized**: All interactive elements sized for mobile use (min 44px touch targets)
3. **Progressive Disclosure**: Show critical information upfront, details on demand
4. **Status Communication**: Clear visual feedback for booking states and issue reports

## Color Palette

**Light Mode:**
- Primary: 220 85% 45% (Blue - trust, organization)
- Primary Hover: 220 85% 35%
- Secondary: 142 70% 45% (Green - success, availability)
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Border: 220 15% 88%
- Text Primary: 220 15% 20%
- Text Secondary: 220 10% 45%
- Error: 0 70% 50% (for issues/problems)
- Warning: 38 92% 50% (for limited availability)

**Dark Mode:**
- Primary: 220 85% 60%
- Primary Hover: 220 85% 70%
- Secondary: 142 60% 55%
- Background: 220 15% 10%
- Surface: 220 12% 14%
- Border: 220 10% 22%
- Text Primary: 0 0% 95%
- Text Secondary: 220 8% 65%

## Typography
**Font Stack**: Inter (Google Fonts) for clean, modern readability
- Headings: 600-700 weight, tracking tight
- Body: 400 weight, line-height 1.6 for readability
- Data/Numbers: 500 weight, tabular-nums for alignment
- Mobile scaling: base 16px, scale down to 14px for data tables

**Hierarchy:**
- Page Titles: text-2xl md:text-3xl font-bold
- Section Headers: text-lg md:text-xl font-semibold
- Card Titles: text-base font-medium
- Body Text: text-sm md:text-base
- Labels/Meta: text-xs md:text-sm text-secondary

## Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8 for consistency
- Component padding: p-4 md:p-6
- Card spacing: gap-4 md:gap-6
- Section spacing: space-y-6 md:space-y-8
- Form field gaps: space-y-4

**Container Strategy:**
- Mobile: Full width with px-4 padding
- Desktop: max-w-7xl mx-auto with px-6 lg:px-8
- Dashboard grid: Single column mobile, 2-column tablet (md:), 3-column desktop (lg:) for cards

## Component Library

### Navigation
**Mobile-First Bottom Navigation** (fixed on mobile):
- Dashboard icon + label
- Schedule icon + label  
- Appointments icon + label
- Report Issue icon + label
Use bottom-0 fixed bar on mobile, transforms to left sidebar on md: breakpoint

### Dashboard Cards
**Elevated Cards with Metrics:**
- Shadow: shadow-sm hover:shadow-md transition
- Border radius: rounded-lg
- Padding: p-4 md:p-6
- Structure: Icon + Label + Large Number/Status + Subtitle

**Vacancy Overview Card:**
Display Power BI embedded iframe with proper aspect ratio (16:9) and loading state

### Forms (Appointments & Issue Reporting)
**Material-Style Inputs:**
- Floating labels on focus
- Border: 1px with focus ring (ring-2 ring-primary)
- Rounded: rounded-md
- Full width on mobile, max-w-md on desktop
- Error states with text-error and border-error
- Success feedback with checkmark animation

**Booking Form Structure:**
- Date picker (calendar UI)
- Time slot selection (grid of available times)
- Coordinator selection (dropdown with avatars)
- Notes textarea
- Submit button: Full width mobile, auto width desktop

**Issue Report Form:**
- Category dropdown (collection type)
- Issue description textarea (min-h-32)
- Optional photo upload
- Location/address confirmation
- Urgency radio buttons

### Data Tables (Schedule View)
**Mobile Card Layout / Desktop Table:**
- Mobile: Stack as cards with key info
- Desktop: Traditional table with sortable columns
- Row hover states
- Status badges (available/booked/unavailable)
- Alternating row backgrounds for readability

### Status Indicators
**Badges for Collection Status:**
- Available: bg-green-100 text-green-800 (dark: bg-green-900/30 text-green-400)
- Limited: bg-yellow-100 text-yellow-800
- Booked: bg-blue-100 text-blue-800
- Unavailable: bg-gray-100 text-gray-800
- Rounded: rounded-full, padding: px-3 py-1

### Authentication Flow
**Foodiverse OAuth Integration:**
- Centered login card with logo
- "Sign in with Foodiverse" prominent button
- Brief explanation of data access
- Loading state during OAuth handshake

## Mobile Responsiveness
- Touch targets minimum 44px height
- Bottom navigation fixed on mobile
- Forms stack vertically on mobile
- Power BI embed scales with aspect-ratio
- Swipeable tabs for section navigation on mobile
- Pull-to-refresh on dashboard

## Accessibility
- ARIA labels for all interactive elements
- Keyboard navigation support
- Focus visible states (ring-2 ring-offset-2)
- Color contrast WCAG AA compliant
- Screen reader announcements for booking confirmations

## Images
No hero images required for this utility dashboard. Icon library: Heroicons (outline for navigation, solid for status indicators) via CDN.