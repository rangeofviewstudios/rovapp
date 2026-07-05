import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { CtrlA, Spacing } from '@/constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/lib/auth';

// Mock login: accepts anything. Sets the subscribed flag, then routes in.
// This is deliberately a stage prop — the plumbing is real, the billing is not.
export default function Login() {
  const { signIn } = useAuth();

  const onSubmit = async () => {
    await signIn();
    router.replace('/volume');
  };

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.body}>
        <View style={styles.header}>
          <ThemedText type="small" themeColor="gold" style={styles.eyebrow}>
            SIGN IN
          </ThemedText>
          <ThemedText type="subtitle">Welcome back.</ThemedText>
          <ThemedText type="default" themeColor="inkFaint">
            v1 mock — any credentials work. This only flips the local subscribed flag.
          </ThemedText>
        </View>

        <Pressable onPress={onSubmit} style={styles.button}>
          <ThemedText type="smallBold" themeColor="ground">
            Continue
          </ThemedText>
        </Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  body: { flex: 1, padding: Spacing.four, justifyContent: 'space-between' },
  header: { gap: Spacing.three, marginTop: Spacing.six },
  eyebrow: { marginBottom: Spacing.two },
  button: {
    alignItems: 'center',
    paddingVertical: Spacing.three,
    borderRadius: Spacing.two,
    marginBottom: Spacing.four,
    backgroundColor: CtrlA.gold,
  },
});
