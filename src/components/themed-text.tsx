import { StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts, ThemeColor, Tracking } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

// Type scale ported from the CTRL-A editorial system: Neue Montreal for
// display/labels, Instrument Serif for body. Existing variant names are
// preserved so screens don't change; a few magazine variants are added.
export type ThemedTextProps = TextProps & {
  type?:
    | 'default' // Instrument Serif body
    | 'title' // Gontserrat black — cover / hero
    | 'display' // Neue Montreal bold — section headline
    | 'subtitle' // Neue Montreal medium — screen headline
    | 'small' // tracked label / eyebrow
    | 'smallBold' // Neue Montreal — buttons, nav labels
    | 'label' // tracked caps kicker
    | 'link'
    | 'linkPrimary'
    | 'code';
  themeColor?: ThemeColor;
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();

  return (
    <Text
      style={[
        { color: theme[themeColor ?? 'text'] },
        type === 'default' && styles.default,
        type === 'title' && styles.title,
        type === 'display' && styles.display,
        type === 'subtitle' && styles.subtitle,
        type === 'small' && styles.small,
        type === 'smallBold' && styles.smallBold,
        type === 'label' && styles.label,
        type === 'link' && styles.link,
        type === 'linkPrimary' && styles.linkPrimary,
        type === 'code' && styles.code,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  // Body — the serif signature.
  default: {
    fontFamily: Fonts.body,
    fontSize: 18,
    lineHeight: 26,
  },
  // Cover / hero wordmark scale.
  title: {
    fontFamily: Fonts.wordmark,
    fontSize: 52,
    lineHeight: 54,
    letterSpacing: -1,
  },
  // Section headline.
  display: {
    fontFamily: Fonts.displayBold,
    fontSize: 34,
    lineHeight: 38,
    letterSpacing: -0.5,
  },
  // Screen headline.
  subtitle: {
    fontFamily: Fonts.display,
    fontSize: 28,
    lineHeight: 32,
    letterSpacing: -0.4,
  },
  // Eyebrow / small label — tracked caps in the magazine.
  small: {
    fontFamily: Fonts.label,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: Tracking.label,
  },
  smallBold: {
    fontFamily: Fonts.displayBold,
    fontSize: 15,
    lineHeight: 20,
  },
  label: {
    fontFamily: Fonts.label,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: Tracking.kicker,
    textTransform: 'uppercase',
  },
  link: {
    fontFamily: Fonts.display,
    fontSize: 15,
    lineHeight: 28,
  },
  linkPrimary: {
    fontFamily: Fonts.displayBold,
    fontSize: 15,
    lineHeight: 28,
    color: '#E3C24A',
  },
  code: {
    fontFamily: Fonts.mono,
    fontSize: 13,
    lineHeight: 18,
  },
});
