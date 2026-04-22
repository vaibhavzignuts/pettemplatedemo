import { create } from 'zustand';
import type { Companion } from '../types/companion';
import { getCompanions } from '../services/companionService';

// ─── Companion Store ──────────────────────────────────────────────────────────

interface CompanionState {
  companions: Companion[];
  selectedCompanionId: string | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchCompanions: () => Promise<void>;
  selectCompanion: (id: string) => void;
  getSelectedCompanion: () => Companion | null;
  reset: () => void;
}

export const useCompanionStore = create<CompanionState>((set, get) => ({
  companions: [],
  selectedCompanionId: null,
  isLoading: false,
  error: null,

  fetchCompanions: async () => {
    set({ isLoading: true, error: null });
    try {
      const companions = await getCompanions();
      set({
        companions,
        isLoading: false,
        // Auto-select first companion if none selected
        selectedCompanionId:
          get().selectedCompanionId ?? companions[0]?.id ?? null,
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to load companions';
      set({ isLoading: false, error: message });
    }
  },

  selectCompanion: (id: string) => {
    set({ selectedCompanionId: id });
  },

  getSelectedCompanion: () => {
    const { companions, selectedCompanionId } = get();
    return companions.find(c => c.id === selectedCompanionId) ?? null;
  },

  reset: () => {
    set({ companions: [], selectedCompanionId: null, isLoading: false, error: null });
  },
}));
