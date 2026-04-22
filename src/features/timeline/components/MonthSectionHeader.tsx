import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing } from '../../../shared/theme';

// ─── Month Section Header ─────────────────────────────────────────────────────

interface MonthSectionHeaderProps {
  label: string;
  count: number;
}

export const MonthSectionHeader = memo(({ label, count }: MonthSectionHeaderProps) => (
  <View style={styles.container}>
    <View style={styles.line} />
    <View style={styles.labelContainer}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.countBadge}>
        <Text style={styles.countText}>{count}</Text>
      </View>
    </View>
    <View style={styles.line} />
  </View>
));

MonthSectionHeader.displayName = 'MonthSectionHeader';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.gray200,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  label: {
    ...Typography.labelMD,
    color: Colors.gray500,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  countBadge: {
    backgroundColor: Colors.gray200,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  countText: {
    ...Typography.captionBold,
    color: Colors.gray600,
  },
});
