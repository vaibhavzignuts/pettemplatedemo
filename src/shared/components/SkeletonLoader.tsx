import React, { useEffect, useRef, memo } from 'react';
import { View, Animated, StyleSheet, Dimensions } from 'react-native';
import { Colors, Spacing, Radius } from '../theme';

// ─── Skeleton Loader ──────────────────────────────────────────────────────────

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface SkeletonBoxProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: object;
}

const SkeletonBox = memo(
  ({ width = '100%', height = 16, borderRadius = Radius.sm, style }: SkeletonBoxProps) => {
    const opacity = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
      const animation = Animated.loop(
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.3,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
      );
      animation.start();
      return () => animation.stop();
    }, [opacity]);

    return (
      <Animated.View
        style={[
          {
            width,
            height,
            borderRadius,
            backgroundColor: Colors.gray200,
            opacity,
          },
          style,
        ]}
      />
    );
  },
);

SkeletonBox.displayName = 'SkeletonBox';

// ─── Timeline Card Skeleton ───────────────────────────────────────────────────

const TimelineCardSkeleton = memo(() => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <SkeletonBox width={40} height={40} borderRadius={Radius.md} />
      <View style={styles.cardHeaderText}>
        <SkeletonBox width="60%" height={14} />
        <View style={{ height: Spacing.xs }} />
        <SkeletonBox width="40%" height={12} />
      </View>
      <SkeletonBox width={64} height={22} borderRadius={Radius.full} />
    </View>
    <View style={{ height: Spacing.sm }} />
    <SkeletonBox width="90%" height={13} />
    <View style={{ height: Spacing.xs }} />
    <SkeletonBox width="70%" height={13} />
  </View>
));

TimelineCardSkeleton.displayName = 'TimelineCardSkeleton';

// ─── Companion Card Skeleton ──────────────────────────────────────────────────

const CompanionCardSkeleton = memo(() => (
  <View style={styles.companionCard}>
    <SkeletonBox width={72} height={72} borderRadius={36} />
    <View style={{ height: Spacing.sm }} />
    <SkeletonBox width={80} height={14} />
    <View style={{ height: Spacing.xs }} />
    <SkeletonBox width={60} height={12} />
  </View>
));

CompanionCardSkeleton.displayName = 'CompanionCardSkeleton';

// ─── Exports ──────────────────────────────────────────────────────────────────

export function TimelineSkeletonList() {
  return (
    <View style={styles.container}>
      {Array.from({ length: 5 }).map((_, i) => (
        <TimelineCardSkeleton key={i} />
      ))}
    </View>
  );
}

export function CompanionSkeletonRow() {
  return (
    <View style={styles.companionRow}>
      {Array.from({ length: 3 }).map((_, i) => (
        <CompanionCardSkeleton key={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.base,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    marginBottom: Spacing.md,
    ...{
      shadowColor: Colors.black,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    },
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  cardHeaderText: {
    flex: 1,
  },
  companionRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.base,
    gap: Spacing.md,
  },
  companionCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    alignItems: 'center',
    width: (SCREEN_WIDTH - Spacing.base * 2 - Spacing.md * 2) / 3,
    ...{
      shadowColor: Colors.black,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    },
  },
});
