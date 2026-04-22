import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Shadow } from '../theme';

// ─── Detail Screen Header Component ───────────────────────────────────────────

interface DetailScreenHeaderProps {
  title: string;
  onBack: () => void;
}

export const DetailScreenHeader = memo(({ title, onBack }: DetailScreenHeaderProps) => (
  <View style={styles.navHeader}>
    <TouchableOpacity style={styles.backButton} onPress={onBack}>
      <Text style={styles.backIcon}>←</Text>
    </TouchableOpacity>
    <Text style={styles.navTitle}>{title}</Text>
    <View style={{ width: 36 }} />
  </View>
));

DetailScreenHeader.displayName = 'DetailScreenHeader';

const styles = StyleSheet.create({
  navHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
    ...Shadow.sm,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 18,
    color: Colors.gray700,
    fontWeight: '600',
  },
  navTitle: {
    ...Typography.headingSM,
    color: Colors.gray900,
  },
});
