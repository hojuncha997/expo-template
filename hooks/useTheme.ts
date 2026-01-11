import { useColorScheme as useSystemColorScheme } from 'react-native';
import { useSettingsStore } from '@/stores';
import { colors, ThemeColors } from '@/constants/theme';

export function useTheme() {
  const systemScheme = useSystemColorScheme();
  const colorScheme = useSettingsStore((state) => state.colorScheme);
  const setColorScheme = useSettingsStore((state) => state.setColorScheme);

  const isDark =
    colorScheme === 'system'
      ? systemScheme === 'dark'
      : colorScheme === 'dark';

  const theme: ThemeColors = isDark ? colors.dark : colors.light;

  return {
    isDark,
    theme,
    colorScheme,
    setColorScheme,
  };
}
