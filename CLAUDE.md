# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Emotional tracking application for Bipolar Type 2 disorder management. Built with React, TypeScript, Vite, and shadcn/ui components. Features daily mood logging with three metrics (cognition, activity, mood), medication tracking, event timeline, and insights panel.

## Development Commands

```bash
# Start development server (runs on port 8080)
npm run dev

# Build for production
npm build

# Build for development mode
npm run build:dev

# Lint code
npm run lint

# Preview production build
npm preview
```

## Architecture

### Main Application Structure

- **Entry Point**: `src/main.tsx` → `src/App.tsx`
- **Router**: React Router with single Index page and catch-all NotFound
- **State Management**: React Query (@tanstack/react-query) configured in App.tsx
- **UI Library**: shadcn/ui components (Radix UI primitives + Tailwind)
- **Path Alias**: `@/` maps to `./src/`

### Core Application Components

All application-specific components live in `src/components/`:

1. **DailyEntryForm** - Form for daily mood tracking with three sliders (cognition, activity, mood) rated 1-10, date picker, and notes textarea. Uses local state only (no persistence implemented).

2. **TimelineView** - Event timeline for recording significant life events. Categorized as positive/negative/neutral with visual timeline using vertical line and colored markers. Events stored in component state.

3. **MedicationTracker** - Medication management with multiple daily time slots per medication. Tracks daily adherence using checkboxes. Logs stored in component state with date-based filtering.

4. **InsightsPanel** - Static insights dashboard showing hardcoded example data: patterns, recommendations based on Dr. Renato Silva's approach for bipolar type 2, averages, and medication adherence stats.

### Page Structure

- **Index** (`src/pages/Index.tsx`): Single page app with tabbed interface (Dashboard, Registro, Timeline, Medicações). Dashboard shows static metric cards and InsightsPanel.
- **NotFound** (`src/pages/NotFound.tsx`): 404 catch-all route

### State Management Notes

- **No persistence layer**: All data is component-local state and lost on refresh
- No backend/API integration
- No database or localStorage
- Data structures defined inline as TypeScript interfaces in each component

### UI Component Library

`src/components/ui/` contains 50+ shadcn/ui components. These are Radix UI primitives with Tailwind styling. Do not modify unless necessary - they follow shadcn/ui conventions.

### Styling

- **Tailwind CSS**: Primary styling approach
- **Design tokens**: Uses custom color variables (primary, secondary, success, warning, destructive, accent)
- **Responsive**: Mobile-first with breakpoints (sm, md, lg)
- **Date formatting**: Uses date-fns with ptBR locale

## Key Technical Patterns

- Form submissions use `toast.success()` from sonner for feedback
- Date selection uses shadcn Calendar with ptBR locale from date-fns
- Slider components for 1-10 ratings with color-coded values (destructive ≤3, warning ≤5, secondary ≤7, success >7)
- Dialog-based forms for adding new timeline events and medications
- Component state arrays with `.sort()` for chronological ordering

## Dependencies of Note

- `react-hook-form` + `zod`: Available but not currently used
- `recharts`: Available for future charting features
- `lucide-react`: Icon library in use throughout
- `next-themes`: Theme system available but not implemented
