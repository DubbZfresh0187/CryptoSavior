# BugReaper SUPREME X OMEGA - Design Guidelines

## Design Approach: Hybrid System (Material Design + Custom Cybersecurity Aesthetic)

**Rationale**: This platform combines utility-focused dashboards with gamified experiences. We'll use Material Design principles for data-heavy sections while applying a custom cybersecurity-inspired aesthetic for visual impact.

**Core Design Principles**:
- Precision & Clarity: Data must be immediately scannable
- Technical Authority: Convey expertise and reliability
- Dynamic Energy: Reflect real-time AI operations
- Dark-First: Cybersecurity aesthetic with high contrast

---

## Color Palette

### Dark Mode (Primary Theme)
**Background Layers**:
- Base: 222 20% 8%
- Surface: 222 18% 12%
- Elevated: 222 16% 16%

**Brand Colors**:
- Primary (Cyber Blue): 210 100% 55%
- Primary Hover: 210 100% 65%
- Success (Profit Green): 142 76% 45%
- Danger (Alert Red): 0 84% 60%
- Warning (Analysis Orange): 35 100% 55%

**Accent Colors**:
- AI Purple: 270 80% 60%
- Blockchain Cyan: 180 80% 50%
- Trading Gold: 45 90% 55%

**Text Colors**:
- Primary: 0 0% 98%
- Secondary: 0 0% 70%
- Muted: 0 0% 50%

### Light Mode (Secondary)
- Use only for specific report generation or document views
- Invert with subtle blue tinting for brand consistency

---

## Typography

**Font Stack**:
- Primary: 'Inter', system-ui, sans-serif (via Google Fonts)
- Monospace: 'JetBrains Mono', 'Fira Code', monospace (for code/data)

**Scale & Usage**:
- Hero/Display: text-5xl md:text-6xl font-bold (56-72px)
- Section Headers: text-3xl md:text-4xl font-semibold (36-48px)
- Dashboard Titles: text-2xl font-semibold (24px)
- Body: text-base leading-relaxed (16px)
- Captions/Labels: text-sm text-secondary (14px)
- Mono Data: font-mono text-sm (14px)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16, 20, 24**

**Container Strategy**:
- Dashboard Content: max-w-7xl mx-auto px-4 md:px-8
- Data Tables: Full width with max-w-screen-2xl
- Modal Content: max-w-4xl
- Forms: max-w-2xl

**Grid Patterns**:
- Stats Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Feature Dashboards: grid-cols-1 lg:grid-cols-3 (2/3 split for main/sidebar)
- Battle Arena: Full width grid-cols-1 with responsive breakpoints

---

## Component Library

### Navigation
- **Top Nav Bar**: Sticky dark surface with glassmorphic blur effect
  - Logo left, primary actions center, user/notifications right
  - Height: h-16
  - Border: border-b border-white/10
  
- **Sidebar** (Dashboard sections):
  - Width: w-64 collapsible to w-16 on mobile
  - Icons: Heroicons with 20x20 size
  - Active state: bg-primary/10 border-l-4 border-primary

### Cards & Surfaces
- **Dashboard Cards**:
  - Background: bg-surface rounded-lg
  - Border: border border-white/10
  - Padding: p-6
  - Hover: hover:border-primary/50 transition-colors
  
- **Data Cards** (Stats):
  - Compact padding: p-4
  - Icon + Label + Value vertical layout
  - Trend indicators with color-coded arrows

### Buttons & Actions
- **Primary CTA**: bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-lg font-medium
- **Secondary**: border border-primary text-primary hover:bg-primary/10 px-6 py-3 rounded-lg
- **Ghost**: text-primary hover:bg-primary/10 px-4 py-2 rounded
- **Danger**: bg-danger hover:bg-danger/90 text-white

