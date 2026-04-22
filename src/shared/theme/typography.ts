import { Platform } from 'react-native';

// ─── Design Token: Typography ─────────────────────────────────────────────────

const fontFamily = Platform.select({
  ios: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },
  android: {
    regular: 'Roboto',
    medium: 'Roboto-Medium',
    semiBold: 'Roboto-Medium',
    bold: 'Roboto-Bold',
  },
  default: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },
});

export const Typography = {
  // Display
  displayLarge: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
    letterSpacing: -0.5,
    fontFamily: fontFamily?.bold,
  },
  displayMedium: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 36,
    letterSpacing: -0.3,
    fontFamily: fontFamily?.bold,
  },

  // Heading
  headingXL: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
    letterSpacing: -0.2,
    fontFamily: fontFamily?.bold,
  },
  headingLG: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
    letterSpacing: -0.1,
    fontFamily: fontFamily?.semiBold,
  },
  headingMD: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 26,
    fontFamily: fontFamily?.semiBold,
  },
  headingSM: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
    fontFamily: fontFamily?.semiBold,
  },

  // Body
  bodyLG: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    fontFamily: fontFamily?.regular,
  },
  bodyMD: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 22,
    fontFamily: fontFamily?.regular,
  },
  bodySM: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 20,
    fontFamily: fontFamily?.regular,
  },

  // Label
  labelLG: {
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 20,
    fontFamily: fontFamily?.medium,
  },
  labelMD: {
    fontSize: 13,
    fontWeight: '500' as const,
    lineHeight: 18,
    fontFamily: fontFamily?.medium,
  },
  labelSM: {
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 16,
    fontFamily: fontFamily?.medium,
  },

  // Caption
  caption: {
    fontSize: 11,
    fontWeight: '400' as const,
    lineHeight: 16,
    fontFamily: fontFamily?.regular,
  },
  captionBold: {
    fontSize: 11,
    fontWeight: '600' as const,
    lineHeight: 16,
    fontFamily: fontFamily?.semiBold,
  },
} as const;
