import { create } from 'zustand';
import type { TimelineEvent, TimelineFilter } from '../types/timeline';
import { getTimeline } from '../services/timelineService';
import {
  filterTimeline,
  searchTimeline,
  mergeAndSortTimeline,
} from '../utils/timelineUtils';

// ─── Timeline Store ───────────────────────────────────────────────────────────

interface TimelineState {
  // Raw data (source of truth — never mutated)
  allEvents: TimelineEvent[];

  // Derived (computed from allEvents + filter + search)
  filteredEvents: TimelineEvent[];

  // UI state
  activeFilter: TimelineFilter;
  searchQuery: string;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  currentCompanionId: string | null;

  // Actions
  fetchTimeline: (companionId: string) => Promise<void>;
  refreshTimeline: (companionId: string) => Promise<void>;
  setFilter: (filter: TimelineFilter) => void;
  setSearchQuery: (query: string) => void;
  reset: () => void;
}

function computeFiltered(
  events: TimelineEvent[],
  filter: TimelineFilter,
  query: string,
): TimelineEvent[] {
  const filtered = filterTimeline(events, filter);
  return searchTimeline(filtered, query);
}

export const useTimelineStore = create<TimelineState>((set, get) => ({
  allEvents: [],
  filteredEvents: [],
  activeFilter: 'ALL',
  searchQuery: '',
  isLoading: false,
  isRefreshing: false,
  error: null,
  currentCompanionId: null,

  fetchTimeline: async (companionId: string) => {
    const { currentCompanionId } = get();

    // Avoid redundant fetches for same companion
    if (currentCompanionId === companionId && get().allEvents.length > 0) {
      return;
    }

    set({ isLoading: true, error: null, currentCompanionId: companionId });
    try {
      const events = await getTimeline(companionId);
      const sorted = mergeAndSortTimeline(events);
      set(state => ({
        allEvents: sorted,
        filteredEvents: computeFiltered(sorted, state.activeFilter, state.searchQuery),
        isLoading: false,
      }));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to load timeline';
      set({ isLoading: false, error: message });
    }
  },

  refreshTimeline: async (companionId: string) => {
    set({ isRefreshing: true, error: null });
    try {
      const events = await getTimeline(companionId);
      const sorted = mergeAndSortTimeline(events);
      set(state => ({
        allEvents: sorted,
        filteredEvents: computeFiltered(sorted, state.activeFilter, state.searchQuery),
        isRefreshing: false,
      }));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to refresh timeline';
      set({ isRefreshing: false, error: message });
    }
  },

  setFilter: (filter: TimelineFilter) => {
    set(state => ({
      activeFilter: filter,
      filteredEvents: computeFiltered(state.allEvents, filter, state.searchQuery),
    }));
  },

  setSearchQuery: (query: string) => {
    set(state => ({
      searchQuery: query,
      filteredEvents: computeFiltered(state.allEvents, state.activeFilter, query),
    }));
  },

  reset: () => {
    set({
      allEvents: [],
      filteredEvents: [],
      activeFilter: 'ALL',
      searchQuery: '',
      isLoading: false,
      isRefreshing: false,
      error: null,
      currentCompanionId: null,
    });
  },
}));