### Forms & Inputs
- **Input Fields**:
  - Dark: bg-surface border border-white/20 rounded-lg px-4 py-3
  - Focus: border-primary ring-2 ring-primary/20
  - Text: text-white placeholder-white/40
  
- **Select Dropdowns**: Match input styling with chevron-down icon
- **Checkboxes**: Accent color primary with rounded-sm

### Data Display
- **Tables**:
  - Header: bg-surface/50 text-secondary uppercase text-xs font-semibold
  - Rows: border-b border-white/5 hover:bg-white/5
  - Alternating: even:bg-white/5 for dense data
  - Mono font for numerical data columns
  
- **Charts** (using Chart.js):
  - Line charts: Primary color with gradient fill
  - Bar charts: Success/Danger color coding
  - Grid lines: white/10 opacity
  - Tooltips: Dark surface with border

### Status & Feedback
- **Badges**:
  - Success: bg-success/20 text-success border border-success/30 rounded-full px-3 py-1 text-xs
  - Warning: bg-warning/20 text-warning
  - Error: bg-danger/20 text-danger
  - Info: bg-primary/20 text-primary

- **Toast Notifications**: Fixed top-right, max-w-md, auto-dismiss 5s
- **Loading States**: Skeleton screens with shimmer animation

### Modals & Overlays
- **Modal Backdrop**: bg-black/70 backdrop-blur-sm
- **Modal Content**: bg-elevated rounded-xl shadow-2xl max-w-2xl
- **Close Button**: Absolute top-right with hover:bg-white/10

---

## Interactive Elements

### Real-Time Features
- **Live Status Indicators**:
  - Pulsing dot animation for active systems
  - Colors: success (operational), warning (degraded), danger (error)
  
- **WebSocket Updates**:
  - Subtle flash animation on data change
  - Progressive number counters for metrics

### Gamification (Battle Arena)
- **Warrior Cards**: 3D-style borders with rank badges
- **Battle Animations**: Minimal pulse/glow effects on attack
- **Leaderboard**: Gradient rankings with profile avatars

### AI Assistant (Floating)
- **Position**: Fixed bottom-right
- **Trigger**: Cyber blue floating action button with AI icon
- **Chat Panel**: Slides up, max-h-96 overflow-auto
- **Messages**: Alternating user/AI with avatars
- **Input**: Fixed bottom with bg-surface

---

## Images & Media

### Hero Section (Landing/Dashboard)
**Hero Image**: Full-width abstract cybersecurity visualization
- Suggest: Futuristic network nodes, data streams, or circuit board aesthetic
- Treatment: Gradient overlay (from base to transparent) for text readability
- Height: min-h-screen lg:h-[85vh]

### Dashboard Visualizations
- **Trading Charts**: Real-time candlestick/line charts with volume bars
- **Wallet Icons**: Use crypto library icons (Bitcoin, Ethereum, etc.)
- **Bug Bounty Logos**: Platform logos (HackerOne, Bugcrowd) where applicable

### Background Patterns
- Subtle grid pattern on base background
- Radial gradient accents behind key sections
- Noise texture overlay at 3% opacity for depth

---

## Responsive Behavior

**Breakpoints**:
- Mobile: < 768px (Stack all multi-column layouts)
- Tablet: 768px-1024px (2-column max)
- Desktop: > 1024px (Full layouts)

**Mobile Optimizations**:
- Collapsible sidebar to hamburger menu
- Horizontal scroll for data tables
- Bottom navigation for primary actions
- Simplified chart legends

---

## Accessibility
- WCAG AAA contrast ratios for all text
- Focus indicators: ring-2 ring-primary/50 on interactive elements
- ARIA labels for icon-only buttons
- Keyboard navigation for all modals and dropdowns
- Screen reader announcements for live updates

---

## Performance Considerations
- Lazy load dashboard components below fold
- Virtual scrolling for long data tables (React Window)
- Debounced search inputs (300ms)
- Optimistic UI updates for trading actions
- Cache static crypto icons