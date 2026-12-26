import { useNavigation, type NavigationProp } from '@react-navigation/native';
import React from 'react';
import { Avatar } from '@/components/atoms/Avatar';
import type { RootStackParamList } from '@/navigation/types';
import { selectCurrentUser, useAuthStore } from '@/store/useAuthStore';
import { Header } from './Header';

interface TabHeaderProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

/** En-tête du premier écran de chaque onglet, avec l'accès au profil. */
export function TabHeader(props: TabHeaderProps) {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const userName = useAuthStore(state => selectCurrentUser(state)?.name ?? '');

  return (
    <Header
      {...props}
      right={
        <Avatar
          name={userName}
          accessibilityLabel="Ouvrir mon profil"
          onPress={() => navigation.navigate('Profile')}
        />
      }
    />
  );
}
