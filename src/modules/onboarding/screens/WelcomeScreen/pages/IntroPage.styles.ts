import { StyleSheet } from 'react-native';
import { COLORS } from '@/core/theme/colors';
import { FONTS, FONT_SIZES } from '@/core/theme/typography';
import { SPACING } from '@/core/constants/layout.constants';

const TITLE_LETTER_SPACING = 10;
const HINT_LETTER_SPACING = 2;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  header: {
    alignItems: 'center',
  },
  title: {
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.display,
    letterSpacing: TITLE_LETTER_SPACING,
    paddingLeft: TITLE_LETTER_SPACING,
    textAlign: 'center',
  },
  description: {
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 18,
    maxWidth: 320,
  },
  hint: {
    alignItems: 'center',
    gap: 6,
  },
  hintText: {
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xs,
    letterSpacing: HINT_LETTER_SPACING,
    paddingLeft: HINT_LETTER_SPACING,
    textTransform: 'uppercase',
  },
});
