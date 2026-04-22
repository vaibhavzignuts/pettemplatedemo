import { MOCK_COMPANION_LINKS } from '../mocks/companions';
import { mapCompanionLinks, mapCompanionLinkToCompanion } from '../utils/companionMapper';
import type { Companion, CompanionLink } from '../types/companion';

// ─── Companion Service ────────────────────────────────────────────────────────
// Simulates async API calls with realistic network delay.
// Replace setTimeout bodies with real axios/fetch calls in production.

const SIMULATED_DELAY_MS = 600;

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Fetches all companions for the authenticated user.
 * Mirrors: GET /api/v1/companions
 */
export async function getCompanions(): Promise<Companion[]> {
  await delay(SIMULATED_DELAY_MS);
  return mapCompanionLinks(MOCK_COMPANION_LINKS);
}

/**
 * Fetches a single companion by ID.
 * Mirrors: GET /api/v1/companions/:id
 */
export async function getCompanionById(id: string): Promise<Companion | null> {
  await delay(SIMULATED_DELAY_MS / 2);
  const link = MOCK_COMPANION_LINKS.find((l: CompanionLink) => l.companion.id === id);
  if (!link) return null;
  return mapCompanionLinkToCompanion(link);
}
