# Project Architecture

This project is a multi-dashboard hotel management system with clean architecture principles, designed for scalability and maintainability.

## Overview

The application supports three independent dashboards:
- **Elvira Dashboard**: AI-powered concierge management
- **Hotel Dashboard**: Hotel operations and management
- **Third Party Dashboard**: Third-party services and integrations

Each dashboard has its own navigation, pages, and business logic while sharing common components and utilities.

## Folder Structure

```
src/
├── api/                        # API client and configurations
│   ├── client.ts               # Generic API client and Supabase exports
│   └── index.ts                # Barrel exports
├── components/                 # Reusable UI components
│   ├── common/                 # Generic, reusable components
│   │   ├── Avatar.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Tabs.tsx           # Reusable tabs component
│   │   └── ...
│   └── layout/                 # Layout components
│       ├── GenericDashboardLayout.tsx  # Reusable dashboard layout
│       ├── GenericSidebar.tsx          # Reusable sidebar
│       ├── Footer.tsx                   # Shared footer
│       └── ...
├── constants/                  # Application constants and configuration
│   ├── app.ts                  # App-level constants
│   ├── dashboards.ts           # Dashboard type definitions and config
│   ├── navigation/             # Navigation configs per dashboard
│   │   ├── elvira.ts           # Elvira navigation items
│   │   ├── hotel.ts            # Hotel navigation items
│   │   ├── thirdParty.ts       # Third party navigation items
│   │   └── index.ts
│   └── index.ts                # Barrel exports
├── contexts/                   # React Context providers
│   ├── AppContext.tsx          # Global app state
│   ├── ThemeContext.tsx        # Theme management
│   └── index.ts                # Barrel exports
├── hooks/                      # Custom React hooks
│   ├── useAsync.ts
│   ├── useForm.ts
│   ├── useModal.ts
│   └── ...
├── lib/                        # Third-party library configurations
│   └── supabase.ts             # Supabase client singleton
├── pages/                      # Page components organized by dashboard
│   ├── Elvira/                 # Elvira dashboard pages
│   │   ├── ElviraDashboard.tsx
│   │   └── ...
│   ├── Hotel/                  # Hotel dashboard pages
│   │   ├── HotelDashboard.tsx
│   │   ├── ChatManagementPage.tsx
│   │   └── ...
│   ├── ThirdParty/             # Third party dashboard pages
│   │   ├── ThirdPartyDashboard.tsx
│   │   └── ...
│   └── index.ts                # Barrel exports
├── services/                   # API services and data access layer
│   └── api.service.ts          # Base service class for CRUD operations
├── styles/                     # Global styles and CSS modules
│   ├── variables.css           # CSS variables and design tokens
│   ├── animations.css          # Reusable animations
│   └── index.ts                # Style imports
├── types/                      # TypeScript type definitions
│   ├── navigation.ts           # Navigation types
│   └── index.ts                # Common types and interfaces
└── utils/                      # Utility functions and helpers
    └── index.ts                # Helper functions (cn, formatDate, etc.)
```

## Architecture Principles

### 1. Multi-Dashboard Architecture

The application is organized around three independent dashboards:

**Dashboard Structure:**
- Each dashboard has its own folder under `/src/pages/`
- Each dashboard has its own navigation configuration in `/src/constants/navigation/`
- Dashboards share common components but can have dashboard-specific pages

**Dashboard Configuration:**
```typescript
// constants/dashboards.ts
export enum DashboardType {
  ELVIRA = 'elvira',
  HOTEL = 'hotel',
  THIRD_PARTY = 'third-party',
}
```

### 2. Separation of Concerns

- **Pages**: Dashboard-specific page components organized by domain
- **Components**:
  - `common/`: Pure UI components shared across dashboards
  - `layout/`: Generic layout components (GenericDashboardLayout, GenericSidebar)
- **Constants**: Centralized configuration including dashboard-specific navigation
- **Services**: Data fetching and API interactions
- **Contexts**: Global state management
- **Hooks**: Reusable stateful logic

### 3. Reusable Components

**Generic Layout System:**
- `GenericDashboardLayout`: Accepts navigation items and dashboard metadata as props
- `GenericSidebar`: Dynamic sidebar that adapts to any dashboard's navigation
- Components are configured via props rather than hardcoded

**Example Usage:**
```typescript
<GenericDashboardLayout
  title="Centro Hotel Mondial"
  subtitle="Hotel Admin"
  systemLabel="Hotel Management System"
  navigationItems={HOTEL_NAVIGATION}
  activeItem={activeSection}
  onNavigate={setActiveSection}
>
  {children}
</GenericDashboardLayout>
```

### 4. Feature-Based Organization

- Each dashboard folder contains related pages and features
- Features can be further organized into subfolders as needed
- Easy to add, remove, or refactor dashboard-specific functionality

### 5. Type Safety

- TypeScript for full type safety
- Centralized type definitions in `/types`
- Interface-based contracts between layers

## Dashboard System

### Elvira Dashboard
**Purpose:** AI-powered concierge management

