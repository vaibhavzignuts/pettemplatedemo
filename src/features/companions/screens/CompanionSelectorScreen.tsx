import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../../shared/theme';
import { Avatar } from '../../../shared/components/Avatar';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ErrorState } from '../../../shared/components/ErrorState';
import { CompanionSkeletonRow } from '../../../shared/components/SkeletonLoader';
import { useCompanions } from '../hooks/useCompanions';
import { calculateAge } from '../../timeline/utils/timelineUtils';
import { getSpeciesEmoji } from '../../../shared/constants/eventConfig';
import type { RootStackParamList } from '../../timeline/types/navigation';
import type { Companion } from '../types/companion';

// ─── Companion Selector Screen ────────────────────────────────────────────────

type Props = NativeStackScreenProps<RootStackParamList, 'CompanionSelector'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - Spacing.base * 2 - Spacing.md) / 2;

interface CompanionCardProps {
  companion: Companion;
  isSelected: boolean;
  onPress: (id: string) => void;
}

const CompanionCard = React.memo(
  ({ companion, isSelected, onPress }: CompanionCardProps) => {
    const handlePress = useCallback(() => {
      onPress(companion.id);
    }, [companion.id, onPress]);

    const speciesEmoji = getSpeciesEmoji(companion.species);
    const age = calculateAge(companion.birthDate);

    return (
      <TouchableOpacity
        style={[styles.card, isSelected && styles.cardSelected]}
        onPress={handlePress}
        activeOpacity={0.8}>

        {/* Selected checkmark badge */}
        {isSelected && (
          <View style={styles.selectedBadge}>
            <Text style={styles.selectedBadgeCheck}>✓</Text>
          </View>
        )}

        {/* Avatar with ring */}
        <View style={styles.avatarWrapper}>
          {isSelected && <View style={styles.selectedRing} />}
          <Avatar
            uri={companion.photoUrl}
            name={companion.name}
            size={72}
            emoji={!companion.photoUrl ? speciesEmoji : undefined}
          />
        </View>

        {/* Name */}
        <Text
          style={[styles.name, isSelected && styles.nameSelected]}
          numberOfLines={1}>
          {companion.name}
        </Text>

        {/* Species + breed */}
        <Text style={styles.species}>
          {speciesEmoji} {companion.species}
        </Text>
        <Text style={styles.breed} numberOfLines={1}>
          {companion.breed}
        </Text>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Tags row */}
        <View style={styles.tagsRow}>
          <View style={[styles.tag, isSelected && styles.tagSelected]}>
            <Text style={[styles.tagText, isSelected && styles.tagTextSelected]}>
              🎂 {age}
            </Text>
          </View>
          {companion.isNeutered && (
            <View style={[styles.tag, isSelected && styles.tagSelected]}>
              <Text style={[styles.tagText, isSelected && styles.tagTextSelected]}>
                ✂️ Neutered
              </Text>
            </View>
          )}
        </View>

        {/* Owner row */}
        <View style={styles.ownerRow}>
          <Text style={styles.ownerIcon}>👤</Text>
          <Text style={styles.owner} numberOfLines={1}>
            {companion.ownerName}
          </Text>
        </View>
      </TouchableOpacity>
    );
  },
);

CompanionCard.displayName = 'CompanionCard';

