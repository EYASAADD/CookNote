import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import {
  BookOpen,
  Camera,
  House,
  ShoppingBag,
  type LucideIcon,
} from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { AppTabsParamList } from '@/navigation/types';
import { radius, spacing, TOUCH_SIZE } from '@/theme/spacing';
import { useTheme } from '@/theme/ThemeContext';

const TABS: Record<
  keyof AppTabsParamList,
  { label: string; icon: LucideIcon }
> = {
  DiscoverTab: { label: 'Découvrir', icon: House },
  MyRecipesTab: { label: 'Mes recettes', icon: BookOpen },
  ShoppingTab: { label: 'Courses', icon: ShoppingBag },
  JournalTab: { label: 'Carnet', icon: Camera },
};

function isTabName(name: string): name is keyof AppTabsParamList {
  return name in TABS;
}

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const { colors } = useTheme();
  const { bottom } = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: colors.navBackground,
          borderTopColor: colors.border,
          paddingBottom: spacing.sm + bottom,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        if (!isTabName(route.name)) {
          return null;
        }
        const { label, icon: Icon } = TABS[route.name];
        const isFocused = state.index === index;

        const handlePress = () => {
          // tabPress permet à un Stack de revenir à son premier écran.
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected: isFocused }}
            onPress={handlePress}
            style={styles.tab}
          >
            <View
              style={[
                styles.icon,
                // Toujours une couleur de fond : si elle n'apparaît qu'au
                // changement d'onglet, Android peut perdre les coins arrondis.
                {
                  backgroundColor: isFocused
                    ? colors.navActive
                    : colors.navBackground,
                },
              ]}
            >
              <Icon
                size={22}
                color={isFocused ? colors.onNavActive : colors.navIcon}
              />
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingTop: spacing.sm,
  },
  tab: { flex: 1, alignItems: 'center' },
  icon: {
    width: TOUCH_SIZE,
    height: TOUCH_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
});
