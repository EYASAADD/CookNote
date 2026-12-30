export interface ThemeColors {
  background: string;
  surface: string;
  soft: string;
  border: string;
  text: string;
  textMuted: string;
  accent: string;
  brand: string;
  onAccent: string;
  tint: string;
  onTint: string;
  heroStart: string;
  heroEnd: string;
  heroMuted: string;
  navBackground: string;
  navIcon: string;
  navActive: string;
  onNavActive: string;
  danger: string;
  success: string;
}

// Thème « Pêche lumineuse »
export const lightColors: ThemeColors = {
  background: '#FBF9F7',
  surface: '#FFFFFF',
  soft: '#F2EEEA',
  border: '#EFEAE5',
  text: '#1B1A19',
  textMuted: '#75716D',
  accent: '#F26A3D',
  brand: '#B23A12',
  onAccent: '#1B1A19',
  tint: '#FFE4D8',
  onTint: '#8F3413',
  heroStart: '#FBA583',
  heroEnd: '#FBF9F7',
  heroMuted: '#5E4238',
  navBackground: '#FFFFFF',
  navIcon: '#75716D',
  navActive: '#F26A3D',
  onNavActive: '#FFFFFF',
  danger: '#B3261E',
  success: '#2E7D32',
};

export const darkColors: ThemeColors = {
  background: '#151413',
  surface: '#211F1E',
  soft: '#2A2725',
  border: '#2F2C2A',
  text: '#F6F2EF',
  textMuted: '#A8A19C',
  accent: '#FF8A61',
  brand: '#FF8A61',
  onAccent: '#1B1A19',
  tint: '#43281D',
  onTint: '#FFB79B',
  heroStart: '#5A2F20',
  heroEnd: '#151413',
  heroMuted: '#D9BCAF',
  navBackground: '#1B1918',
  navIcon: '#A8A19C',
  navActive: '#FF8A61',
  onNavActive: '#1B1A19',
  danger: '#FFB4AB',
  success: '#8FD694',
};

/** Identiques dans les deux thèmes : un QR code se lit en foncé sur blanc. */
export const qrColors = { code: '#1B1A19', background: '#FFFFFF' } as const;
