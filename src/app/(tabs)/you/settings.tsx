import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAuth } from '@/lib/auth';

export default function Settings() {
  const theme = useTheme();
  const { signOut } = useAuth();

  const onSignOut = async () => {
    await signOut();
    router.replace('/welcome');
  };

  return (
    <ThemedView style={styles.screen}>
      <View style={styles.body}>
        <ThemedText type="default" themeColor="textSecondary">
          Audio on/off, account, and other settings live here. Signing out clears the
          subscribed flag and returns you to the gate.
        </ThemedText>

        <Pressable onPress={onSignOut} style={[styles.button, { borderColor: theme.textSecondary }]}>
          <ThemedText type="smallBold">Sign out</ThemedText>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  body: { flex: 1, padding: Spacing.four, gap: Spacing.four },
  button: {
    alignItems: 'center',
    paddingVertical: Spacing.three,
    borderRadius: Spacing.two,
    borderWidth: StyleSheet.hairlineWidth,
  },
});
