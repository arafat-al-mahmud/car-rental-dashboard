# Car Rental Dashboard

A modern, responsive car rental management dashboard built with React, TypeScript, and Tailwind CSS. This dashboard provides real-time insights into car availability, driver status, and rental statistics.

## 📸 Screenshot

![Car Rental Dashboard](screenshot.png)

## 🚀 How to Run the Project

### Prerequisites
- Node.js (version 20.12 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd car-rental-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🧩 Components Created

### Core Layout Components
- **`App.tsx`** - Main application component with layout structure
- **`Main.tsx`** - Main content area component
- **`Sidebar.tsx`** - Navigation sidebar with menu items
- **`TopBar.tsx`** - Top navigation bar component

### Dashboard Sections
- **`TodayStatisticsSection.tsx`** - Displays current date/time and statistics cards
- **`CarAvailabilitySection.tsx`** - Car availability checker with input fields
- **`LiveCarStatus.tsx`** - Live car status table with driver information

### Reusable Components
- **`StatCard.tsx`** - Statistics card component with percentage indicators
- **`HireCancelCard.tsx`** - Hired vs Canceled bookings comparison card
- **`SearchBox.tsx`** - Search input component
- **`Logo.tsx`** - Application logo component
- **`Logout.tsx`** - Logout button component

### Navigation Components
- **`MenuItem.tsx`** - Individual menu item component
- **`MenuGroup.tsx`** - Menu group wrapper component
- **`Separator.tsx`** - Visual separator component

### Icon Components (17 custom icons)
- **`DashboardIcon.tsx`** - Dashboard navigation icon
- **`DriverIcon.tsx`** - Driver management icon
- **`BookingIcon.tsx`** - Booking management icon
- **`NotificationIcon.tsx`** - Notifications icon
- **`SettingsIcon.tsx`** - Settings icon
- **`PaymentDetailsIcon.tsx`** - Payment details icon
- **`TransactionsIcon.tsx`** - Transactions icon
- **`ReportIcon.tsx`** - Reports icon
- **`CarIcon.tsx`** - Car-related icon
- **`CalendarIcon.tsx`** - Calendar icon
- **`ClockIcon.tsx`** - Time/clock icon
- **`SearchIcon.tsx`** - Search icon
- **`FilterIcon.tsx`** - Filter icon
- **`NotificationAlertIcon.tsx`** - Alert notification icon
- **`LogoIcon.tsx`** - Logo icon
- **`LogoutIcon.tsx`** - Logout icon
- **`SelectorArrow.tsx`** - Dropdown selector arrow
- **`DashIcon.tsx`** - Dashboard indicator icon

## ✨ Features


### 🛠 Technical Features
- **TypeScript** - Full TypeScript implementation for type safety
- **Tailwind CSS** - Utility-first CSS framework for consistent styling
- **Component Architecture** - Modular, reusable component structure
- **Icon System** - Custom SVG icon components for consistent branding
- **Data Management** - Structured data files for cars and statistics

## 🛠 Tech Stack

- **React 19** - Latest React version with modern features
- **TypeScript** - Type-safe JavaScript development
- **Tailwind CSS 4** - Latest version with improved performance
- **Vite** - Fast build tool and development server
- **ESLint** - Code quality and consistency
- **clsx** - Utility for conditional CSS classes

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── icons/          # Custom SVG icon components
│   └── ...             # Other components
├── data/               # Static data files
├── assets/             # Images and static assets
└── ...
```

This car rental dashboard provides a comprehensive solution for managing car rentals with a modern, user-friendly interface and robust functionality.
