import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

type Tab = {
  name: string;
  route: string;
  icon?: string;
};

type AppTabsProps = {
  tabs: Tab[];
  activeRoute?: string;
};

export function AppTabs({ tabs, activeRoute }: AppTabsProps) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.route}
          style={[styles.tab, activeRoute === tab.route && styles.activeTab]}
          onPress={() => router.push(tab.route as any)}
        >
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingVertical: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  activeTab: {
    borderTopWidth: 2,
    borderTopColor: '#4F46E5',
  },
});
