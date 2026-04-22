import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../../shared/theme';
import { TimelineEventCard } from '../components/TimelineEventCard';
import { FilterBar } from '../components/FilterBar';
import { SearchBar } from '../components/SearchBar';
import { MonthSectionHeader } from '../components/MonthSectionHeader';
import { TimelineSkeletonList } from '../../../shared/components/SkeletonLoader';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ErrorState } from '../../../shared/components/ErrorState';
import { Avatar } from '../../../shared/components/Avatar';
import { useTimeline } from '../hooks/useTimeline';
import { useCompanionStore } from '../../companions/store/companionStore';
import { groupTimelineByMonth } from '../utils/timelineUtils';
import { getSpeciesEmoji } from '../../../shared/constants/eventConfig';
import type { RootStackParamList } from '../types/navigation';
import type { TimelineEvent, TimelineFilter } from '../types/timeline';

// ─── Timeline Screen ──────────────────────────────────────────────────────────

type Props = NativeStackScreenProps<RootStackParamList, 'Timeline'>;

type ListItem =
  | { kind: 'header'; monthLabel: string; count: number; key: string }
  | { kind: 'event'; event: TimelineEvent; key: string };

export function TimelineScreen({ route, navigation }: Props) {
  const { companionId } = route.params;

  const companion = useCompanionStore((s: any) =>
    s.companions.find((c: any) => c.id === companionId),
  );

  const {
    events,
    totalCount,
    activeFilter,
    searchQuery,
    isLoading,
    isRefreshing,
    error,
    setFilter,
    setSearchQuery,
    onRefresh,
    retry,
  } = useTimeline(companionId);

  // ── Event counts per filter ───────────────────────────────────────────────

  const eventCounts = useMemo(() => {
    const counts: Partial<Record<TimelineFilter, number>> = {
      ALL: totalCount,
    };
    // Count from all events in store
    return counts;
  }, [totalCount]);

  // ── Flatten grouped events into FlatList data ─────────────────────────────

  const listData = useMemo((): ListItem[] => {
    const groups = groupTimelineByMonth(events);
    const items: ListItem[] = [];
    for (const group of groups) {
      items.push({
        kind: 'header',
        monthLabel: group.monthLabel,
        count: group.events.length,
        key: `header-${group.monthKey}`,
      });
      for (const event of group.events) {
        items.push({ kind: 'event', event, key: event.id });
      }
    }
    return items;
  }, [events]);

  // ── Navigation ────────────────────────────────────────────────────────────

  const handleEventPress = useCallback(
    (event: TimelineEvent) => {
      switch (event.type) {
        case 'APPOINTMENT':
          navigation.navigate('AppointmentDetail', { event });
          break;
        case 'TASK':
          navigation.navigate('TaskDetail', { event });
          break;
        case 'FORM_SUBMISSION':
          navigation.navigate('FormDetail', { event });
          break;
        case 'DOCUMENT':
          navigation.navigate('DocumentDetail', { event });
          break;
      }
    },
    [navigation],
  );

  // ── Render ────────────────────────────────────────────────────────────────

  const renderItem = useCallback(
    ({ item }: { item: ListItem }) => {
      if (item.kind === 'header') {
        return (
          <MonthSectionHeader label={item.monthLabel} count={item.count} />
        );
      }
      return (
        <TimelineEventCard event={item.event} onPress={handleEventPress} />
      );
    },
    [handleEventPress],
  );

  const keyExtractor = useCallback((item: ListItem) => item.key, []);

  const speciesEmoji = companion ? getSpeciesEmoji(companion.species) : '🐾';

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          {companion ? (
            <>
              <Avatar
                uri={companion.photoUrl}
                name={companion.name}
                size={40}
                emoji={!companion.photoUrl ? speciesEmoji : undefined}
              />
              <View style={styles.headerInfo}>
                <Text style={styles.headerName}>{companion.name}</Text>
                <Text style={styles.headerMeta}>
                  {companion.species} · {companion.breed}
                </Text>
              </View>
            </>
          ) : (
            <Text style={styles.headerName}>Health Timeline</Text>
          )}
        </View>

        <View style={styles.headerRight}>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{totalCount}</Text>
          </View>
        </View>
      </View>

      {/* Search */}
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

      {/* Filter Bar */}
      <FilterBar
        activeFilter={activeFilter}
        onFilterChange={setFilter}
        eventCounts={eventCounts}
      />

      {/* Content */}
      {isLoading ? (
        <TimelineSkeletonList />
      ) : error ? (
        <ErrorState message={error} onRetry={retry} />
      ) : events.length === 0 ? (
        <EmptyState
          emoji={activeFilter !== 'ALL' || searchQuery ? '🔍' : '📋'}
          title={
            searchQuery
              ? 'No results found'
              : activeFilter !== 'ALL'
              ? 'No events of this type'
              : 'No timeline events yet'
          }
          subtitle={
            searchQuery
              ? `No events match "${searchQuery}"`
              : activeFilter !== 'ALL'
              ? 'Try selecting a different filter'
              : 'Health events will appear here as they are recorded'
          }
          actionLabel={
            searchQuery || activeFilter !== 'ALL' ? 'Clear filters' : undefined
          }
          onAction={
            searchQuery || activeFilter !== 'ALL'
              ? () => {
                  setSearchQuery('');
                  setFilter('ALL');
                }
              : undefined
          }
        />
      ) : (
        <FlatList
          data={listData}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={Colors.primary}
              colors={[Colors.primary]}
            />
          }
          removeClippedSubviews
          maxToRenderPerBatch={10}
          windowSize={10}
          initialNumToRender={8}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
    gap: Spacing.md,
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
  headerCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  headerInfo: {
    flex: 1,
  },
  headerName: {
    ...Typography.headingSM,
    color: Colors.gray900,
  },
  headerMeta: {
    ...Typography.caption,
    color: Colors.gray500,
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  countBadge: {
    backgroundColor: Colors.primaryLight,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  countText: {
    ...Typography.labelSM,
    color: Colors.primary,
  },
  listContent: {
    paddingTop: Spacing.sm,
  },
});
