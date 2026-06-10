import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useHewanViewModel } from '@/hooks/useHewanViewModel';

export default function HewanFormScreen() {
  const { id } = useLocalSearchParams();
  const isEdit = !!id;

  const { fetchHewanById, addHewan, updateHewan, loading, error } = useHewanViewModel();

  const [nama, setNama] = useState('');
  const [jenis, setJenis] = useState('');
  const [tanggalLahir, setTanggalLahir] = useState('');
  const [harga, setHarga] = useState('');
  const [status, setStatus] = useState('tersedia');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const loadHewan = async () => {
        setFetching(true);
        try {
          const data = await fetchHewanById(Number(id));
          if (data) {
            setNama(data.nama);
            setJenis(data.jenis);
            setTanggalLahir(data.tanggal_lahir);
            setHarga(String(data.harga));
            setStatus(data.status.toLowerCase());
          }
        } catch (e: any) {
          Alert.alert('Gagal Memuat', 'Data hewan tidak ditemukan atau gagal dimuat.');
          router.back();
        } finally {
          setFetching(false);
        }
      };
      loadHewan();
    }
  }, [id, isEdit]);

  const handleSubmit = async () => {
    if (!nama.trim() || !jenis.trim() || !tanggalLahir.trim() || !harga.trim() || !status.trim()) {
      Alert.alert('Validasi Gagal', 'Semua field wajib diisi.');
      return;
    }

    if (isNaN(Number(harga))) {
      Alert.alert('Validasi Gagal', 'Harga harus berupa angka.');
      return;
    }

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
      status: status.toLowerCase(),
    };

    if (isEdit) {
      await updateHewan(Number(id), payload, () => {
        Alert.alert('Berhasil', 'Data hewan berhasil diperbarui.');
        router.back();
      });
    } else {
      await addHewan(payload, () => {
        Alert.alert('Berhasil', 'Hewan baru berhasil ditambahkan.');
        router.back();
      });
    }
  };

  if (fetching) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4F46E5" />
        <Text style={styles.loadingText}>Memuat data hewan...</Text>
      </View>
    );
  }

  return (
    <ThemedView style={styles.container}>
      {/* Top Navbar */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>← Kembali</Text>
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle} type="title">
          {isEdit ? 'Ubah Data' : 'Tambah Ternak'}
        </ThemedText>
        <View style={{ width: 80 }} /> {/* Spacer to balance the layout */}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.formCard}>
          <Text style={styles.label}>Nama Hewan</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan nama hewan"
            placeholderTextColor="#9CA3AF"
            value={nama}
            onChangeText={setNama}
          />

          <Text style={styles.label}>Jenis</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan jenis hewan (contoh: Sapi, Kambing)"
            placeholderTextColor="#9CA3AF"
            value={jenis}
            onChangeText={setJenis}
          />

          <Text style={styles.label}>Tanggal Lahir (YYYY-MM-DD)</Text>
          <TextInput
            style={styles.input}
            placeholder="2023-05-20"
            placeholderTextColor="#9CA3AF"
            value={tanggalLahir}
            onChangeText={setTanggalLahir}
          />

          <Text style={styles.label}>Harga (Rp)</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan harga"
            placeholderTextColor="#9CA3AF"
            value={harga}
            onChangeText={setHarga}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Status Ternak</Text>
          <View style={styles.dropdownContainer}>
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => setDropdownOpen(!dropdownOpen)}
            >
              <Text style={styles.dropdownButtonText}>
                {status.toUpperCase()}
              </Text>
              <Text style={styles.dropdownArrow}>{dropdownOpen ? '▲' : '▼'}</Text>
            </TouchableOpacity>

            {dropdownOpen && (
              <View style={styles.dropdownMenu}>
                <TouchableOpacity
                  style={[styles.dropdownItem, status === 'tersedia' && styles.dropdownItemActive]}
                  onPress={() => {
                    setStatus('tersedia');
                    setDropdownOpen(false);
                  }}
                >
                  <Text style={[styles.dropdownItemText, status === 'tersedia' && styles.dropdownItemTextActive]}>
                    TERSEDIA
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.dropdownItem, status === 'terjual' && styles.dropdownItemActive]}
                  onPress={() => {
                    setStatus('terjual');
                    setDropdownOpen(false);
                  }}
                >
                  <Text style={[styles.dropdownItemText, status === 'terjual' && styles.dropdownItemTextActive]}>
                    TERJUAL
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {error && <Text style={styles.errorText}>{error}</Text>}

          <View style={styles.formActions}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => router.back()}
              disabled={loading}
            >
              <Text style={styles.cancelText}>Batal</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.saveBtn}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.saveText}>{isEdit ? 'Simpan' : 'Tambah'}</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F9FAFB' },
  loadingText: { marginTop: 12, fontSize: 16, color: '#4F46E5', fontWeight: '500' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#111827', textAlign: 'center', flex: 1 },
  backBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  backBtnText: { color: '#4B5563', fontWeight: '600', fontSize: 14 },
  scrollContent: { padding: 16 },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8, marginTop: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#F9FAFB',
    color: '#111827',
  },
  dropdownContainer: {
    position: 'relative',
    zIndex: 10,
  },
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 14,
    backgroundColor: '#F9FAFB',
  },
  dropdownButtonText: { fontSize: 15, fontWeight: '600', color: '#111827' },
  dropdownArrow: { fontSize: 12, color: '#6B7280' },
  dropdownMenu: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  dropdownItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dropdownItemActive: {
    backgroundColor: '#EEF2FF',
  },
  dropdownItemText: { fontSize: 14, fontWeight: '500', color: '#4B5563' },
  dropdownItemTextActive: { color: '#4F46E5', fontWeight: '700' },
  errorText: { color: '#EF4444', textAlign: 'center', marginTop: 16, fontWeight: '500' },
  formActions: { flexDirection: 'row', gap: 12, marginTop: 24, zIndex: 1 },
  cancelBtn: { flex: 1, borderWidth: 1, borderColor: '#D1D5DB', padding: 14, borderRadius: 10, alignItems: 'center' },
  cancelText: { color: '#6B7280', fontWeight: '600' },
  saveBtn: { flex: 1, backgroundColor: '#4F46E5', padding: 14, borderRadius: 10, alignItems: 'center' },
  saveText: { color: '#fff', fontWeight: '700' },
});
