import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Colors, Typography, Spacing } from '../../../shared/theme';
import { DetailRow } from '../../../shared/components/DetailRow';
import { SectionCard } from '../../../shared/components/SectionCard';
import { DetailScreenHeader } from '../../../shared/components/DetailScreenHeader';
import { HeroCard } from '../../../shared/components/HeroCard';
import { formatEventDateTime } from '../utils/timelineUtils';
import type { RootStackParamList } from '../types/navigation';
import type { FormSubmissionEvent } from '../types/timeline';

// ─── Form Detail Screen ───────────────────────────────────────────────────────

type Props = NativeStackScreenProps<RootStackParamList, 'FormDetail'>;

export function FormDetailScreen({ route, navigation }: Props) {
  const event = route.params.event as FormSubmissionEvent;
  const { payload } = event;
  const [showAllAnswers, setShowAllAnswers] = useState(false);

  const answerEntries = Object.entries(payload.answers).filter(
    ([, v]) => v && typeof v === 'string' && v.trim(),
  );
  const visibleAnswers = showAllAnswers ? answerEntries : answerEntries.slice(0, 6);

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <DetailScreenHeader title="Form Submission" onBack={() => navigation.goBack()} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        <HeroCard
          emoji="📋"
          title={event.title}
          date={formatEventDateTime(event.occurredAt)}
          status={event.status}
          backgroundColor={Colors.formLight}
          borderColor={Colors.form + '30'}
        />

        {/* Form Info */}
        <SectionCard title="Form Details" emoji="📄">
          <DetailRow label="Form Name" value={payload.formName} />
          <DetailRow label="Category" value={payload.formCategory} />
          <DetailRow label="Version" value={`v${payload.formVersion}`} />
          {payload.appointmentId && (
            <DetailRow label="Linked Appointment" value={payload.appointmentId} />
          )}
        </SectionCard>

        {/* Signing */}
        {payload.signing && (
          <SectionCard title="Signing Status" emoji="✍️">
            <DetailRow label="Required" value={payload.signing.required ? 'Yes' : 'No'} />
            <DetailRow
              label="Status"
              value={payload?.signing.status?.replace(/_/g, ' ')}
            />
            <DetailRow label="Provider" value={payload.signing.provider} />
            {payload.signing.signer && (
              <>
                <DetailRow label="Signer Email" value={payload.signing.signer.email} />
                <DetailRow label="Signer Role" value={payload.signing.signer.role} />
              </>
            )}
          </SectionCard>
        )}

        {/* Actor */}
        {event.actor && (
          <SectionCard title="Submitted By" emoji="👤">
            {event.actor.name && <DetailRow label="Name" value={event.actor.name} />}
            <DetailRow label="Role" value={event.actor.role} />
          </SectionCard>
        )}

        {/* Answers */}
        {answerEntries.length > 0 && (
          <SectionCard title="Form Answers" emoji="📝">
            {visibleAnswers.map(([key, value]) => (
              <View key={key} style={styles.answerRow}>
                <Text style={styles.answerKey}>
                  {key.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                </Text>
                <Text style={styles.answerValue}>{String(value)}</Text>
              </View>
            ))}
            {answerEntries.length > 6 && (
              <TouchableOpacity
                style={styles.showMoreButton}
                onPress={() => setShowAllAnswers(v => !v)}>
                <Text style={styles.showMoreText}>
                  {showAllAnswers
                    ? 'Show less'
                    : `Show ${answerEntries.length - 6} more answers`}
                </Text>
              </TouchableOpacity>
            )}
          </SectionCard>
        )}

        <SectionCard title="Reference" emoji="🔗">
          <DetailRow label="Submission ID" value={payload.submissionId} />
          <DetailRow label="Form ID" value={payload.formId} />
        </SectionCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: Spacing.base, gap: Spacing.md },
  answerRow: {
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray50,
  },
  answerKey: {
    ...Typography.labelSM,
    color: Colors.gray500,
    marginBottom: 2,
  },
  answerValue: {
    ...Typography.bodyMD,
    color: Colors.gray800,
  },
  showMoreButton: {
    paddingVertical: Spacing.sm,
    alignItems: 'center',
  },
  showMoreText: {
    ...Typography.labelMD,
    color: Colors.primary,
  },
});
