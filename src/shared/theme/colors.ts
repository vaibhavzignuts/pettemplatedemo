// ─── Design Token: Colors ─────────────────────────────────────────────────────

export const Colors = {
  // Brand
  primary: '#2563EB',
  primaryLight: '#EFF6FF',
  primaryDark: '#1D4ED8',

  // Accent
  accent: '#7C3AED',
  accentLight: '#F5F3FF',

  // Semantic
  success: '#16A34A',
  successLight: '#F0FDF4',
  warning: '#D97706',
  warningLight: '#FFFBEB',
  error: '#DC2626',
  errorLight: '#FEF2F2',
  info: '#0891B2',
  infoLight: '#ECFEFF',

  // Neutrals
  white: '#FFFFFF',
  black: '#0F172A',
  gray50: '#F8FAFC',
  gray100: '#F1F5F9',
  gray200: '#E2E8F0',
  gray300: '#CBD5E1',
  gray400: '#94A3B8',
  gray500: '#64748B',
  gray600: '#475569',
  gray700: '#334155',
  gray800: '#1E293B',
  gray900: '#0F172A',

  // Surface
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  background: '#F8FAFC',
  backgroundDark: '#0F172A',

  // Event type colors
  appointment: '#2563EB',
  appointmentLight: '#EFF6FF',
  task: '#7C3AED',
  taskLight: '#F5F3FF',
  form: '#0891B2',
  formLight: '#ECFEFF',
  document: '#D97706',
  documentLight: '#FFFBEB',

  // Status colors
  statusCompleted: '#16A34A',
  statusPending: '#D97706',
  statusNoShow: '#DC2626',
  statusCancelled: '#64748B',
  statusInProgress: '#2563EB',
  statusOverdue: '#DC2626',

  // Dark mode
  dark: {
    background: '#0F172A',
    surface: '#1E293B',
    surfaceElevated: '#334155',
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    border: '#334155',
  },
} as const;

export type ColorKey = keyof typeof Colors;
