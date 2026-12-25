import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { JournalScreen } from '@/screens/journal/JournalScreen';
import { NewEntryScreen } from '@/screens/journal/NewEntryScreen';
import { EntryDetailScreen } from '@/screens/journal/EntryDetailScreen';
import type { JournalStackParamList } from './types';

const Stack = createNativeStackNavigator<JournalStackParamList>();

export function JournalStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Journal" component={JournalScreen} />
      <Stack.Screen name="NewEntry" component={NewEntryScreen} />
      <Stack.Screen name="EntryDetail" component={EntryDetailScreen} />
    </Stack.Navigator>
  );
}
