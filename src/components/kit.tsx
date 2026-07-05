// ═══════════════════════════════════════════════════════
// SKELETON KIT — Phase 0 building blocks.
// A labeled placeholder screen + a nav button, so every
// screen in the app can exist and be tapped through before
// any of it is styled or wired to content.
// ═══════════════════════════════════════════════════════

import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { CtrlA, Spacing } from '@/constants/theme';

type PlaceholderProps = {
  eyebrow?: string;
  title: string;
  blurb?: string;
  /** Use the device safe area (for screens with no navigation header). */
  safe?: boolean;
  children?: ReactNode;
};

export function Placeholder({ eyebrow, title, blurb, safe = false, children }: PlaceholderProps) {
  const body = (
    <View style={styles.body}>
      {eyebrow ? (
        <ThemedText type="small" themeColor="gold" style={styles.eyebrow}>
          {eyebrow.toUpperCase()}
        </ThemedText>
      ) : null}
      <ThemedText type="subtitle">{title}</ThemedText>
      {blurb ? (
        <ThemedText type="default" themeColor="textSecondary">
          {blurb}
        </ThemedText>
      ) : null}
      {children ? <View style={styles.actions}>{children}</View> : null}
    </View>
  );

  return (
    <ThemedView style={styles.screen}>
      {safe ? <SafeAreaView style={styles.fill}>{body}</SafeAreaView> : body}
    </ThemedView>
  );
}

export function NavButton({ href, label }: { href: Href; label: string }) {
  return (
    <Link href={href} asChild>
      <Pressable style={styles.button}>
        <ThemedText type="smallBold">{label}</ThemedText>
        <ThemedText type="smallBold" themeColor="gold">
          ›
        </ThemedText>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  fill: { flex: 1 },
  body: {
    flex: 1,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  eyebrow: { marginBottom: Spacing.half },
  actions: { marginTop: Spacing.four, gap: Spacing.two },
  button: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.two,
    backgroundColor: CtrlA.panel,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: CtrlA.hair,
  },
});
