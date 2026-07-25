# ReGenX Dashboard Documentation

## Overview
The ReGenX Dashboard is a comprehensive multi-page user interface that appears after login, providing users with complete control over their resource management, billing, and marketplace activities.

## Dashboard Pages

### 1️⃣ Main Dashboard Overview (`/components/DashboardOverview.tsx`)

**Features:**
- **Personalized Greeting**: "Welcome back, [User Name]!"
- **ReGenCredits Card**: 
  - Total earned credits with glowing animation
  - Redeemable credits display
  - Monthly breakdown
  - Animated glow effects

- **Resource Summary Cards** (4 cards):
  - 💧 **Water Usage**: Current consumption, trend indicator, mini sparkline
  - ⚡ **Electricity**: Generated vs used with visual indicators
  - 🔥 **Heat**: Recovered energy metrics
  - ♻️ **Waste**: Recycled/processed amounts
  - Each card shows: current value, unit, trend (up/down), % change, mini chart

- **Interactive Charts**:
  - Water usage trend (Area chart)
  - Electricity generated vs used (Line chart)
  - 6-month historical data

- **Quick Stats Section**:
  - Total savings (₹)
  - Resources shared across buildings
  - CO₂ reduction impact

**Animations:**
- Smooth fade-in on load
- Hover scale effects on cards
- Pulsing glow on ReGenCredits card
- Floating background shapes

---

### 2️⃣ Bills & Payments Page (`/components/BillsPage.tsx`)

**Features:**
- **Monthly Summary Cards**:
  - Total due this month (red gradient)
  - Paid this month (green gradient)
  - Total monthly amount (yellow gradient)
  - Animated glow effects

- **Bills Display**:
  - Card format for each resource type
  - Shows: resource type, units consumed, cost, payment status
  - Status badges: "Paid" (green) or "Pending" (amber)
  - Action buttons:
    - "Pay Now" for pending bills (glowing hover effect)
    - "Download Receipt" for paid bills

- **Usage vs Cost Chart**:
  - Bar chart showing last 6 months
  - Dual bars: usage (blue) and cost (amber)
  - Export report button

- **Payment Methods Section**:
  - Credit/Debit Card
  - UPI / Net Banking
  - ReGenCredits redemption

**Bill Card Details:**
- Resource icon with gradient background
- Date of bill
- Units consumed
- Total cost in ₹
- Interactive pay/download buttons

---

### 3️⃣ Resource Marketplace & Mini-Map Page (`/components/MarketplacePage.tsx`)

**Features:**
- **Stats Overview**:
  - ReGenCredits earned from marketplace
  - Total transactions count
  - Nearby sources count

- **Interactive Mini-Map**:
  - Google Maps style placeholder
  - Animated resource pins for each location
  - Color-coded by resource type
  - Pulsing animation on pins
  - Hover tooltips showing:
    - Source name
    - Units available
    - Distance
    - Price per unit
    - Buy/Sell option

- **Resource Cards Sidebar**:
  - Scrollable list of available resources
  - Each card shows:
    - Resource type with icon
    - Source building name
    - Distance from user
    - Available units
    - Price per unit
    - Buy/Sell badge
    - Action button (Buy Now / Sell Now)

- **ReGenCredits Impact Section**:
  - Credits from sales
  - Credits from purchases
  - Bonus credits
  - Total impact this month

- **Floating Action Button**:
  - "Locate Nearby Resources" with navigation icon
  - Prominent yellow-to-amber gradient

**Map Features:**
- 6 resource locations displayed
- Dynamic pin placement
- Grid pattern background
- Tooltip on hover with full details
- Click to select resource

---

### 4️⃣ Settings Page (`/components/SettingsPage.tsx`)

**Features:**
- **Profile Information**:
  - Full name input
  - Email address
  - Phone number
  - Update profile button

- **Notification Settings**:
  - Bill reminders toggle
  - Marketplace updates toggle
  - ReGenCredits alerts toggle
  - Email notifications toggle

- **Security**:
  - Change password form
  - Current password field
  - New password field

- **Data & Privacy**:
  - Data sharing toggle
  - Anonymous analytics toggle
  - Delete account button

- **Payment Methods**:
  - Add payment method button

- **Preferences**:
  - Language selector (English, Hindi, Spanish)
  - Currency selector (₹ INR, $ USD, € EUR)

---

## Dashboard Layout (`/components/DashboardLayout.tsx`)

**Sidebar Navigation:**
- **Fixed left sidebar** (72 units wide)
- **Sections**:
  1. Logo header with ReGenX branding
  2. User profile card with avatar initial
  3. Navigation menu:
     - Overview (LayoutDashboard icon)
     - Bills & Payments (CreditCard icon)
     - Marketplace (ShoppingCart icon)
     - Settings (Settings icon)
  4. Logout button at bottom

