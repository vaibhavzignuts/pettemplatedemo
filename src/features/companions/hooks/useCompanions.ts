import { useEffect } from 'react';
import { useCompanionStore } from '../store/companionStore';

// ─── useCompanions Hook ───────────────────────────────────────────────────────

export function useCompanions() {
  const {
    companions,
    selectedCompanionId,
    isLoading,
    error,
    fetchCompanions,
    selectCompanion,
    getSelectedCompanion,
  } = useCompanionStore();

  useEffect(() => {
    if (companions.length === 0 && !isLoading) {
      fetchCompanions();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    companions,
    selectedCompanionId,
    selectedCompanion: getSelectedCompanion(),
    isLoading,
    error,
    selectCompanion,
    retry: fetchCompanions,
  };
}
