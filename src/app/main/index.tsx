import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

const dummyData = [
  { id: '1', title: 'Item Pertama' },
  { id: '2', title: 'Item Kedua' },
  { id: '3', title: 'Item Ketiga' },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Beranda</Text>
      <TouchableOpacity
        style={styles.exploreButton}
        onPress={() => router.push('/main/explore')}
      >
        <Text style={styles.exploreText}>Ke Halaman Explore →</Text>
      </TouchableOpacity>

      <FlatList
        data={dummyData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardText}>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  exploreButton: {
    backgroundColor: '#4F46E5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  exploreText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
  card: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    marginBottom: 12,
  },
  cardText: { fontSize: 16 },
});
