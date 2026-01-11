import { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { Slot, usePathname, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks';

const menuItems = [
  { path: '/', label: 'Home', icon: '🏠' },
  { path: '/settings', label: 'Settings', icon: '⚙️' },
];

const titles: Record<string, string> = {
  '/': 'Home',
  '/settings': 'Settings',
};

export default function RootLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme } = useTheme();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const title = titles[pathname] || 'App';

  const navigate = (path: string) => {
    router.push(path as any);
    setSidebarOpen(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top,
            backgroundColor: theme.background,
            borderBottomColor: theme.border,
          },
        ]}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => setSidebarOpen(true)} style={styles.menuBtn}>
            <Text style={[styles.menuIcon, { color: theme.text }]}>☰</Text>
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>{title}</Text>
        </View>
      </View>

      {/* Content */}
      <Slot />

      {/* Sidebar */}
      <Modal visible={sidebarOpen} transparent animationType="fade" onRequestClose={() => setSidebarOpen(false)}>
        <View style={styles.modalWrap}>
          <View style={[styles.sidebar, { backgroundColor: theme.background, paddingTop: insets.top + 16 }]}>
            <Text style={[styles.sidebarTitle, { color: theme.text }]}>Menu</Text>
            {menuItems.map((item) => {
              const active = pathname === item.path;
              return (
                <TouchableOpacity
                  key={item.path}
                  onPress={() => navigate(item.path)}
                  style={[styles.menuItem, active && { backgroundColor: theme.primaryLight }]}
                >
                  <Text style={styles.menuItemIcon}>{item.icon}</Text>
                  <Text style={[styles.menuItemLabel, { color: active ? theme.primary : theme.textSecondary }]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <TouchableOpacity style={styles.overlay} onPress={() => setSidebarOpen(false)} activeOpacity={1} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { borderBottomWidth: 1 },
  headerContent: { flexDirection: 'row', alignItems: 'center', height: 56, paddingHorizontal: 16 },
  menuBtn: { padding: 8, marginLeft: -8 },
  menuIcon: { fontSize: 24 },
  headerTitle: { fontSize: 18, fontWeight: '600', marginLeft: 16 },
  modalWrap: { flex: 1, flexDirection: 'row' },
  sidebar: { width: 260, paddingHorizontal: 16 },
  sidebarTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 24 },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 8, marginBottom: 4 },
  menuItemIcon: { fontSize: 20, marginRight: 12 },
  menuItemLabel: { fontSize: 16 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
});
