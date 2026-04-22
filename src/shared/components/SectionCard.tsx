import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';

// ─── Section Card Component ───────────────────────────────────────────────────

interface SectionCardProps {
  title: string;
  emoji: string;
  children: React.ReactNode;
}

export const SectionCard = memo(({ title, emoji, children }: SectionCardProps) => (
  <View style={styles.sectionCard}>
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionEmoji}>{emoji}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    {children}
  </View>
));

SectionCard.displayName = 'SectionCard';

const styles = StyleSheet.create({
  sectionCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    gap: Spacing.sm,
    ...Shadow.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xs,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
  },
  sectionEmoji: {
    fontSize: 18,
  },
  sectionTitle: {
    ...Typography.headingSM,
    color: Colors.gray800,
  },
});
