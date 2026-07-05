import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

import { CtrlA, Fonts, Tracking } from '@/constants/theme';

// The four rooms off the hallway. Volume is the front door (first tab).
// Vantage is deliberately NOT a tab — it's a full-screen modal.
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: CtrlA.gold,
        tabBarInactiveTintColor: CtrlA.inkFaint,
        tabBarStyle: {
          backgroundColor: CtrlA.ground,
          borderTopColor: CtrlA.hair,
          borderTopWidth: StyleSheetHairline,
        },
        tabBarLabelStyle: {
          fontFamily: Fonts.label,
          fontSize: 10,
          letterSpacing: Tracking.label,
          textTransform: 'uppercase',
        },
      }}
    >
      <Tabs.Screen
        name="volume"
        options={{
          title: 'Volume',
          tabBarIcon: ({ color, size }) => <Ionicons name="book-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="toolkits"
        options={{
          title: 'Toolkits',
          tabBarIcon: ({ color, size }) => <Ionicons name="construct-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="galley"
        options={{
          title: 'Galley',
          tabBarIcon: ({ color, size }) => <Ionicons name="restaurant-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="you"
        options={{
          title: 'You',
          tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}

const StyleSheetHairline = 0.5;
