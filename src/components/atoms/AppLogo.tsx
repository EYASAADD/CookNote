import React from 'react';
import { AppText } from './AppText';

/** Nom de l'application, écrit en deux couleurs. */
export function AppLogo() {
  return (
    <AppText
      variant="display"
      accessibilityRole="header"
      accessibilityLabel="CookNote"
    >
      Cook
      <AppText variant="display" color="brand">
        Note
      </AppText>
    </AppText>
  );
}
