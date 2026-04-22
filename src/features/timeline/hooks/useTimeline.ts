import { useEffect } from 'react';
import { useTimelineStore } from '../store/timelineStore';

// ─── useTimeline Hook ─────────────────────────────────────────────────────────

export function useTimeline(companionId: string | null) {
  const {
    filteredEvents,
    allEvents,
    activeFilter,
    searchQuery,
    isLoading,
    isRefreshing,
    error,
    fetchTimeline,
    refreshTimeline,
    setFilter,
    setSearchQuery,
    reset,
  } = useTimelineStore();

  useEffect(() => {
    if (companionId) {
      fetchTimeline(companionId);
    }
    return () => {
      // Reset when unmounting to avoid stale data on companion switch
      reset();
    };
  }, [companionId]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleRefresh = () => {
    if (companionId) {
      refreshTimeline(companionId);
    }
  };

  const retry = () => {
    if (companionId) {
      fetchTimeline(companionId);
    }
  };

  return {
    events: filteredEvents,
    totalCount: allEvents.length,
    activeFilter,
    searchQuery,
    isLoading,
    isRefreshing,
    error,
    setFilter,
    setSearchQuery,
    onRefresh: handleRefresh,
    retry,
  };
}