export function CompanionSelectorScreen({ navigation }: Props) {
  const { companions, selectedCompanionId, isLoading, error, selectCompanion, retry } =
    useCompanions();

  const handleSelectAndNavigate = useCallback(
    (id: string) => {
      selectCompanion(id);
      navigation.navigate('Timeline', { companionId: id });
    },
    [selectCompanion, navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: Companion }) => (
      <CompanionCard
        companion={item}
        isSelected={item.id === selectedCompanionId}
        onPress={handleSelectAndNavigate}
      />
    ),
    [selectedCompanionId, handleSelectAndNavigate],
  );

  const keyExtractor = useCallback((item: Companion) => item.id, []);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.screen}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Companions</Text>
          <Text style={styles.headerSubtitle}>
            Select a companion to view their health timeline
          </Text>
        </View>
        <CompanionSkeletonRow />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.screen}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        <ErrorState message={error} onRetry={retry} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerEyebrowRow}>
          <Text style={styles.headerEyebrow}>PetTimeline</Text>
          <View style={styles.headerEyebrowPill}>
            <View style={styles.headerEyebrowPillDot} />
            <Text style={styles.headerEyebrowPillText}>
              {companions.length} companion{companions.length !== 1 ? 's' : ''}
            </Text>
          </View>
        </View>
        <Text style={styles.headerTitle}>My Companions</Text>
        <Text style={styles.headerSubtitle}>
          Select a companion to view their health history
        </Text>
      </View>

      {/* Companion Grid */}
      {companions.length === 0 ? (
        <EmptyState
          emoji="🐾"
          title="No companions yet"
          subtitle="Add a companion to start tracking their health timeline."
        />
      ) : (
        <FlatList
          data={companions}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={<View style={{ height: Spacing['3xl'] }} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  // ── Header ──────────────────────────────────────────────────────────────
  header: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  headerEyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  headerEyebrow: {
    ...Typography.labelSM,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1.4,
    fontWeight: '700',
  },
  headerEyebrowPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.primaryLight,
    borderRadius: Radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  headerEyebrowPillDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  headerEyebrowPillText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 11,
  },
  headerTitle: {
    ...Typography.headingXL,
    color: Colors.gray900,
    marginBottom: Spacing.xs,
    fontWeight: '800',
  },
  headerSubtitle: {
    ...Typography.bodyMD,
    color: Colors.gray500,
    lineHeight: 20,
  },

  // ── List Layout ──────────────────────────────────────────────────────────
  listContent: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.sm,
  },
  columnWrapper: {
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },

  // ── Companion Card ────────────────────────────────────────────────────────
  card: {
    width: CARD_WIDTH,
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.gray100,
    position: 'relative',
    ...Shadow.md,
  },
  cardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
    // Slightly elevated shadow when selected
    shadowColor: Colors.primary,
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },

  // Selected badge (top-right checkmark)
  selectedBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    shadowColor: Colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  selectedBadgeCheck: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 14,
  },

  // Avatar area
  avatarWrapper: {
    position: 'relative',
    marginBottom: Spacing.md,
    marginTop: Spacing.xs,
  },
  selectedRing: {
    position: 'absolute',
    top: -5,
    left: -5,
    right: -5,
    bottom: -5,
    borderRadius: 46,
    borderWidth: 2.5,
    borderColor: Colors.primary,
    opacity: 0.6,
  },

  // Text
  name: {
    ...Typography.headingSM,
    color: Colors.gray900,
    marginBottom: 3,
    textAlign: 'center',
    fontWeight: '700',
  },
  nameSelected: {
    color: Colors.primary,
  },
  species: {
    ...Typography.bodyMD,
    color: Colors.gray600,
    marginBottom: 2,
    textAlign: 'center',
    fontWeight: '500',
  },
  breed: {
    ...Typography.bodySM,
    color: Colors.gray400,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },

  // Divider
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.gray100,
    marginBottom: Spacing.sm,
  },

  // Tags
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  tag: {
    backgroundColor: Colors.gray100,
    borderRadius: Radius.full,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: Colors.gray200,
  },
  tagSelected: {
    backgroundColor: Colors.white,
    borderColor: Colors.primary,
  },
  tagText: {
    ...Typography.caption,
    color: Colors.gray600,
    fontSize: 10,
    fontWeight: '500',
  },
  tagTextSelected: {
    color: Colors.primary,
    fontWeight: '600',
  },

  // Owner
  ownerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ownerIcon: {
    fontSize: 11,
  },
  owner: {
    ...Typography.caption,
    color: Colors.gray400,
    textAlign: 'center',
    fontSize: 11,
  },
});