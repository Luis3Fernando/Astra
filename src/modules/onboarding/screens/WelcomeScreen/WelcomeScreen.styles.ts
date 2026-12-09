import { StyleSheet } from 'react-native';
import { COLORS } from '@/core/theme/colors';
import { SPACING } from '@/core/constants/layout.constants';

const NAV_BAR_OFFSET = SPACING.md;
const NAV_BAR_HEIGHT = 40;
const FOOTER_BOTTOM = SPACING.xl;
const FOOTER_GAP = SPACING.lg;
const FOOTER_CONTENT_HEIGHT = 9 + FOOTER_GAP + 52;

export const ONBOARDING_LAYOUT = {
  navBarOffset: NAV_BAR_OFFSET,
  navBarHeight: NAV_BAR_HEIGHT,
  pageTop: NAV_BAR_OFFSET + NAV_BAR_HEIGHT + SPACING.md,
  pageBottom: FOOTER_BOTTOM + FOOTER_CONTENT_HEIGHT + SPACING.lg,
  footerBottom: FOOTER_BOTTOM,
} as const;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  footer: {
    position: 'absolute',
    left: SPACING.lg,
    right: SPACING.lg,
    bottom: 0,
    gap: FOOTER_GAP,
    alignItems: 'center',
    zIndex: 2,
  },
});
