import React, { memo, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../../shared/theme';
import { Avatar } from '../../../shared/components/Avatar';
import { EVENT_TYPE_CONFIG } from '../../../shared/constants/eventConfig';
import { formatEventDateTime } from '../utils/timelineUtils';
import type {
  TimelineEvent,
  AppointmentEvent,
  TaskEvent,
  FormSubmissionEvent,
  DocumentEvent,
} from '../types/timeline';

// ─── Polymorphic Timeline Event Card (Enhanced) ────────────────────────────────

interface TimelineEventCardProps {
  event: TimelineEvent;
  onPress: (event: TimelineEvent) => void;
}

// ── Appointment Card ──────────────────────────────────────────────────────────

const AppointmentCard = memo(
  ({ event, onPress }: { event: AppointmentEvent; onPress: () => void }) => {
    return (
      <TouchableOpacity
        style={styles.appointmentCard}
        onPress={onPress}
        activeOpacity={0.82}>

        {/* Left: Image Panel */}
        <View style={styles.appointmentImagePanel}>
          <Text style={styles.appointmentImageEmoji}>🏥</Text>
          {/* Subtle decorative dot strip */}
          <View style={styles.appointmentImageDot} />
          <View style={[styles.appointmentImageDot, styles.appointmentImageDotMid]} />
          <View style={[styles.appointmentImageDot, styles.appointmentImageDotBottom]} />
        </View>

        {/* Right: Content */}
        <View style={styles.appointmentContent}>

          {/* Header row: title + status pill */}
          <View style={styles.appointmentHeaderRow}>
            <Text style={styles.appointmentTitle} numberOfLines={2}>
              {event.title}
            </Text>
            <View style={styles.appointmentStatusPill}>
              <View style={styles.appointmentStatusDot} />
              <Text style={styles.appointmentStatusText}>Upcoming</Text>
            </View>
          </View>

          {/* Clinic info */}
          <View style={styles.appointmentMeta}>
            <Text style={styles.appointmentMetaIcon}>🏨</Text>
            <Text style={styles.appointmentHospital} numberOfLines={1}>
              SMPC Cardiac Hospital
            </Text>
          </View>

          <View style={styles.appointmentMeta}>
            <Text style={styles.appointmentMetaIcon}>🩺</Text>
            <Text style={styles.appointmentSpeciality} numberOfLines={1}>
              {event.payload.specialityName}
            </Text>
          </View>

          {/* Date chip */}
          <View style={styles.appointmentDateChip}>
            <Text style={styles.appointmentDateIcon}>📅</Text>
            <Text style={styles.appointmentDate}>
              {formatEventDateTime(event.occurredAt)}
            </Text>
          </View>

          {/* Divider */}
          {event.summary ? <View style={styles.divider} /> : null}

          {/* Note */}
          {event.summary ? (
            <View style={styles.appointmentNote}>
              <Text style={styles.appointmentNoteLabel}>📝 Note</Text>
              <Text style={styles.appointmentNoteText} numberOfLines={2}>
                {event.summary}
              </Text>
            </View>
          ) : null}

          {/* Action Buttons */}
          <View style={styles.appointmentActions}>
            <TouchableOpacity style={styles.appointmentButtonPrimary} activeOpacity={0.85}>
              <Text style={styles.appointmentButtonPrimaryIcon}>📍</Text>
              <Text style={styles.appointmentButtonPrimaryText}>Get directions</Text>
            </TouchableOpacity>
            <View style={styles.appointmentSecondaryButtons}>
              <TouchableOpacity style={styles.appointmentButtonSecondary} activeOpacity={0.8}>
                <Text style={styles.appointmentButtonSecondaryIcon}>💬</Text>
                <Text style={styles.appointmentButtonSecondaryText}>Chat</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.appointmentButtonSecondary} activeOpacity={0.8}>
                <Text style={styles.appointmentButtonSecondaryIcon}>✅</Text>
                <Text style={styles.appointmentButtonSecondaryText}>Check in</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  },
);
AppointmentCard.displayName = 'AppointmentCard';

// ── Task Card ─────────────────────────────────────────────────────────────────

const TaskCard = memo(
  ({ event, onPress }: { event: TaskEvent; onPress: () => void }) => {
    const config = EVENT_TYPE_CONFIG.TASK;

    return (
      <TouchableOpacity
        style={styles.taskCard}
        onPress={onPress}
        activeOpacity={0.82}>

        {/* Left: Avatar with ring */}
        <View style={styles.taskAvatarWrapper}>
          <View style={styles.taskAvatarRing}>
            <Avatar
              name={event.actor.name || 'Staff'}
              size={44}
              emoji={config.emoji}
            />
          </View>
          {/* Vertical connector line hint */}
          <View style={styles.taskConnectorLine} />
        </View>

        {/* Right: Content */}
        <View style={styles.taskContent}>

          {/* Title + priority badge */}
          <View style={styles.taskHeaderRow}>
            <Text style={styles.taskTitle} numberOfLines={2}>
              {event.title}
            </Text>
            <View style={styles.taskPriorityBadge}>
              <Text style={styles.taskPriorityText}>Task</Text>
            </View>
          </View>

          {/* Actor */}
          <View style={styles.taskActorRow}>
            <Text style={styles.taskActorLabel}>Assigned by </Text>
            <Text style={styles.taskActorName}>{event.actor.name || 'Staff'}</Text>
          </View>

          {/* Date */}
          <View style={styles.taskDateRow}>
            <Text style={styles.taskDateIcon}>🕐</Text>
            <Text style={styles.taskDate}>
              {formatEventDateTime(event.occurredAt)}
            </Text>
          </View>

          {/* Description */}
          {event.summary ? (
            <View style={styles.taskDescriptionBox}>
              <Text style={styles.taskDescription} numberOfLines={2}>
                {event.summary}
              </Text>
            </View>
          ) : null}

          {/* Complete Button */}
          <TouchableOpacity style={styles.taskCompleteButton} activeOpacity={0.85}>
            <Text style={styles.taskCompleteIcon}>✓</Text>
            <Text style={styles.taskCompleteButtonText}>Mark Complete</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  },
);
TaskCard.displayName = 'TaskCard';

// ── Document Card ─────────────────────────────────────────────────────────────

const DocumentCard = memo(
  ({ event, onPress }: { event: DocumentEvent; onPress: () => void }) => {
    const category = event.payload.category || 'Document';
    const subcategory = event.payload.subcategory || '';

    const getIcon = () => {
      if (category === 'HEALTH') {
        if (subcategory.includes('LAB')) return '🧪';
        if (subcategory.includes('HOSPITAL')) return '🏥';
        return '❤️';
      }
      if (subcategory.includes('HYGIENE')) return '🧼';
      if (subcategory.includes('DIETARY')) return '🍽️';
      return '👤';
    };

    const getCategoryLabel = () => {
      if (category === 'HEALTH') return 'Health';
      return category.charAt(0) + category.slice(1).toLowerCase();
    };

    return (
      <TouchableOpacity
        style={styles.documentCard}
        onPress={onPress}
        activeOpacity={0.82}>

        {/* Icon container with subtle bg tint */}
        <View style={styles.documentIconWrapper}>
          <View style={styles.documentIcon}>
            <Text style={styles.documentIconText}>{getIcon()}</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.documentContent}>
          <Text style={styles.documentTitle} numberOfLines={1}>
            {getCategoryLabel()}
          </Text>
          <View style={styles.documentMetaRow}>
            <Text style={styles.documentTimeIcon}>🕐</Text>
            <Text style={styles.documentTime}>
              {formatEventDateTime(event.occurredAt).split('•')[0].trim()}
            </Text>
          </View>
        </View>

        {/* Right: badge + chevron */}
        <View style={styles.documentRight}>
          {event.payload.openable && (
            <View style={styles.documentBadge}>
              <View style={styles.documentBadgeDot} />
              <Text style={styles.documentBadgeText}>Synced with PME</Text>
            </View>
          )}
          <Text style={styles.documentChevron}>›</Text>
        </View>
      </TouchableOpacity>
    );
  },
);
DocumentCard.displayName = 'DocumentCard';

// ── Form Card ─────────────────────────────────────────────────────────────────

const FormCard = memo(
  ({ event, onPress }: { event: FormSubmissionEvent; onPress: () => void }) => {
    const config = EVENT_TYPE_CONFIG.FORM_SUBMISSION;
    const signingStatus = event.payload.signing?.status;

    const getBadgeStyle = () => {
      if (signingStatus === 'COMPLETED') return [styles.formBadge, styles.formBadgeSuccess];
      if (signingStatus === 'PENDING') return [styles.formBadge, styles.formBadgePending];
      return [styles.formBadge];
    };

    const getBadgeTextStyle = () => {
      if (signingStatus === 'COMPLETED') return [styles.formBadgeText, styles.formBadgeTextSuccess];
      if (signingStatus === 'PENDING') return [styles.formBadgeText, styles.formBadgeTextPending];
      return [styles.formBadgeText];
    };

    return (
      <TouchableOpacity
        style={styles.formCard}
        onPress={onPress}
        activeOpacity={0.82}>

        {/* Left accent bar */}
        <View style={styles.formAccentBar} />

        {/* Icon */}
        <View style={styles.formIcon}>
          <Text style={styles.formIconText}>{config.emoji}</Text>
        </View>

        {/* Content */}
        <View style={styles.formContent}>
          <Text style={styles.formCategory}>{event.payload.formCategory}</Text>
          <Text style={styles.formTitle} numberOfLines={1}>
            {event.title}
          </Text>
          <View style={styles.formDateRow}>
            <Text style={styles.formDateIcon}>🕐</Text>
            <Text style={styles.formDate}>
              {formatEventDateTime(event.occurredAt)}
            </Text>
          </View>
          {event.summary && (
            <Text style={styles.formSummary} numberOfLines={1}>
              {event.summary}
            </Text>
          )}
        </View>

        {/* Right: badge + chevron */}
        <View style={styles.formRight}>
          {signingStatus && (
            <View style={getBadgeStyle()}>
              <Text style={getBadgeTextStyle()}>
                {signingStatus === 'COMPLETED'
                  ? '✓ Signed'
                  : signingStatus.replace(/_/g, ' ')}
              </Text>
            </View>
          )}
          <Text style={styles.formChevron}>›</Text>
        </View>
      </TouchableOpacity>
    );
  },
);
FormCard.displayName = 'FormCard';

// ── Main Card Router ──────────────────────────────────────────────────────────

export const TimelineEventCard = memo(
  ({ event, onPress }: TimelineEventCardProps): React.JSX.Element => {
    const handlePress = useCallback(() => {
      onPress(event);
    }, [event, onPress]);

    switch (event.type) {
      case 'APPOINTMENT':
        return <AppointmentCard event={event} onPress={handlePress} />;
      case 'TASK':
        return <TaskCard event={event} onPress={handlePress} />;
      case 'FORM_SUBMISSION':
        return <FormCard event={event} onPress={handlePress} />;
      case 'DOCUMENT':
        return <DocumentCard event={event} onPress={handlePress} />;
    }
  },
);

TimelineEventCard.displayName = 'TimelineEventCard';

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({

  // ── Shared Utility ──────────────────────────────────────────────────────
  divider: {
    height: 1,
    backgroundColor: Colors.gray100,
    marginVertical: Spacing.sm,
  },

  // ── Appointment Card ────────────────────────────────────────────────────
  appointmentCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.md,
    flexDirection: 'row',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.gray100,
    ...Shadow.md,
  },
  appointmentImagePanel: {
    width: 76,
    backgroundColor: Colors.appointmentLight,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
    paddingVertical: Spacing.md,
    position: 'relative',
  },
  appointmentImageEmoji: {
    fontSize: 30,
  },
  appointmentImageDot: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.primary,
    opacity: 0.2,
    bottom: 20,
    right: 10,
  },
  appointmentImageDotMid: {
    bottom: 30,
    right: 16,
    opacity: 0.12,
  },
  appointmentImageDotBottom: {
    bottom: 14,
    right: 18,
    opacity: 0.08,
  },
  appointmentContent: {
    flex: 1,
    padding: Spacing.md,
    paddingBottom: Spacing.md,
  },
  appointmentHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
    gap: Spacing.xs,
  },
  appointmentTitle: {
    ...Typography.headingSM,
    color: Colors.gray900,
    fontWeight: '700',
    flex: 1,
    lineHeight: 20,
  },
  appointmentStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    borderRadius: Radius.full,
    paddingHorizontal: 7,
    paddingVertical: 3,
    gap: 4,
  },
  appointmentStatusDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#F97316',
  },
  appointmentStatusText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#C2410C',
    letterSpacing: 0.2,
  },
  appointmentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 3,
  },
  appointmentMetaIcon: {
    fontSize: 11,
  },
  appointmentHospital: {
    ...Typography.caption,
    color: Colors.gray700,
    fontWeight: '500',
  },
  appointmentSpeciality: {
    ...Typography.caption,
    color: Colors.gray500,
  },
  appointmentDateChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 5,
    marginBottom: 2,
    backgroundColor: Colors.gray50,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.sm,
  },
  appointmentDateIcon: {
    fontSize: 10,
  },
  appointmentDate: {
    ...Typography.caption,
    color: Colors.gray500,
    fontSize: 11,
  },
  appointmentNote: {
    backgroundColor: Colors.gray50,
    padding: Spacing.sm,
    borderRadius: Radius.md,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
    marginBottom: Spacing.sm,
  },
  appointmentNoteLabel: {
    ...Typography.labelSM,
    color: Colors.primary,
    fontWeight: '700',
    fontSize: 10,
    marginBottom: 3,
    letterSpacing: 0.3,
  },
  appointmentNoteText: {
    ...Typography.caption,
    color: Colors.gray600,
    lineHeight: 17,
  },
  appointmentActions: {
    marginTop: Spacing.xs,
  },
  appointmentButtonPrimary: {
    backgroundColor: Colors.black,
    borderRadius: Radius.lg,
    paddingVertical: 10,
    alignItems: 'center',
    marginBottom: Spacing.xs,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  appointmentButtonPrimaryIcon: {
    fontSize: 12,
  },
  appointmentButtonPrimaryText: {
    ...Typography.labelMD,
    color: Colors.white,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  appointmentSecondaryButtons: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  appointmentButtonSecondary: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: Colors.gray200,
    borderRadius: Radius.lg,
    paddingVertical: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 5,
    backgroundColor: Colors.gray50,
  },
  appointmentButtonSecondaryIcon: {
    fontSize: 11,
  },
  appointmentButtonSecondaryText: {
    ...Typography.labelSM,
    color: Colors.gray700,
    fontWeight: '600',
  },

  // ── Task Card ──────────────────────────────────────────────────────────
  taskCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.md,
    padding: Spacing.md,
    flexDirection: 'row',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.gray100,
    ...Shadow.sm,
  },
  taskAvatarWrapper: {
    alignItems: 'center',
  },
  taskAvatarRing: {
    borderWidth: 2,
    borderColor: Colors.gray200,
    borderRadius: 26,
    padding: 2,
  },
  taskConnectorLine: {
    flex: 1,
    width: 2,
    backgroundColor: Colors.gray100,
    marginTop: 4,
    borderRadius: 1,
  },
  taskContent: {
    flex: 1,
  },
  taskHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 4,
    gap: Spacing.xs,
  },
  taskTitle: {
    ...Typography.headingSM,
    color: Colors.gray900,
    fontWeight: '700',
    flex: 1,
    lineHeight: 20,
  },
  taskPriorityBadge: {
    backgroundColor: '#EDE9FE',
    borderRadius: Radius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  taskPriorityText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#7C3AED',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  taskActorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  taskActorLabel: {
    ...Typography.caption,
    color: Colors.gray400,
    fontSize: 11,
  },
  taskActorName: {
    ...Typography.caption,
    color: Colors.gray600,
    fontWeight: '600',
    fontSize: 11,
  },
  taskDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.xs,
  },
  taskDateIcon: {
    fontSize: 10,
  },
  taskDate: {
    ...Typography.caption,
    color: Colors.gray400,
    fontSize: 11,
  },
  taskDescriptionBox: {
    backgroundColor: Colors.gray50,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 7,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.gray100,
  },
  taskDescription: {
    ...Typography.bodySM,
    color: Colors.gray600,
    lineHeight: 18,
  },
  taskCompleteButton: {
    borderWidth: 1.5,
    borderColor: Colors.gray200,
    borderRadius: Radius.lg,
    paddingVertical: 9,
    alignItems: 'center',
    marginTop: Spacing.xs,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.gray50,
  },
  taskCompleteIcon: {
    fontSize: 13,
    color: Colors.gray500,
    fontWeight: '700',
  },
  taskCompleteButtonText: {
    ...Typography.labelMD,
    color: Colors.gray700,
    fontWeight: '600',
    letterSpacing: 0.2,
  },

  // ── Document Card ──────────────────────────────────────────────────────
  documentCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.xs,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.gray200,
  },
  documentIconWrapper: {
    // extra breathing room
  },
  documentIcon: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    backgroundColor: Colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.gray200,
  },
  documentIconText: {
    fontSize: 19,
  },
  documentContent: {
    flex: 1,
  },
  documentTitle: {
    ...Typography.bodySM,
    color: Colors.gray900,
    marginBottom: 3,
    fontWeight: '700',
  },
  documentMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  documentTimeIcon: {
    fontSize: 9,
  },
  documentTime: {
    ...Typography.caption,
    color: Colors.gray400,
    fontSize: 11,
  },
  documentRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  documentBadge: {
    backgroundColor: '#E0F2FE',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  documentBadgeDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#0284C7',
  },
  documentBadgeText: {
    ...Typography.captionBold,
    color: '#0284C7',
    fontSize: 9,
    letterSpacing: 0.3,
    fontWeight: '700',
  },
  documentChevron: {
    fontSize: 18,
    color: Colors.gray300,
    fontWeight: '300',
    lineHeight: 20,
    marginTop: 2,
  },

  // ── Form Card ──────────────────────────────────────────────────────────
  formCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.xs,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingLeft: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.gray200,
    overflow: 'hidden',
  },
  formAccentBar: {
    width: 4,
    alignSelf: 'stretch',
    backgroundColor: Colors.primary,
    borderTopLeftRadius: Radius.lg,
    borderBottomLeftRadius: Radius.lg,
    marginRight: 2,
  },
  formIcon: {
    width: 38,
    height: 38,
    borderRadius: Radius.md,
    backgroundColor: Colors.formLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.gray200,
  },
  formIconText: {
    fontSize: 18,
  },
  formContent: {
    flex: 1,
  },
  formCategory: {
    ...Typography.caption,
    color: Colors.gray400,
    marginBottom: 2,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  formTitle: {
    ...Typography.bodySM,
    color: Colors.gray900,
    marginBottom: 3,
    fontWeight: '700',
  },
  formDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginBottom: 2,
  },
  formDateIcon: {
    fontSize: 9,
  },
  formDate: {
    ...Typography.caption,
    color: Colors.gray400,
    fontSize: 10,
  },
  formSummary: {
    ...Typography.caption,
    color: Colors.gray500,
    fontSize: 10,
    lineHeight: 14,
  },
  formRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  formBadge: {
    backgroundColor: '#E0F2FE',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
  },
  formBadgeSuccess: {
    backgroundColor: Colors.successLight,
  },
  formBadgePending: {
    backgroundColor: '#FEF3C7',
  },
  formBadgeText: {
    ...Typography.captionBold,
    color: '#0284C7',
    fontSize: 9,
    letterSpacing: 0.3,
    fontWeight: '700',
  },
  formBadgeTextSuccess: {
    color: Colors.success,
  },
  formBadgeTextPending: {
    color: '#B45309',
  },
  formChevron: {
    fontSize: 18,
    color: Colors.gray300,
    fontWeight: '300',
    lineHeight: 20,
    marginTop: 2,
  },
});