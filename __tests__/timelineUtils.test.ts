/**
 * Unit tests for pure timeline utility functions.
 * These are standalone business logic tests — no UI, no mocks needed.
 */

import {
  mergeAndSortTimeline,
  filterTimeline,
  searchTimeline,
  groupTimelineByMonth,
  formatEventDate,
  calculateAge,
  formatFileSize,
} from '../src/features/timeline/utils/timelineUtils';
import type { TimelineEvent } from '../src/features/timeline/types/timeline';

// ─── Fixtures ─────────────────────────────────────────────────────────────────

const makeEvent = (
  id: string,
  type: TimelineEvent['type'],
  occurredAt: string,
  title = 'Test Event',
  summary = '',
  actorName?: string,
): TimelineEvent => {
  const base = {
    id,
    occurredAt,
    status: 'COMPLETED' as const,
    title,
    subtitle: title,
    summary,
    actor: { id: 'actor-1', name: actorName, role: 'VET' as const },
    link: { kind: type.toLowerCase(), id, companionId: 'c1' },
  };

  switch (type) {
    case 'APPOINTMENT':
      return {
        ...base,
        type: 'APPOINTMENT',
        source: 'APPOINTMENT',
        payload: {
          appointmentId: id,
          serviceName: title,
          specialityName: 'General',
          reason: summary,
          leadName: actorName ?? 'Vet',
          supportStaffNames: [],
          paymentStatus: 'PAID',
        },
      };
    case 'TASK':
      return {
        ...base,
        type: 'TASK',
        source: 'TASK',
        payload: { taskId: id, taskType: 'GENERAL' },
      };
    case 'FORM_SUBMISSION':
      return {
        ...base,
        type: 'FORM_SUBMISSION',
        source: 'FORM',
        payload: {
          submissionId: id,
          formId: 'f1',
          formVersion: 1,
          formName: title,
          formCategory: 'General',
          answers: {},
        },
      };
    case 'DOCUMENT':
      return {
        ...base,
        type: 'DOCUMENT',
        source: 'DOCUMENT',
        payload: {
          documentId: id,
          documentType: 'REPORT',
          fileName: `${id}.pdf`,
        },
      };
  }
};

const events: TimelineEvent[] = [
  makeEvent('e1', 'APPOINTMENT', '2026-04-16T08:00:00.000Z', 'General Consult', 'sick', 'Tim Apple'),
  makeEvent('e2', 'TASK', '2026-03-20T09:00:00.000Z', 'Deworming', 'quarterly'),
  makeEvent('e3', 'FORM_SUBMISSION', '2026-04-04T11:35:00.000Z', 'Prescription', 'form notes'),
  makeEvent('e4', 'DOCUMENT', '2026-03-10T11:00:00.000Z', 'Blood Work', 'lab results'),
  makeEvent('e5', 'APPOINTMENT', '2026-04-14T17:00:00.000Z', 'Follow-up', 'check-in', 'Harshit'),
];

// ─── mergeAndSortTimeline ─────────────────────────────────────────────────────

describe('mergeAndSortTimeline', () => {
  it('sorts events by occurredAt descending', () => {
    const sorted = mergeAndSortTimeline(events);
    expect(sorted[0].id).toBe('e1'); // Apr 16
    expect(sorted[1].id).toBe('e5'); // Apr 14
    expect(sorted[2].id).toBe('e3'); // Apr 4
    expect(sorted[3].id).toBe('e2'); // Mar 20
    expect(sorted[4].id).toBe('e4'); // Mar 10
  });

  it('does not mutate the original array', () => {
    const original = [...events];
    mergeAndSortTimeline(events);
    expect(events).toEqual(original);
  });

  it('handles empty array', () => {
    expect(mergeAndSortTimeline([])).toEqual([]);
  });

  it('handles single event', () => {
    const result = mergeAndSortTimeline([events[0]]);
    expect(result).toHaveLength(1);
  });
});

// ─── filterTimeline ───────────────────────────────────────────────────────────

