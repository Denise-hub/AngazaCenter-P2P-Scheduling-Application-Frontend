# AngazaCenter-P2P-Scheduling-Application-Frontend

Frontend application for the Peer-to-Peer Training Scheduling System at Angaza Center. This system connects Partner Schools (trainers) with Member Schools (students) for digital literacy training across multiple time zones.

## Project Overview

The P2P Training Scheduling System enables:
- **Partner Schools** (in USA and Africa) - High school students (11th/12th grade) serving as trainers
- **Member Schools** (in rural Africa) - Schools receiving digital literacy training
- Daily virtual training sessions (7AM-8AM local time for Partner School)

## Technology Stack

- **Framework:** React 19 with TypeScript
- **Build Tool:** Vite 7
- **State Management:** 
  - TanStack Query (React Query) for server state
  - Zustand for client state
- **UI Library:** Ant Design 6
- **Routing:** React Router v7
- **HTTP Client:** Axios
- **Date/Time:** date-fns and date-fns-tz
- **Calendar:** FullCalendar (configured, ready for implementation)
- **Form Handling:** React Hook Form with Zod validation
- **Styling:** CSS Modules with mobile-first responsive design
- **Font:** Poppins (Google Fonts)

## Current Implementation Status

### Completed Features

#### 1. Authentication System
- Login page with role-based access
- Authentication state management using Zustand
- Protected routes with role-based access control
- Session persistence using localStorage
- Four user roles implemented:
  - Program Coordinator
  - Trainer
  - Member School Supervisor
  - Administrator

#### 2. Role-Based Dashboards
Each role has a customized dashboard interface:

**Program Coordinator Dashboard:**
- Overview statistics (total schools, active trainers, weekly sessions, completion rates)
- Upcoming sessions across all schools
- Recent activity feed
- Quick actions for scheduling and management

**Trainer Dashboard:**
- Personal statistics (sessions this week, completed sessions, assigned schools)
- Today's training session display
- Upcoming sessions calendar
- Assigned schools list

**Member School Supervisor Dashboard:**
- School-specific statistics (total students, monthly sessions, attendance rate)
- Upcoming and recent training sessions
- Progress tracking with visual indicators
- Student participation metrics

**Admin Dashboard:**
- System-wide statistics
- System alerts and health monitoring
- Recent user activity
- Administrative quick actions

#### 3. UI/UX Design
- Mobile-first responsive design
- Angaza Center brand identity (color scheme, typography)
- Poppins font applied throughout
- Subtle gradient backgrounds
- Compact, accessible form layouts
- Professional, clean interface

#### 4. Project Structure
- Feature-based architecture
- Reusable component library
- Type-safe TypeScript implementation
- Organized service layer for API integration
- Utility functions for date/timezone handling

### Architecture

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Layout, ProtectedRoute
│   ├── calendar/       # Calendar components (ready for implementation)
│   ├── schools/        # School management components (ready)
│   └── sessions/       # Session components (ready)
├── features/           # Feature-based modules
│   ├── auth/           # Authentication (LoginPage)
│   ├── scheduling/     # Scheduling dashboards
│   └── reporting/      # Reporting (ready for implementation)
├── services/           # API integration layer
│   ├── api/           # Axios client and endpoints
│   ├── schools/       # School API services (ready)
│   └── sessions/      # Session API services (ready)
├── store/             # Zustand state management
│   ├── authStore.ts   # Authentication state
│   └── uiStore.ts     # UI preferences
├── utils/             # Helper functions
│   ├── dateUtils.ts   # Timezone handling utilities
│   └── roleConfig.ts  # Role-based menu configuration
├── types/             # TypeScript type definitions
├── styles/            # Global styles and theme
└── constants/         # App-wide constants
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (package manager)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview
```

### Development Scripts

```bash
# Development
pnpm run dev              # Start dev server
pnpm run build            # Build for production
pnpm run preview          # Preview production build

# Code Quality
pnpm run lint             # Run ESLint
pnpm run lint:fix         # Fix ESLint errors
pnpm run format           # Format with Prettier
pnpm run type-check       # TypeScript type checking

# Testing
pnpm run test             # Run tests
pnpm run test:watch       # Watch mode
pnpm run test:coverage    # Coverage report
```

## Design System

### Color Palette
- **Primary:** #2E7D32 (Deep green - growth and learning)
- **Secondary:** #1976D2 (Blue - connection and trust)
- **Accent:** #FF9800 (Orange - energy and action)
- **Success:** #4CAF50
- **Warning:** #FF9800
- **Error:** #F44336
- **Info:** #2196F3

### Typography
- **Font Family:** Poppins (weights: 400, 500, 600, 700)
- **Base Size:** 14px (mobile), 16px (desktop)
- **Headings:** Responsive sizing with mobile-first approach

### Responsive Breakpoints
- **Mobile:** < 600px (base styles)
- **Tablet:** 600px - 960px
- **Desktop:** > 960px

## Backend Integration Points

The application is structured to easily integrate with backend APIs. Key integration points:

1. **Authentication:** `src/features/auth/LoginPage.tsx` - Replace mock authentication with API calls
2. **Data Fetching:** Dashboard components have TODO comments indicating where API calls should be added
3. **API Client:** `src/services/api/client.ts` - Axios instance configured and ready
4. **Endpoints:** `src/services/api/endpoints.ts` - Centralized endpoint definitions
5. **Services:** Service layer structure ready in `src/services/`

### Example API Integration

```typescript
// In dashboard components, replace mock data with:
import { useQuery } from '@tanstack/react-query';
import { getSchools } from '@services/schools';

const { data: stats } = useQuery({
  queryKey: ['schools', 'stats'],
  queryFn: getSchools,
});
```

## Deployment

This project is configured for automatic deployment to GitHub Pages. See `DEPLOYMENT_README.md` for detailed instructions.

### Quick Deploy

1. Push code to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select "GitHub Actions" as source
4. Site deploys automatically on every push to `main` branch

## Code Quality

- **TypeScript:** Strict mode enabled, no `any` types
- **ESLint:** Configured with TypeScript rules
- **Prettier:** Code formatting
- **Testing:** Jest and React Testing Library configured
- **Accessibility:** WCAG 2.1 AA compliance target

## Next Steps

### Immediate Priorities
1. Connect dashboards to backend APIs
2. Implement calendar component with FullCalendar
3. Build school management forms
4. Create session scheduling interface
5. Add real-time updates

### Future Enhancements
1. Advanced filtering and search
2. Export functionality for reports
3. Real-time notifications
4. Analytics charts and visualizations
5. Bulk operations for schools and sessions

## Contributing

1. Create a feature branch: `feature/JIRA-TICKET-description`
2. Make your changes
3. Run linting and tests
4. Create a pull request

## License

Copyright © 2025 Angaza Center

## Contact

For questions or feedback, please contact the development team.
