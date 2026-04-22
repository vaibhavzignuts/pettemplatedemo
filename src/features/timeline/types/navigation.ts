import type { TimelineEvent } from './timeline';

export type RootStackParamList = {
  CompanionSelector: undefined;
  Timeline: { companionId: string };
  AppointmentDetail: { event: TimelineEvent };
  TaskDetail: { event: TimelineEvent };
  FormDetail: { event: TimelineEvent };
  DocumentDetail: { event: TimelineEvent };
};
