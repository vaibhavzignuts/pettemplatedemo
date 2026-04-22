import React from 'react';
import {
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Colors, Typography, Spacing } from '../../../shared/theme';
import { DetailRow } from '../../../shared/components/DetailRow';
import { SectionCard } from '../../../shared/components/SectionCard';
import { DetailScreenHeader } from '../../../shared/components/DetailScreenHeader';
import { HeroCard } from '../../../shared/components/HeroCard';
import { formatEventDateTime } from '../utils/timelineUtils';
import type { RootStackParamList } from '../types/navigation';
import type { TaskEvent } from '../types/timeline';

// ─── Task Detail Screen ───────────────────────────────────────────────────────

type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetail'>;

export function TaskDetailScreen({ route, navigation }: Props) {
  const event = route.params.event as TaskEvent;
  const { payload } = event;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <DetailScreenHeader title="Task" onBack={() => navigation.goBack()} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        <HeroCard
          emoji="✅"
          title={event.title}
          date={formatEventDateTime(event.occurredAt)}
          status={event.status}
          backgroundColor={Colors.taskLight}
          borderColor={Colors.task + '30'}
        />

        {/* Task Details */}
        <SectionCard title="Task Details" emoji="📋">
          <DetailRow label="Type" value={payload?.taskType?.replace(/_/g, ' ') || 'General'} />
          {payload.assignedTo && (
            <DetailRow label="Assigned To" value={payload.assignedTo} />
          )}
          {payload.dueDate && (
            <DetailRow label="Due Date" value={formatEventDateTime(payload.dueDate)} />
          )}
        </SectionCard>

        {/* Notes */}
        {payload.notes ? (
          <SectionCard title="Notes" emoji="📝">
            <Text style={styles.notesText}>{payload.notes}</Text>
          </SectionCard>
        ) : null}

        {/* Summary */}
        {event.summary ? (
          <SectionCard title="Summary" emoji="💬">
            <Text style={styles.notesText}>{event.summary}</Text>
          </SectionCard>
        ) : null}

        {/* Actor */}
        {event.actor && (
          <SectionCard title="Recorded By" emoji="👤">
            {event.actor.name && <DetailRow label="Name" value={event.actor.name} />}
            <DetailRow label="Role" value={event.actor.role} />
          </SectionCard>
        )}

        <SectionCard title="Reference" emoji="🔗">
          <DetailRow label="Task ID" value={payload.taskId} />
        </SectionCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: Spacing.base, gap: Spacing.md },
  notesText: { ...Typography.bodyMD, color: Colors.gray700, lineHeight: 24 },
});
