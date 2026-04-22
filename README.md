# PetTimeline App

A production-ready React Native CLI app that helps pet owners answer:
**"What happened to my pet over the last 6 months?"**

Built as a technical interview assignment demonstrating senior-level React Native engineering.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native CLI (0.73) |
| Language | TypeScript (strict) |
| Navigation | React Navigation v6 (Native Stack) |
| State Management | Zustand |
| Date Utilities | date-fns |
| Architecture | Clean Architecture, Feature-first |

---

## Project Structure

```
src/
├── app/                    # App entry (future: providers, error boundaries)
├── navigation/
│   └── AppNavigator.tsx    # Root stack navigator
├── mocks/
│   ├── companions.ts       # Raw FHIR-shaped companion data
│   └── timeline.ts         # Raw timeline event data (4 types)
├── services/
│   ├── companionService.ts # Async mock API — getCompanions(), getCompanionById()
│   └── timelineService.ts  # Async mock API — getTimeline(), getTimelineEvent()
├── store/
│   ├── companionStore.ts   # Zustand store — companion selection state
│   └── timelineStore.ts    # Zustand store — timeline + filter + search state
├── hooks/
│   ├── useCompanions.ts    # Companion data hook
│   └── useTimeline.ts      # Timeline data + filter/search hook
├── features/
│   ├── companions/
│   │   └── screens/
│   │       └── CompanionSelectorScreen.tsx
│   └── timeline/
│       ├── components/
│       │   ├── TimelineEventCard.tsx   # ← Polymorphic card (ONE component, 4 types)
│       │   ├── FilterBar.tsx
│       │   ├── SearchBar.tsx
│       │   └── MonthSectionHeader.tsx
│       └── screens/
│           ├── TimelineScreen.tsx
│           ├── AppointmentDetailScreen.tsx
│           ├── TaskDetailScreen.tsx
│           ├── FormDetailScreen.tsx
│           └── DocumentDetailScreen.tsx
├── components/
│   └── common/
│       ├── Avatar.tsx
│       ├── StatusBadge.tsx
│       ├── EmptyState.tsx
│       ├── ErrorState.tsx
│       └── SkeletonLoader.tsx
├── utils/
│   ├── timelineUtils.ts    # Pure business functions (mergeAndSortTimeline, etc.)
│   └── companionMapper.ts  # FHIR → Companion normaliser
├── theme/
│   ├── colors.ts           # Design tokens: colors
│   ├── typography.ts       # Design tokens: type scale
│   ├── spacing.ts          # Design tokens: spacing, radius, shadow
│   └── index.ts
├── types/
│   ├── companion.ts        # Companion + FHIR types
│   ├── timeline.ts         # Discriminated union: TimelineEvent
│   └── navigation.ts       # Stack param list
└── constants/
    └── eventConfig.ts      # Event type → color/emoji/label config
```

---

## Key Architecture Decisions

### 1. Discriminated Union for Timeline Events

```typescript
type TimelineEvent =
  | AppointmentEvent    // type: 'APPOINTMENT'
  | TaskEvent           // type: 'TASK'
  | FormSubmissionEvent // type: 'FORM_SUBMISSION'
  | DocumentEvent       // type: 'DOCUMENT'
```

TypeScript narrows the type automatically in switch statements — no casting needed.

### 2. One Polymorphic Card Component

`TimelineEventCard` renders differently per `event.type` using a `switch` statement.
No separate `AppointmentCard`, `TaskCard`, etc. — one component, zero duplication.

### 3. Mock Service Layer

```typescript
// src/services/timelineService.ts
export async function getTimeline(companionId: string): Promise<TimelineEvent[]> {
  await delay(800); // simulates network
  return mergeAndSortTimeline(MOCK_TIMELINE_EVENTS[companionId] ?? []);
}
```

Drop-in replacement: swap `delay()` + mock data for real `axios.get()` calls.

### 4. Filtering in Zustand (no refetch)

```typescript
setFilter: (filter) => set(state => ({
  activeFilter: filter,
  filteredEvents: computeFiltered(state.allEvents, filter, state.searchQuery),
}))
```

All filtering/searching operates on in-memory `allEvents`. Zero network calls.

### 5. Pure Business Functions

`mergeAndSortTimeline`, `filterTimeline`, `searchTimeline`, `groupTimelineByMonth`
are all pure functions in `src/utils/timelineUtils.ts` — fully unit-testable without React.

---

## Setup & Running

### Prerequisites

- Node.js ≥ 18
- React Native CLI environment set up ([guide](https://reactnative.dev/docs/environment-setup))
- iOS: Xcode + CocoaPods
- Android: Android Studio + SDK

### Install

```bash
npm install

# iOS only
cd ios && pod install && cd ..
```

### Run

```bash
# iOS
npm run ios

# Android
npm run android

# Metro bundler
npm start
```

### Tests

```bash
npm test
```

### Type Check

```bash
npm run type-check
```

---

## Features

| Feature | Status |
|---|---|
| Companion selector (2+ companions) | ✅ |
| Unified health timeline | ✅ |
| 4 event types (Appointment, Task, Form, Document) | ✅ |
| One polymorphic `TimelineEventCard` | ✅ |
| Filter bar (All / Appointments / Tasks / Forms / Documents) | ✅ |
| Search (title, summary, actor name) | ✅ |
| Detail screens for all 4 types | ✅ |
| Pull to refresh | ✅ |
| Skeleton loading states | ✅ |
| Empty state | ✅ |
| Error + retry state | ✅ |
| Month grouping | ✅ |
| Sorted descending by date | ✅ |
| FlatList performance (memoization, windowing) | ✅ |
| Unit tests (pure functions) | ✅ |
| TypeScript strict mode | ✅ |
| Design tokens (colors, typography, spacing) | ✅ |

---

## Adding More Timeline Data

Update `src/mocks/timeline.ts` — add events to the companion's array.
The service layer, store, and UI pick them up automatically.

To add a new companion, add an entry to `src/mocks/companions.ts` and a corresponding
key in `src/mocks/timeline.ts`.

---

## Replacing Mocks with Real APIs

1. Replace `src/services/companionService.ts` body with `axios.get('/api/companions')`
2. Replace `src/services/timelineService.ts` body with `axios.get('/api/timeline/:id')`
3. Remove `src/mocks/` or keep for offline/testing

The store, hooks, and UI require zero changes.

---

## Author

Built for technical interview — demonstrating production React Native architecture.
