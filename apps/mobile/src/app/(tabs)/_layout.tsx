import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { colors } from '@medibyte/ui/tokens';

type IconName = keyof typeof Ionicons.glyphMap;

// DESIGN-NOTE: Figma shows a custom bar (blue filled icons, grey labels), so JS Tabs are used instead of NativeTabs.
const TABS: ReadonlyArray<{ name: string; key: 'home' | 'search' | 'bookings' | 'insurance' | 'profile'; icon: IconName; iconActive: IconName }> = [
  { name: 'index', key: 'home', icon: 'home-outline', iconActive: 'home' },
  { name: 'search', key: 'search', icon: 'search-outline', iconActive: 'search' },
  { name: 'bookings', key: 'bookings', icon: 'calendar-outline', iconActive: 'calendar' },
  { name: 'insurance', key: 'insurance', icon: 'shield-checkmark-outline', iconActive: 'shield-checkmark' },
  { name: 'profile', key: 'profile', icon: 'person-circle-outline', iconActive: 'person-circle' },
];

export default function TabsLayout() {
  const { t } = useTranslation();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border, minHeight: 60 },
        tabBarLabelStyle: { fontSize: 11 },
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: t(`tabs.${tab.key}`),
            // The navigator's `color` is an opaque ColorValue that Ionicons' types reject; use the same tokens directly.
            tabBarIcon: ({ focused, size }) => (
              <Ionicons
                name={focused ? tab.iconActive : tab.icon}
                color={focused ? colors.primary : colors.textMuted}
                size={size}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
