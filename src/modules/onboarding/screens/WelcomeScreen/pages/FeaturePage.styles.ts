import { StyleSheet } from 'react-native';
import { COLORS } from '@/core/theme/colors';
import { FONTS, FONT_SIZES } from '@/core/theme/typography';
import { SPACING } from '@/core/constants/layout.constants';

const TITLE_LETTER_SPACING = 2;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  visual: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  copy: {
    alignItems: 'center',
    gap: 14,
  },
  title: {
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    fontSize: 32,
    letterSpacing: TITLE_LETTER_SPACING,
    paddingLeft: TITLE_LETTER_SPACING,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  description: {
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    lineHeight: 22,
    textAlign: 'center',
    maxWidth: 300,
  },
});
