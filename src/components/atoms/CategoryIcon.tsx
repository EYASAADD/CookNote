import {
  CakeSlice,
  Coffee,
  Cookie,
  Salad,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react-native';
import React from 'react';
import type { ThemeColors } from '@/theme/colors';
import { useTheme } from '@/theme/ThemeContext';
import type { Category } from '@/types/recipe';

const ICONS: Record<Category, LucideIcon> = {
  entree: Salad,
  plat: UtensilsCrossed,
  dessert: CakeSlice,
  'petit-dejeuner': Coffee,
  encas: Cookie,
};

interface CategoryIconProps {
  category: Category;
  size?: number;
  color?: keyof ThemeColors;
}

export function CategoryIcon({
  category,
  size = 24,
  color = 'onTint',
}: CategoryIconProps) {
  const { colors } = useTheme();
  const Icon = ICONS[category];
  return <Icon size={size} color={colors[color]} />;
}
