import { View, Text, ScrollView, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import { useTheme, useHaptic } from '@/hooks';
import { useSettingsStore } from '@/stores';

type ColorScheme = 'light' | 'dark' | 'system';

const themes: { value: ColorScheme; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export default function SettingsScreen() {
  const { theme, colorScheme, setColorScheme } = useTheme();
  const { hapticEnabled, setHapticEnabled } = useSettingsStore();
  const { trigger } = useHaptic();

  const handleThemeChange = (scheme: ColorScheme) => {
    trigger('light');
    setColorScheme(scheme);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Appearance</Text>
          <Text style={[styles.label, { color: theme.textSecondary }]}>Theme</Text>
          <View style={styles.themeRow}>
            {themes.map((t) => (
              <TouchableOpacity
                key={t.value}
                onPress={() => handleThemeChange(t.value)}
                style={[
                  styles.themeBtn,
                  {
                    backgroundColor: colorScheme === t.value ? theme.primary : theme.background,
                    borderColor: theme.border,
                  },
                ]}
              >
                <Text style={{ color: colorScheme === t.value ? '#fff' : theme.text }}>{t.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Feedback</Text>
          <View style={styles.switchRow}>
            <Text style={[styles.switchLabel, { color: theme.text }]}>Haptic Feedback</Text>
            <Switch value={hapticEnabled} onValueChange={setHapticEnabled} />
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>About</Text>
          <View style={styles.row}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>Version</Text>
            <Text style={[styles.value, { color: theme.text }]}>1.0.0</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16 },
  card: { padding: 16, borderRadius: 12, marginBottom: 16 },
  cardTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  label: { fontSize: 14, marginBottom: 8 },
  value: { fontSize: 14, fontWeight: '500' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  themeRow: { flexDirection: 'row', gap: 8 },
  themeBtn: { flex: 1, padding: 12, borderRadius: 8, alignItems: 'center', borderWidth: 1 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  switchLabel: { fontSize: 16 },
});
