import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Radius } from '../theme';
import type { EventStatus } from '../../features/timeline/types/timeline';

// ─── Status Badge ─────────────────────────────────────────────────────────────

interface StatusBadgeProps {
  status: EventStatus;
  size?: 'sm' | 'md';
}

const STATUS_CONFIG: Record<
  EventStatus,
  { label: string; bg: string; text: string }
> = {
  COMPLETED: { label: 'Completed', bg: Colors.successLight, text: Colors.success },
  PENDING: { label: 'Pending', bg: Colors.warningLight, text: Colors.warning },
  NO_SHOW: { label: 'No Show', bg: Colors.errorLight, text: Colors.error },
  CANCELLED: { label: 'Cancelled', bg: Colors.gray100, text: Colors.gray500 },
  IN_PROGRESS: { label: 'In Progress', bg: Colors.primaryLight, text: Colors.primary },
  OVERDUE: { label: 'Overdue', bg: Colors.errorLight, text: Colors.error },
  UPCOMING: { label: 'Upcoming', bg: '#EFF6FF', text: '#2563EB' },
  CHECKED_IN: { label: 'Checked In', bg: '#F0FDF4', text: '#16A34A' },
  NOT_STARTED: { label: 'Not Started', bg: Colors.gray100, text: Colors.gray500 },
};

export const StatusBadge = memo(({ status, size = 'sm' }: StatusBadgeProps) => {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.PENDING;

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: config.bg },
        size === 'md' && styles.badgeMd,
      ]}>
      <Text
        style={[
          styles.label,
          { color: config.text },
          size === 'md' && styles.labelMd,
        ]}>
        {config.label}
      </Text>
    </View>
  );
});

StatusBadge.displayName = 'StatusBadge';

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  badgeMd: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  label: {
    ...Typography.captionBold,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  labelMd: {
    ...Typography.labelSM,
  },
});
