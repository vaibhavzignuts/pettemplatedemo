import { Colors } from '../theme/colors';
import type { EventType } from '../../features/timeline/types/timeline';

// ─── Event Type Configuration ─────────────────────────────────────────────────

export interface EventTypeConfig {
  label: string;
  emoji: string;
  color: string;
  lightColor: string;
  filterLabel: string;
}

export const EVENT_TYPE_CONFIG: Record<EventType, EventTypeConfig> = {
  APPOINTMENT: {
    label: 'Appointment',
    emoji: '🩺',
    color: Colors.appointment,
    lightColor: Colors.appointmentLight,
    filterLabel: 'Appointments',
  },
  TASK: {
    label: 'Task',
    emoji: '✅',
    color: Colors.task,
    lightColor: Colors.taskLight,
    filterLabel: 'Tasks',
  },
  FORM_SUBMISSION: {
    label: 'Form',
    emoji: '📋',
    color: Colors.form,
    lightColor: Colors.formLight,
    filterLabel: 'Forms',
  },
  DOCUMENT: {
    label: 'Document',
    emoji: '📄',
    color: Colors.document,
    lightColor: Colors.documentLight,
    filterLabel: 'Documents',
  },
};

export const SPECIES_EMOJI: Record<string, string> = {
  Horse: '🐴',
  Dog: '🐕',
  Cat: '🐈',
  Bird: '🦜',
  Rabbit: '🐇',
  Fish: '🐟',
  Reptile: '🦎',
  default: '🐾',
};

export function getSpeciesEmoji(species: string): string {
  return SPECIES_EMOJI[species] ?? SPECIES_EMOJI.default;
}
