import { format, parseISO, isValid } from 'date-fns';
import type { TimelineEvent, TimelineGroup, TimelineFilter } from '../types/timeline';

// ─── Pure Business Functions ──────────────────────────────────────────────────

/**
 * Sorts timeline events by occurredAt descending (most recent first).
 * Pure function — no side effects, usable outside UI components.
 */
export function mergeAndSortTimeline(events: TimelineEvent[]): TimelineEvent[] {
  return [...events].sort((a, b) => {
    const dateA = new Date(a.occurredAt).getTime();
    const dateB = new Date(b.occurredAt).getTime();
    return dateB - dateA;
  });
}

/**
 * Filters timeline events by type.
 * 'ALL' returns all events.
 */
export function filterTimeline(
  events: TimelineEvent[],
  filter: TimelineFilter,
): TimelineEvent[] {
  if (filter === 'ALL') return events;
  return events.filter(e => e.type === filter);
}

/**
 * Searches timeline events by title, summary, or actor name.
 * Case-insensitive.
 */
export function searchTimeline(
  events: TimelineEvent[],
  query: string,
): TimelineEvent[] {
  if (!query.trim()) return events;
  const lower = query.toLowerCase();
  return events.filter(e => {
    const titleMatch = e.title.toLowerCase().includes(lower);
    const summaryMatch = e.summary.toLowerCase().includes(lower);
    const actorMatch = e.actor?.name?.toLowerCase().includes(lower) ?? false;
    return titleMatch || summaryMatch || actorMatch;
  });
}

/**
 * Groups sorted timeline events by month (e.g. "April 2026").
 * Expects events already sorted descending.
 */
export function groupTimelineByMonth(events: TimelineEvent[]): TimelineGroup[] {
  const groupMap = new Map<string, TimelineEvent[]>();

  for (const event of events) {
    const date = parseISO(event.occurredAt);
    if (!isValid(date)) continue;

    const key = format(date, 'yyyy-MM');
    const label = format(date, 'MMMM yyyy');

    if (!groupMap.has(key)) {
      groupMap.set(key, []);
    }
    groupMap.get(key)!.push(event);
  }

  return Array.from(groupMap.entries()).map(([key, evts]) => ({
    monthKey: key,
    monthLabel: groupMap.has(key)
      ? format(parseISO(`${key}-01`), 'MMMM yyyy')
      : key,
    events: evts,
  }));
}

/**
 * Formats a date string for display.
 */
export function formatEventDate(isoString: string): string {
  try {
    const date = parseISO(isoString);
    if (!isValid(date)) return isoString;
    return format(date, 'MMM d, yyyy');
  } catch {
    return isoString;
  }
}

/**
 * Formats a date string with time.
 */
export function formatEventDateTime(isoString: string): string {
  try {
    const date = parseISO(isoString);
    if (!isValid(date)) return isoString;
    return format(date, 'MMM d, yyyy · h:mm a');
  } catch {
    return isoString;
  }
}

/**
 * Calculates age from birthDate string.
 */
export function calculateAge(birthDate: string): string {
  try {
    const birth = parseISO(birthDate);
    if (!isValid(birth)) return 'Unknown';

    const now = new Date();
    const years = now.getFullYear() - birth.getFullYear();
    const months = now.getMonth() - birth.getMonth();

    const totalMonths = years * 12 + months;

    if (totalMonths < 1) return 'Newborn';
    if (totalMonths < 12) return `${totalMonths}mo`;
    if (totalMonths < 24) return `1yr ${totalMonths - 12}mo`;
    return `${Math.floor(totalMonths / 12)}yrs`;
  } catch {
    return 'Unknown';
  }
}

/**
 * Returns a human-readable file size.
 */
export function formatFileSize(bytes?: number): string {
  if (!bytes) return 'Unknown size';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
