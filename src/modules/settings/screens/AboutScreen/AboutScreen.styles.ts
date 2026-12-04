import { StyleSheet } from 'react-native';
import { COLORS } from '@/core/theme/colors';
import { FONTS } from '@/core/theme/typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 50,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 4,
    zIndex: 2,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(19, 18, 25, 0.75)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  screenTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: 11,
    color: COLORS.textSecondary,
    letterSpacing: 3,
  },
  headerSpacer: {
    width: 40,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 48,
    gap: 26,
  },
  hero: {
    alignItems: 'center',
  },
  appName: {
    fontFamily: FONTS.bold,
    fontSize: 34,
    color: COLORS.textPrimary,
    letterSpacing: 10,
    marginTop: 2,
    // Letter spacing also pads the last letter; nudge to keep it centred.
    marginLeft: 10,
  },
  appTagline: {
    fontFamily: FONTS.semiBold,
    fontSize: 11,
    letterSpacing: 3,
    marginTop: 6,
    textTransform: 'uppercase',
  },
  versionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginTop: 16,
  },
  versionDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  versionText: {
    fontFamily: FONTS.semiBold,
    fontSize: 11,
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
  },
  section: {
    gap: 10,
  },
  sectionLabel: {
    fontFamily: FONTS.semiBold,
    fontSize: 10,
    color: COLORS.textMuted,
    letterSpacing: 3,
    marginLeft: 4,
  },
  missionCard: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'flex-start',
    backgroundColor: 'rgba(20, 19, 27, 0.82)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.07)',
    padding: 18,
  },
  missionText: {
    flex: 1,
    fontFamily: FONTS.regular,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
  initials: {
    fontFamily: FONTS.bold,
    fontSize: 18,
    letterSpacing: 1,
  },
  partnerLogo: {
    width: 34,
    height: 34,
  },
  footer: {
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  footerText: {
    fontFamily: FONTS.regular,
    fontSize: 11,
    color: COLORS.textMuted,
  },
  footerCopy: {
    fontFamily: FONTS.semiBold,
    fontSize: 10,
    color: COLORS.textMuted,
    letterSpacing: 1,
  },
});
