import { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  Alert,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { useHewanViewModel } from '@/hooks/useHewanViewModel';
import { useAuthViewModel } from '@/hooks/useAuthViewModel';
import { Hewan } from '@/domain/entities/Hewan';

export default function ExploreScreen() {
  const { hewanList, loading, error, fetchHewan, addHewan, updateHewan, deleteHewan } = useHewanViewModel();
  const { handleLogout } = useAuthViewModel();

  const [modalVisible, setModalVisible] = useState(false);
  const [editTarget, setEditTarget] = useState<Hewan | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [nama, setNama] = useState('');
  const [jenis, setJenis] = useState('');
  const [tanggalLahir, setTanggalLahir] = useState('');
  const [harga, setHarga] = useState('');
  const [status, setStatus] = useState('tersedia'); // default: tersedia

  useEffect(() => {
    fetchHewan();
  }, [fetchHewan]);

  const resetForm = () => {
    setNama('');
    setJenis('');
    setTanggalLahir('');
    setHarga('');
    setStatus('tersedia');
    setEditTarget(null);
  };

  const openAddModal = () => {
    resetForm();
    setModalVisible(true);
  };

  const openEditModal = (hewan: Hewan) => {
    setEditTarget(hewan);
    setNama(hewan.nama);
    setJenis(hewan.jenis);
    setTanggalLahir(hewan.tanggal_lahir);
    setHarga(String(hewan.harga));
    setStatus(hewan.status);
    setModalVisible(true);
  };

  const handleSubmit = async () => {
    if (!nama.trim() || !jenis.trim() || !tanggalLahir.trim() || !harga.trim() || !status.trim()) {
      Alert.alert('Validasi Gagal', 'Semua field wajib diisi.');
      return;
    }

    if (isNaN(Number(harga))) {
      Alert.alert('Validasi Gagal', 'Harga harus berupa angka.');
      return;
    }

    // Simple date format validation YYYY-MM-DD
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(tanggalLahir.trim())) {
      Alert.alert('Validasi Gagal', 'Format tanggal lahir harus YYYY-MM-DD (contoh: 2023-05-20).');
      return;
    }

    const payload = {
      nama: nama.trim(),
      jenis: jenis.trim(),
      tanggal_lahir: tanggalLahir.trim(),
      harga: Number(harga),
      status: status.trim().toLowerCase(),
    };

    setSubmitting(true);
    try {
      if (editTarget) {
        await updateHewan(editTarget.id, payload, () => {
          setModalVisible(false);
          resetForm();
        });
      } else {
        await addHewan(payload, () => {
          setModalVisible(false);
          resetForm();
        });
      }
    } catch (e: any) {
      Alert.alert('Gagal', e?.message ?? 'Terjadi kesalahan.');
    } finally {
      setSubmitting(false);
    }
  };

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
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4F46E5" />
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

      {error && <Text style={styles.errorText}>{error}</Text>}

      {/* List */}
      <FlatList
        data={hewanList}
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
                <Text style={styles.badgeText}>{item.status.toUpperCase()}</Text>
              </View>
            </View>
            <View style={styles.cardActions}>
              <TouchableOpacity style={styles.editBtn} onPress={() => openEditModal(item)}>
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
      <TouchableOpacity style={styles.fab} onPress={openAddModal}>
        <Text style={styles.fabText}>+ Tambah</Text>
      </TouchableOpacity>

      {/* Modal Add/Edit */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              {editTarget ? 'Edit Hewan' : 'Tambah Hewan'}
            </Text>

            <TextInput style={styles.input} placeholder="Nama" value={nama} onChangeText={setNama} />
            <TextInput style={styles.input} placeholder="Jenis" value={jenis} onChangeText={setJenis} />
            <TextInput style={styles.input} placeholder="Tanggal Lahir (YYYY-MM-DD)" value={tanggalLahir} onChangeText={setTanggalLahir} />
            <TextInput style={styles.input} placeholder="Harga" value={harga} onChangeText={setHarga} keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Status (tersedia / terjual)" value={status} onChangeText={setStatus} autoCapitalize="none" />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => { setModalVisible(false); resetForm(); }}
                disabled={submitting}
              >
                <Text style={styles.cancelText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleSubmit} disabled={submitting}>
                {submitting ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.saveText}>{editTarget ? 'Simpan' : 'Tambah'}</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalBox: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    paddingBottom: 40,
  },
  modalTitle: { fontSize: 20, fontWeight: '700', color: '#111827', marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    fontSize: 15,
    backgroundColor: '#F9FAFB',
    color: '#111827',
  },
  modalActions: { flexDirection: 'row', gap: 12, marginTop: 8 },
  cancelBtn: { flex: 1, borderWidth: 1, borderColor: '#D1D5DB', padding: 14, borderRadius: 10, alignItems: 'center' },
  cancelText: { color: '#6B7280', fontWeight: '600' },
  saveBtn: { flex: 1, backgroundColor: '#4F46E5', padding: 14, borderRadius: 10, alignItems: 'center' },
  saveText: { color: '#fff', fontWeight: '700' },
});