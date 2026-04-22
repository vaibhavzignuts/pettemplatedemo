import { MOCK_TIMELINE_EVENTS } from '../mocks/timeline';
import { mergeAndSortTimeline } from '../utils/timelineUtils';
import type { TimelineEvent } from '../types/timeline';

// ─── Timeline Service ─────────────────────────────────────────────────────────
// Simulates async API calls with realistic network delay.
// Replace setTimeout bodies with real axios/fetch calls in production.

const SIMULATED_DELAY_MS = 800;

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Fetches timeline events for a companion.
 * Returns events sorted by occurredAt descending.
 * Mirrors: GET /api/v1/companions/:companionId/timeline
 */
export async function getTimeline(companionId: string): Promise<TimelineEvent[]> {
  await delay(SIMULATED_DELAY_MS);
  const events = MOCK_TIMELINE_EVENTS[companionId] ?? [];
  return mergeAndSortTimeline(events);
}

/**
 * Fetches a single timeline event by ID.
 * Mirrors: GET /api/v1/timeline/:eventId
 */
export async function getTimelineEvent(
  companionId: string,
  eventId: string,
): Promise<TimelineEvent | null> {
  await delay(SIMULATED_DELAY_MS / 3);
  const events = MOCK_TIMELINE_EVENTS[companionId] ?? [];
  return events.find((e: TimelineEvent) => e.id === eventId) ?? null;
}
