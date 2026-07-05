/**
 * CTRL-A design system — ported from the website's editorial system
 * (`rov-website-2/app/ctrla/_components/editorial.tsx`, the `ed` tokens).
 *
 * A dark, cosmic-warm publication. Locked 6-colour palette:
 *   ground #0F0820 · panel #24123A · text #F0E6E0 · rose · gold · plum.
 * Display type is Neue Montreal; body is Instrument Serif; the wordmark
 * is Gontserrat. CTRL-A is dark by design, so the app is dark-locked.
 */

import '@/global.css';

// ── Palette ────────────────────────────────────────────
// `ed`-faithful. Semantic aliases (background/text/…) let the scaffold's
// ThemedText / ThemedView keep working while exposing the full brand set.
export const CtrlA = {
  // surfaces
  ground: '#0F0820', // dark page ground
  panel: '#24123A', // lifted surface — cards, cover, placeholders
  panelLift: '#2E1A47', // pressed / selected surface
  void: '#0A0518', // deepest dark — footer / focus band

  // ink (warm off-white on dark)
  paper: '#F0E6E0', // primary text + light fills
  inkSoft: 'rgba(240,230,224,0.86)', // body copy
  inkFaint: 'rgba(240,230,224,0.64)', // secondary meta
  hair: 'rgba(240,230,224,0.16)', // hairline rules / borders

  // accents (the single-accent-at-a-time magazine rule)
  rose: '#A56A67',
  gold: '#E3C24A',
  plum: '#4E3D73',

  // ── semantic aliases (consumed by ThemedText/ThemedView/useTheme) ──
  background: '#0F0820',
  backgroundElement: '#24123A',
  backgroundSelected: '#2E1A47',
  text: '#F0E6E0',
  textSecondary: 'rgba(240,230,224,0.64)',
} as const;

export type ThemeColor = keyof typeof CtrlA;

// CTRL-A is dark by design — both schemes resolve to the same palette so
// the OS light/dark toggle never breaks the magazine.
export const Colors = { light: CtrlA, dark: CtrlA } as const;

// ── Type faces ─────────────────────────────────────────
// Family names must match the keys registered with expo-font in the root
// layout. Neue Montreal = display/grotesque; Instrument Serif = body/serif;
// Gontserrat = wordmark; Franklin Gothic = utility.
export const Fonts = {
  display: 'NeueMontreal-Medium',
  displayBold: 'NeueMontreal-Bold',
  displayBook: 'NeueMontreal-Book',
  body: 'InstrumentSerif-Regular',
  bodyItalic: 'InstrumentSerif-Italic',
  wordmark: 'Gontserrat-Black',
  wordmarkBold: 'Gontserrat-Bold',
  wordmarkSemi: 'Gontserrat-SemiBold',
  label: 'NeueMontreal-Medium', // tracked caps labels / kickers
  mono: 'NeueMontreal-Medium', // no true mono in the kit; grotesque stands in
  utility: 'FranklinGothicBook',
} as const;

/** The list expo-font's useFonts() loads. Key = family name used above. */
export const FontAssets = {
  'NeueMontreal-Book': require('@/assets/fonts/NeueMontreal-Book.otf'),
  'NeueMontreal-Medium': require('@/assets/fonts/NeueMontreal-Medium.otf'),
  'NeueMontreal-Bold': require('@/assets/fonts/NeueMontreal-Bold.otf'),
  'NeueMontreal-Italic': require('@/assets/fonts/NeueMontreal-Italic.otf'),
  'InstrumentSerif-Regular': require('@/assets/fonts/InstrumentSerif-Regular.ttf'),
  'InstrumentSerif-Italic': require('@/assets/fonts/InstrumentSerif-Italic.ttf'),
  'Gontserrat-SemiBold': require('@/assets/fonts/Gontserrat-SemiBold.ttf'),
  'Gontserrat-Bold': require('@/assets/fonts/Gontserrat-Bold.ttf'),
  'Gontserrat-Black': require('@/assets/fonts/Gontserrat-Black.ttf'),
  FranklinGothicBook: require('@/assets/fonts/FranklinGothicBook.ttf'),
} as const;

// ── Spacing ────────────────────────────────────────────
export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

// Tracked-caps letter spacing for labels/kickers, matching the magazine.
export const Tracking = { label: 2, kicker: 3 } as const;

export const BottomTabInset = 0;
export const MaxContentWidth = 800;

// ── Shared navigation-header styling (magazine chrome) ──
export const StackHeaderOptions = {
  headerStyle: { backgroundColor: CtrlA.ground },
  headerTintColor: CtrlA.paper,
  headerTitleStyle: { fontFamily: Fonts.display, fontSize: 18 },
  headerShadowVisible: false,
  contentStyle: { backgroundColor: CtrlA.ground },
} as const;
