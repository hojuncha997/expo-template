import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks';

export default function HomeScreen() {
  const { isDark, theme } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>Welcome!</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Expo template with Drawer navigation.
        </Text>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Status</Text>
          <View style={styles.row}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>Theme</Text>
            <Text style={[styles.value, { color: theme.text }]}>{isDark ? 'Dark' : 'Light'}</Text>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Features</Text>
          <Text style={[styles.feature, { color: theme.textSecondary }]}>• expo-router</Text>
          <Text style={[styles.feature, { color: theme.textSecondary }]}>• Custom Sidebar</Text>
          <Text style={[styles.feature, { color: theme.textSecondary }]}>• Zustand state management</Text>
          <Text style={[styles.feature, { color: theme.textSecondary }]}>• Dark mode support</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 16, marginBottom: 24 },
  card: { padding: 16, borderRadius: 12, marginBottom: 16 },
  cardTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { fontSize: 14 },
  value: { fontSize: 14, fontWeight: '500' },
  feature: { fontSize: 14, marginBottom: 4 },
});
