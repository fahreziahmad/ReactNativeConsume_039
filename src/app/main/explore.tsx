import { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Platform,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  TextInput,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { useHewanViewModel } from '@/hooks/useHewanViewModel';
import { useAuthViewModel } from '@/hooks/useAuthViewModel';

export default function ExploreScreen() {
  const { hewanList, loading, error, fetchHewan, deleteHewan } = useHewanViewModel();
  const { handleLogout } = useAuthViewModel();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'semua' | 'tersedia' | 'terjual'>('semua');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  useFocusEffect(
    useCallback(() => {
      fetchHewan();
    }, [fetchHewan])
  );

  const filteredHewanList = hewanList.filter(item => {
    const matchesSearch = item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.jenis.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = statusFilter === 'semua' || item.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesFilter;
  });

  const handleDeletePress = (id: number) => {
    Alert.alert('Hapus', 'Yakin ingin menghapus hewan ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          await deleteHewan(id);
        },
      },
    ]);
  };

  const formatRupiah = (num: number) => {
    return 'Rp ' + num.toLocaleString('id-ID');
  };

  if (loading && hewanList.length === 0) {
    return (
      <View style={styles.container}>
        {/* Header Skeleton */}
        <View style={styles.header}>
          <View style={[styles.skeleton, { width: 140, height: 26, borderRadius: 6 }]} />
          <View style={[styles.skeleton, { width: 60, height: 26, borderRadius: 6 }]} />
        </View>
        
        {/* Search Bar Skeleton */}
        <View style={styles.searchContainer}>
          <View style={[styles.skeleton, { width: '100%', height: 40, borderRadius: 10 }]} />
        </View>

        {/* Filter Skeleton */}
        <View style={styles.filterContainer}>
          <View style={[styles.skeleton, { width: 65, height: 28, borderRadius: 20 }]} />
          <View style={[styles.skeleton, { width: 75, height: 28, borderRadius: 20 }]} />
          <View style={[styles.skeleton, { width: 65, height: 28, borderRadius: 20 }]} />
        </View>

        {/* List Skeleton */}
        <View style={styles.list}>
          {[1, 2, 3].map((key) => (
            <View key={key} style={styles.card}>
              <View style={[styles.cardInfo, { gap: 8 }]}>
                <View style={[styles.skeleton, { width: '60%', height: 18, borderRadius: 4 }]} />
                <View style={[styles.skeleton, { width: '40%', height: 12, borderRadius: 4 }]} />
                <View style={[styles.skeleton, { width: '50%', height: 12, borderRadius: 4 }]} />
                <View style={[styles.skeleton, { width: '45%', height: 12, borderRadius: 4 }]} />
                <View style={[styles.skeleton, { width: 70, height: 18, borderRadius: 6 }]} />
              </View>
            </View>
          ))}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <ThemedText style={styles.headerTitle} type="title">
          Daftar Hewan
        </ThemedText>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Keluar</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={[styles.searchInput, isSearchFocused && styles.searchInputFocused]}
          placeholder="Cari hewan berdasarkan nama atau jenis..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setIsSearchFocused(false)}
        />
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterTab, statusFilter === 'semua' && styles.filterTabActive]}
          onPress={() => setStatusFilter('semua')}
        >
          <Text style={[styles.filterTabText, statusFilter === 'semua' && styles.filterTabTextActive]}>
            Semua
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterTab, statusFilter === 'tersedia' && styles.filterTabActive]}
          onPress={() => setStatusFilter('tersedia')}
        >
          <Text style={[styles.filterTabText, statusFilter === 'tersedia' && styles.filterTabTextActive]}>
            Tersedia
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterTab, statusFilter === 'terjual' && styles.filterTabActive]}
          onPress={() => setStatusFilter('terjual')}
        >
          <Text style={[styles.filterTabText, statusFilter === 'terjual' && styles.filterTabTextActive]}>
            Terjual
          </Text>
        </TouchableOpacity>
      </View>

      {/* Stats Row */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statVal}>{hewanList.length}</Text>
          <Text style={styles.statLbl}>Total</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statVal, { color: '#059669' }]}>
            {hewanList.filter(item => item.status.toLowerCase() === 'tersedia').length}
          </Text>
          <Text style={styles.statLbl}>Tersedia</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statVal, { color: '#DC2626' }]}>
            {hewanList.filter(item => item.status.toLowerCase() === 'terjual').length}
          </Text>
          <Text style={styles.statLbl}>Terjual</Text>
        </View>
      </View>

      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorBannerText}>{error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={fetchHewan}>
            <Text style={styles.retryBtnText}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* List */}
      <FlatList
        data={filteredHewanList}
        keyExtractor={(item) => String(item.id)}
        refreshing={loading}
        onRefresh={fetchHewan}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Belum ada data hewan.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardInfo}>
              <Text style={styles.cardNama}>{item.nama}</Text>
              <Text style={styles.cardDetail}>Jenis: {item.jenis}</Text>
              <Text style={styles.cardDetail}>Tanggal Lahir: {item.tanggal_lahir}</Text>
              <Text style={styles.cardDetail}>Harga: {formatRupiah(item.harga)}</Text>
              <View style={[
                styles.badge, 
                item.status.toLowerCase() === 'tersedia' ? styles.badgeTersedia : styles.badgeTerjual
              ]}>
                <Text style={[
                  styles.badgeText,
                  item.status.toLowerCase() === 'tersedia' ? { color: '#03543F' } : { color: '#9B1C1C' }
                ]}>
                  {item.status.toUpperCase()}
                </Text>
              </View>
            </View>
            <View style={styles.cardActions}>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => router.push({ pathname: '/main/form' as any, params: { id: item.id } })}
              >
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDeletePress(item.id)}>
                <Text style={styles.deleteText}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/main/form' as any)}
      >
        <Text style={styles.fabText}>+ Tambah</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#111827' },
  logoutBtn: { backgroundColor: '#EF4444', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  logoutText: { color: '#fff', fontWeight: '600', fontSize: 13 },
  errorText: { color: '#EF4444', textAlign: 'center', margin: 12 },
  list: { padding: 16, gap: 12, paddingBottom: 100 },
  emptyText: { textAlign: 'center', color: '#9CA3AF', marginTop: 40, fontSize: 15 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardInfo: { flex: 1, gap: 4 },
  cardNama: { fontSize: 17, fontWeight: '700', color: '#111827', marginBottom: 2 },
  cardDetail: { fontSize: 13, color: '#6B7280' },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginTop: 6,
  },
  badgeTersedia: { backgroundColor: '#DEF7EC' },
  badgeTerjual: { backgroundColor: '#FDE8E8' },
  badgeText: { fontSize: 11, fontWeight: '700', color: '#03543F' },
  cardActions: { flexDirection: 'column', gap: 8, marginLeft: 12 },
  editBtn: { backgroundColor: '#EEF2FF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  editText: { color: '#4F46E5', fontWeight: '600', fontSize: 13 },
  deleteBtn: { backgroundColor: '#FEF2F2', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  deleteText: { color: '#EF4444', fontWeight: '600', fontSize: 13 },
  fab: {
    position: 'absolute',
    bottom: 28,
    right: 20,
    backgroundColor: '#4F46E5',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 16,
    shadowColor: '#4F46E5',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111827',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  filterTab: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
  },
  filterTabActive: {
    backgroundColor: '#4F46E5',
  },
  filterTabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B5563',
  },
  filterTabTextActive: {
    color: '#fff',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  statVal: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  statLbl: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
    marginTop: 2,
  },
  skeleton: {
    backgroundColor: '#E5E7EB',
  },
  errorBanner: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#FCA5A5',
    borderRadius: 10,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  errorBannerText: {
    color: '#B91C1C',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  retryBtn: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  retryBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  searchInputFocused: {
    borderColor: '#4F46E5',
    shadowColor: '#4F46E5',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
});