describe('filterTimeline', () => {
  it('returns all events for ALL filter', () => {
    expect(filterTimeline(events, 'ALL')).toHaveLength(events.length);
  });

  it('filters by APPOINTMENT type', () => {
    const result = filterTimeline(events, 'APPOINTMENT');
    expect(result).toHaveLength(2);
    result.forEach(e => expect(e.type).toBe('APPOINTMENT'));
  });

  it('filters by TASK type', () => {
    const result = filterTimeline(events, 'TASK');
    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('TASK');
  });

  it('filters by FORM_SUBMISSION type', () => {
    const result = filterTimeline(events, 'FORM_SUBMISSION');
    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('FORM_SUBMISSION');
  });

  it('filters by DOCUMENT type', () => {
    const result = filterTimeline(events, 'DOCUMENT');
    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('DOCUMENT');
  });

  it('returns empty array when no matches', () => {
    const onlyTasks = events.filter(e => e.type === 'TASK');
    expect(filterTimeline(onlyTasks, 'APPOINTMENT')).toHaveLength(0);
  });
});

// ─── searchTimeline ───────────────────────────────────────────────────────────

describe('searchTimeline', () => {
  it('returns all events for empty query', () => {
    expect(searchTimeline(events, '')).toHaveLength(events.length);
    expect(searchTimeline(events, '   ')).toHaveLength(events.length);
  });

  it('searches by title (case-insensitive)', () => {
    const result = searchTimeline(events, 'general consult');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('e1');
  });

  it('searches by summary', () => {
    const result = searchTimeline(events, 'lab results');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('e4');
  });

  it('searches by actor name', () => {
    const result = searchTimeline(events, 'harshit');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('e5');
  });

  it('returns empty array for no matches', () => {
    expect(searchTimeline(events, 'xyznotfound')).toHaveLength(0);
  });
});

// ─── groupTimelineByMonth ─────────────────────────────────────────────────────

describe('groupTimelineByMonth', () => {
  it('groups events by month', () => {
    const sorted = mergeAndSortTimeline(events);
    const groups = groupTimelineByMonth(sorted);
    expect(groups).toHaveLength(2); // April 2026 + March 2026
    expect(groups[0].monthLabel).toBe('April 2026');
    expect(groups[1].monthLabel).toBe('March 2026');
  });

  it('puts correct events in each group', () => {
    const sorted = mergeAndSortTimeline(events);
    const groups = groupTimelineByMonth(sorted);
    expect(groups[0].events).toHaveLength(3); // e1, e5, e3
    expect(groups[1].events).toHaveLength(2); // e2, e4
  });

  it('handles empty array', () => {
    expect(groupTimelineByMonth([])).toEqual([]);
  });
});

// ─── formatEventDate ──────────────────────────────────────────────────────────

describe('formatEventDate', () => {
  it('formats ISO date string correctly', () => {
    expect(formatEventDate('2026-04-16T08:00:00.000Z')).toBe('Apr 16, 2026');
  });

  it('handles invalid date gracefully', () => {
    const result = formatEventDate('not-a-date');
    expect(typeof result).toBe('string');
  });
});

// ─── calculateAge ─────────────────────────────────────────────────────────────

describe('calculateAge', () => {
  it('returns Newborn for very recent birth', () => {
    const today = new Date().toISOString().split('T')[0];
    expect(calculateAge(today)).toBe('Newborn');
  });

  it('returns months for < 1 year', () => {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    const result = calculateAge(sixMonthsAgo.toISOString().split('T')[0]);
    expect(result).toMatch(/mo/);
  });

  it('handles invalid date', () => {
    expect(calculateAge('invalid')).toBe('Unknown');
  });
});

// ─── formatFileSize ───────────────────────────────────────────────────────────

describe('formatFileSize', () => {
  it('formats bytes', () => {
    expect(formatFileSize(512)).toBe('512 B');
  });

  it('formats kilobytes', () => {
    expect(formatFileSize(2048)).toBe('2.0 KB');
  });

  it('formats megabytes', () => {
    expect(formatFileSize(2048000)).toBe('2.0 MB');
  });

  it('handles undefined', () => {
    expect(formatFileSize(undefined)).toBe('Unknown size');
  });
});
