import React, { memo, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../../shared/theme';
import { EVENT_TYPE_CONFIG } from '../../../shared/constants/eventConfig';
import type { TimelineFilter } from '../types/timeline';

// ─── Filter Bar ───────────────────────────────────────────────────────────────

interface FilterBarProps {
  activeFilter: TimelineFilter;
  onFilterChange: (filter: TimelineFilter) => void;
  eventCounts?: Partial<Record<TimelineFilter, number>>;
}

interface FilterChipProps {
  label: string;
  emoji?: string;
  count?: number;
  isActive: boolean;
  color: string;
  onPress: () => void;
}

const FilterChip = memo(
  ({ label, emoji, count, isActive, color, onPress }: FilterChipProps) => (
    <TouchableOpacity
      style={[
        styles.chip,
        isActive && { backgroundColor: color, borderColor: color },
      ]}
      onPress={onPress}
      activeOpacity={0.75}>
      {emoji ? (
        <Text style={styles.chipEmoji}>{emoji}</Text>
      ) : null}
      <Text
        style={[
          styles.chipLabel,
          isActive && styles.chipLabelActive,
        ]}>
        {label}
      </Text>
      {count !== undefined ? (
        <View
          style={[
            styles.countBadge,
            isActive ? styles.countBadgeActive : null,
          ]}>
          <Text
            style={[
              styles.countText,
              isActive && styles.countTextActive,
            ]}>
            {count}
          </Text>
        </View>
      ) : null}
    </TouchableOpacity>
  ),
);

FilterChip.displayName = 'FilterChip';

const FILTERS: Array<{
  key: TimelineFilter;
  label: string;
  emoji?: string;
  color: string;
}> = [
  { key: 'ALL', label: 'All', color: Colors.gray800 },
  {
    key: 'APPOINTMENT',
    label: EVENT_TYPE_CONFIG.APPOINTMENT.filterLabel,
    emoji: EVENT_TYPE_CONFIG.APPOINTMENT.emoji,
    color: EVENT_TYPE_CONFIG.APPOINTMENT.color,
  },
  {
    key: 'TASK',
    label: EVENT_TYPE_CONFIG.TASK.filterLabel,
    emoji: EVENT_TYPE_CONFIG.TASK.emoji,
    color: EVENT_TYPE_CONFIG.TASK.color,
  },
  {
    key: 'FORM_SUBMISSION',
    label: EVENT_TYPE_CONFIG.FORM_SUBMISSION.filterLabel,
    emoji: EVENT_TYPE_CONFIG.FORM_SUBMISSION.emoji,
    color: EVENT_TYPE_CONFIG.FORM_SUBMISSION.color,
  },
  {
    key: 'DOCUMENT',
    label: EVENT_TYPE_CONFIG.DOCUMENT.filterLabel,
    emoji: EVENT_TYPE_CONFIG.DOCUMENT.emoji,
    color: EVENT_TYPE_CONFIG.DOCUMENT.color,
  },
];

export const FilterBar = memo(
  ({ activeFilter, onFilterChange, eventCounts }: FilterBarProps) => {
    const handlePress = useCallback(
      (filter: TimelineFilter) => {
        onFilterChange(filter);
      },
      [onFilterChange],
    );

    return (
      <View style={styles.wrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.container}
          bounces={false}>
          {FILTERS.map(f => (
            <FilterChip
              key={f.key}
              label={f.label}
              emoji={f.emoji}
              count={eventCounts?.[f.key]}
              isActive={activeFilter === f.key}
              color={f.color}
              onPress={() => handlePress(f.key)}
            />
          ))}
        </ScrollView>
      </View>
    );
  },
);

FilterBar.displayName = 'FilterBar';

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
    ...Shadow.sm,
  },
  container: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
    flexDirection: 'row',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.gray100,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1.5,
    borderColor: 'transparent',
    gap: 5,
  },
  chipEmoji: {
    fontSize: 13,
  },
  chipLabel: {
    ...Typography.labelMD,
    color: Colors.gray600,
  },
  chipLabelActive: {
    color: Colors.white,
  },
  countBadge: {
    backgroundColor: Colors.gray300,
    borderRadius: Radius.full,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  countBadgeActive: {
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  countText: {
    ...Typography.captionBold,
    color: Colors.gray700,
  },
  countTextActive: {
    color: Colors.white,
  },
});
