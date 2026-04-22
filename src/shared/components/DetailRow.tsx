import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing } from '../theme';

// ─── Detail Row Component ─────────────────────────────────────────────────────

interface DetailRowProps {
  label: string;
  value: string;
  valueColor?: string;
}

export const DetailRow = memo(({ label, value, valueColor }: DetailRowProps) => (
  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={[styles.detailValue, valueColor ? { color: valueColor } : null]}>
      {value}
    </Text>
  </View>
));

DetailRow.displayName = 'DetailRow';

const styles = StyleSheet.create({
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: Spacing.xs,
    gap: Spacing.md,
  },
  detailLabel: {
    ...Typography.labelMD,
    color: Colors.gray500,
    flex: 1,
  },
  detailValue: {
    ...Typography.bodyMD,
    color: Colors.gray800,
    flex: 2,
    textAlign: 'right',
  },
});
