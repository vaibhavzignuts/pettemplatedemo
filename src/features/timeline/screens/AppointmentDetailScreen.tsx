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
import type { AppointmentEvent } from '../types/timeline';

// ─── Appointment Detail Screen ────────────────────────────────────────────────

type Props = NativeStackScreenProps<RootStackParamList, 'AppointmentDetail'>;

export function AppointmentDetailScreen({ route, navigation }: Props) {
  const event = route.params.event as AppointmentEvent;
  const { payload } = event;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <DetailScreenHeader title="Appointment" onBack={() => navigation.goBack()} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        <HeroCard
          emoji="🩺"
          title={event.title}
          date={formatEventDateTime(event.occurredAt)}
          status={event.status}
          backgroundColor={Colors.appointmentLight}
          borderColor={Colors.appointment + '30'}
        />

        {/* Appointment Info */}
        <SectionCard title="Appointment Details" emoji="📋">
          <DetailRow label="Service" value={payload.serviceName} />
          <DetailRow label="Speciality" value={payload.specialityName} />
          <DetailRow label="Reason" value={payload.reason || 'Not specified'} />
          <DetailRow
            label="Payment"
            value={payload.paymentStatus}
            valueColor={
              payload.paymentStatus === 'PAID'
                ? Colors.success
                : Colors.warning
            }
          />
        </SectionCard>

        {/* Care Team */}
        <SectionCard title="Care Team" emoji="👨‍⚕️">
          <DetailRow label="Lead Vet" value={payload.leadName} />
          {payload.supportStaffNames.length > 0 && (
            <DetailRow
              label="Support Staff"
              value={payload.supportStaffNames.join(', ')}
            />
          )}
        </SectionCard>

        {/* Summary */}
        {event.summary ? (
          <SectionCard title="Notes" emoji="📝">
            <Text style={styles.summaryText}>{event?.summary}</Text>
          </SectionCard>
        ) : null}

        {/* IDs */}
        <SectionCard title="Reference" emoji="🔗">
          <DetailRow label="Appointment ID" value={payload.appointmentId} />
        </SectionCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: Spacing.base, gap: Spacing.md },
  summaryText: { ...Typography.bodyMD, color: Colors.gray700, lineHeight: 24 },
});
