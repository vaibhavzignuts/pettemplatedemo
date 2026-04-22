import React from 'react';
import {
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Alert,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../../shared/theme';
import { DetailRow } from '../../../shared/components/DetailRow';
import { SectionCard } from '../../../shared/components/SectionCard';
import { DetailScreenHeader } from '../../../shared/components/DetailScreenHeader';
import { HeroCard } from '../../../shared/components/HeroCard';
import { formatEventDateTime, formatFileSize } from '../utils/timelineUtils';
import type { RootStackParamList } from '../types/navigation';
import type { DocumentEvent } from '../types/timeline';

// ─── Document Detail Screen ───────────────────────────────────────────────────

type Props = NativeStackScreenProps<RootStackParamList, 'DocumentDetail'>;

const MIME_EMOJI: Record<string, string> = {
  'application/pdf': '📕',
  'image/jpeg': '🖼️',
  'image/png': '🖼️',
  'image/dicom': '🩻',
  default: '📄',
};

export function DocumentDetailScreen({ route, navigation }: Props) {
  const event = route.params.event as DocumentEvent;
  const { payload } = event;

  const fileEmoji = MIME_EMOJI[payload.mimeType ?? ''] ?? MIME_EMOJI.default;

  const handleDownload = () => {
    Alert.alert(
      'Download Document',
      `"${payload.fileName}" would open in your document viewer.\n\nIn production, this integrates with your file storage provider.`,
      [{ text: 'OK' }],
    );
  };

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <DetailScreenHeader title="Document" onBack={() => navigation.goBack()} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        <HeroCard
          emoji={fileEmoji}
          title={event.title}
          date={formatEventDateTime(event.occurredAt)}
          status={event.status}
          backgroundColor={Colors.documentLight}
          borderColor={Colors.document + '30'}
        />

        {/* File Info */}
        <SectionCard title="File Details" emoji="📂">
          <DetailRow label="File Name" value={payload.fileName || 'Unknown'} />
          <DetailRow
            label="Type"
            value={payload?.documentType?.replace(/_/g, ' ') || 'Unknown'}
          />
          <DetailRow label="Size" value={formatFileSize(payload.fileSize)} />
          {payload.mimeType && (
            <DetailRow label="Format" value={payload.mimeType} />
          )}
          {payload.uploadedBy && (
            <DetailRow label="Uploaded By" value={payload.uploadedBy} />
          )}
        </SectionCard>

        {/* Summary */}
        {event.summary ? (
          <SectionCard title="Description" emoji="📝">
            <Text style={styles.summaryText}>{event.summary}</Text>
          </SectionCard>
        ) : null}

        {/* Actor */}
        {event.actor && (
          <SectionCard title="Recorded By" emoji="👤">
            {event.actor.name && <DetailRow label="Name" value={event.actor.name} />}
            <DetailRow label="Role" value={event.actor.role} />
          </SectionCard>
        )}

        {/* Download CTA */}
        {payload.fileUrl ? (
          <TouchableOpacity
            style={styles.downloadButton}
            onPress={handleDownload}
            activeOpacity={0.8}>
            <Text style={styles.downloadEmoji}>⬇️</Text>
            <Text style={styles.downloadText}>Open Document</Text>
          </TouchableOpacity>
        ) : null}

        <SectionCard title="Reference" emoji="🔗">
          <DetailRow label="Document ID" value={payload.documentId} />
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
  downloadButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    ...Shadow.md,
  },
  downloadEmoji: { fontSize: 20 },
  downloadText: { ...Typography.headingSM, color: Colors.white },
});
