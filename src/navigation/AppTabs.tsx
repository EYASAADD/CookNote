import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import React from 'react';
import { TabBar } from '@/components/organisms/TabBar';
import { ShoppingScreen } from '@/screens/shopping/ShoppingScreen';
import { DiscoverStack } from './DiscoverStack';
import { JournalStack } from './JournalStack';
import { MyRecipesStack } from './MyRecipesStack';
import type { AppTabsParamList } from './types';

const Tabs = createBottomTabNavigator<AppTabsParamList>();

// `tabBar` est appelé comme une fonction : TabBar doit être rendu en JSX pour
// pouvoir utiliser des hooks.
const renderTabBar = (props: BottomTabBarProps) => <TabBar {...props} />;

export function AppTabs() {
  return (
    <Tabs.Navigator
      tabBar={renderTabBar}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="DiscoverTab" component={DiscoverStack} />
      <Tabs.Screen name="MyRecipesTab" component={MyRecipesStack} />
      <Tabs.Screen name="ShoppingTab" component={ShoppingScreen} />
      <Tabs.Screen name="JournalTab" component={JournalStack} />
    </Tabs.Navigator>
  );
}