**Navigation Sections:**
- Overview
- AI Support
- Conversations
- Analytics
- Knowledge Base
- Settings

### Hotel Dashboard
**Purpose:** Hotel operations and management

**Navigation Sections:**
- Overview
- Hotel Staff
- Chat Management (with tabs: Guest Communication, Staff Communication)
- Guest Management
- Amenities
- Hotel Restaurant
- Hotel Shop
- Announcements
- Q&A + Recommendations
- Emergency Contacts
- Settings

### Third Party Dashboard
**Purpose:** Third-party services and integrations

**Navigation Sections:**
- Overview
- Partners
- Integrations
- Services
- Billing
- Contracts
- Settings

## Key Components

### Generic Dashboard Layout (`GenericDashboardLayout`)
Reusable layout component that provides:
- Sidebar with navigation
- Main content area
- Footer
- Responsive mobile menu
- Collapsible sidebar

**Props:**
- `title`: Dashboard title (e.g., "Centro Hotel Mondial")
- `subtitle`: Dashboard subtitle (e.g., "Hotel Admin")
- `systemLabel`: System label shown in sidebar
- `navigationItems`: Array of navigation items specific to the dashboard
- `activeItem`: Currently active navigation item
- `onNavigate`: Navigation handler

### Tabs Component (`Tabs`)
Reusable tabs component used across dashboards:
- Icon support for each tab
- Active state management
- Clean border-bottom design
- Fully accessible

**Usage:**
```typescript
const tabs: Tab[] = [
  {
    id: 'tab1',
    label: 'Tab Label',
    icon: IconComponent,
    content: <div>Tab content</div>,
  },
];

<Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
```

### Footer Component (`Footer`)
Shared footer component displaying:
- Copyright notice
- "ELVIRA CONCIERGE" branding
- Minimal, clean design

## Navigation System

Each dashboard has its own navigation configuration:

```typescript
// constants/navigation/hotel.ts
export const HOTEL_NAVIGATION: NavigationItem[] = [
  {
    id: 'overview',
    label: 'OVERVIEW',
    icon: BarChart3,
    path: '/hotel/overview',
  },
  // ... more items
];
```

**NavigationItem Interface:**
```typescript
interface NavigationItem {
  id: string;
  label: string;
  icon: LucideIcon;
  path: string;
}
```

## Best Practices

### Adding a New Dashboard

1. Create folder in `/src/pages/[DashboardName]/`
2. Create navigation config in `/src/constants/navigation/[dashboardName].ts`
3. Add dashboard type to `/src/constants/dashboards.ts`
4. Create dashboard component using `GenericDashboardLayout`
5. Update `App.tsx` to include new dashboard

### Adding a Page to a Dashboard

1. Create page component in appropriate dashboard folder
2. Import and render in dashboard's main component
3. Add navigation item to dashboard's navigation config

### Creating Reusable Components

1. Determine if component is common (shared) or dashboard-specific
2. Place in `/src/components/common/` if shared
3. Use TypeScript interfaces for props
4. Export via index file
5. Make components configurable via props, not hardcoded

### Navigation Structure

- Keep navigation configs in separate files per dashboard
- Use clear, descriptive labels and IDs
- Include appropriate icons from lucide-react
- Follow path naming convention: `/[dashboard]/[section]`

## Scalability Guidelines

### Adding a New Dashboard Feature

1. Create feature page in dashboard folder
2. Add to dashboard's switch statement in main component
3. Update navigation config if needed
4. Create database tables/services if data persistence required

### Sharing Code Between Dashboards

- Common UI components → `/src/components/common/`
- Shared utilities → `/src/utils/`
- Shared services → `/src/services/`
- Shared types → `/src/types/`

### Database Integration

This project uses Supabase for:
- Authentication
- Database (PostgreSQL)
- Real-time subscriptions
- Storage

Connection details are in `.env` and configured in `/src/lib/supabase.ts`.

## Design System

### CSS Variables
Located in `/src/styles/variables.css`:
- Colors: Primary, secondary, success, warning, error
- Spacing: xs (0.25rem) to 2xl (3rem)
- Border Radius, Shadows, Transitions
- Z-index layering system
- Dark mode support

### Animations
Pre-built animations in `/src/styles/animations.css`:
- Fade, slide, scale, spin, pulse effects
- Utility classes: `.animate-fade-in`, `.animate-slide-in-top`, etc.

## File Naming Conventions

- **Components/Pages**: PascalCase (HomePage.tsx, Button.tsx)
- **Utilities/Hooks**: camelCase (useAsync.ts, formatDate.ts)
- **Folders**: lowercase or PascalCase for dashboard folders (elvira/, Hotel/)
- **Constants**: UPPER_SNAKE_CASE for values
- **Types**: PascalCase with descriptive names

## Next Steps

1. Implement authentication flows per dashboard
2. Create dashboard-specific pages and features
3. Set up database tables and services
4. Add routing library (React Router) for deep linking
5. Implement real-time features with Supabase
6. Create dashboard switcher UI for navigation between dashboards
7. Add role-based access control per dashboard
8. Implement API integrations in `/src/api/`
