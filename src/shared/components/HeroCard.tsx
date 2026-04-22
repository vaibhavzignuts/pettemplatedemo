import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';
import { StatusBadge } from './StatusBadge';
import type { EventStatus } from '../../features/timeline/types/timeline';

// ─── Hero Card Component ──────────────────────────────────────────────────────

interface HeroCardProps {
  emoji: string;
  title: string;
  date: string;
  status: EventStatus;
  backgroundColor: string;
  borderColor: string;
}

export const HeroCard = memo(({
  emoji,
  title,
  date,
  status,
  backgroundColor,
  borderColor,
}: HeroCardProps) => (
  <View style={[styles.heroCard, { backgroundColor, borderColor }]}>
    <View style={styles.heroIconBadge}>
      <Text style={styles.heroEmoji}>{emoji}</Text>
    </View>
    <Text style={styles.heroTitle}>{title}</Text>
    <Text style={styles.heroDate}>{date}</Text>
    <StatusBadge status={status} size="md" />
  </View>
));

HeroCard.displayName = 'HeroCard';

const styles = StyleSheet.create({
  heroCard: {
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
  },
  heroIconBadge: {
    width: 72,
    height: 72,
    borderRadius: Radius.xl,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  heroEmoji: {
    fontSize: 36,
  },
  heroTitle: {
    ...Typography.headingLG,
    color: Colors.gray900,
    textAlign: 'center',
  },
  heroDate: {
    ...Typography.bodyMD,
    color: Colors.gray500,
  },
});