**Navigation Features:**
- Active page highlighted with yellow-to-amber gradient
- Hover effects with scale and slide animations
- Icons from lucide-react
- Glassmorphism effect with backdrop-blur

**Main Content Area:**
- Responsive padding
- Full-width content display
- Floating background animations

---

## Design System

### Color Palette
- **Primary Gradient**: Yellow-500 to Amber-500
- **Accent**: Blue-400 to Blue-600
- **Background**: White via Yellow-50 to Amber-50
- **Text**: Slate-700, Slate-800, Slate-600
- **Borders**: Amber-200, Amber-300
- **Status Colors**:
  - Green: Paid/Success
  - Red/Orange: Pending/Due
  - Blue: Information
  - Purple: Premium features

### Typography
- Headers: Gradient text (yellow to blue)
- Body: Slate colors
- Numbers: Emphasized sizing
- Default font weights from globals.css

### Components Used
- **ShadCN UI**: Card, Button, Input, Label, Switch, Badge
- **Recharts**: LineChart, AreaChart, BarChart
- **Motion**: Framer Motion for all animations
- **Lucide React**: All icons

### Animation Patterns
1. **Page Load**: Fade-in with upward motion (0.6s)
2. **Cards**: Staggered appearance with delays
3. **Hover**: Scale 1.05, subtle lift with shadow
4. **Glow Effects**: Pulsing opacity and scale
5. **Background**: Floating shapes with slow motion

### Glassmorphism
- `bg-white/80 backdrop-blur-xl`
- `border border-amber-200`
- `shadow-xl`

---

## Navigation Flow

```
Login Page → Dashboard Overview (default)
             ├── Bills & Payments (sidebar)
             ├── Marketplace (sidebar)
             ├── Settings (sidebar)
             └── Logout → Home Page
```

---

## Data Placeholders (Firebase Integration Ready)

### User Data
- `userName`: User's display name
- `userEmail`: Email address
- `userPhone`: Phone number
- `userAvatar`: Profile picture

### Resource Data
- `waterUsage`: Current water consumption
- `electricityUsage`: Generated and consumed
- `heatUsage`: Heat energy metrics
- `wasteProcessed`: Waste recycling data

### Billing Data
```typescript
{
  id: number,
  resource: string,
  units: number,
  cost: number,
  status: 'paid' | 'pending',
  date: string
}
```

### Marketplace Data
```typescript
{
  id: number,
  resource: string,
  available: number,
  unit: string,
  distance: number,
  price: number,
  source: string,
  type: 'buy' | 'sell',
  lat: number,
  lng: number
}
```

### ReGenCredits
- `totalCredits`: Accumulated credits
- `redeemableCredits`: Available for use
- `monthlyEarnings`: Credits earned this month
- `lastTransaction`: Most recent credit transaction

---

## Responsive Design
- **Desktop**: Full sidebar + content
- **Tablet**: Collapsible sidebar
- **Mobile**: Bottom navigation (future enhancement)

---

## Future Enhancements
1. **Google Maps Integration**: Replace placeholder with live map
2. **Real-time Data**: WebSocket connections for live updates
3. **Notifications Center**: In-app notification panel
4. **Transaction History**: Detailed transaction logs
5. **Analytics Dashboard**: Advanced metrics and insights
6. **Mobile App**: React Native version
7. **Dark Mode**: Theme toggle
8. **Multi-language**: i18n integration

---

## Testing the Dashboard

1. **Access Dashboard**: 
   - Go to Login page
   - Enter any email/password
   - Click "Sign In"
   - Redirects to Dashboard Overview

2. **Navigate Pages**:
   - Click sidebar items to switch pages
   - All transitions are smooth

3. **Logout**:
   - Click "Logout" in sidebar
   - Returns to Home page

---

## File Structure

```
/components
  ├── DashboardLayout.tsx       # Main layout with sidebar
  ├── DashboardOverview.tsx     # Overview page
  ├── BillsPage.tsx            # Bills & Payments
  ├── MarketplacePage.tsx      # Marketplace with map
  └── SettingsPage.tsx         # Settings & preferences
```

---

## Styling Guidelines

### Consistency Rules
1. All cards use: `bg-white/80 backdrop-blur-xl border-amber-200 shadow-xl`
2. Primary buttons: `bg-gradient-to-r from-yellow-500 to-amber-500`
3. Icons: Always in gradient-colored circles
4. Spacing: Consistent 8-unit spacing (p-8, gap-6, etc.)
5. Hover effects: `scale: 1.05` with 0.3s transition
6. Gradient text: `bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent`

---

## Performance Notes
- **Lazy Loading**: Charts load on demand
- **Memoization**: Heavy components use React.memo
- **Animation**: GPU-accelerated transforms only
- **Images**: Optimized asset imports

---

## Accessibility
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus states on all buttons
- Semantic HTML structure
- Color contrast ratios meet WCAG AA

---

## Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## Version
Dashboard v1.0.0 - Initial Release
Last Updated: October 2025
