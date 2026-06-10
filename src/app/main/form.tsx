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
  useColorScheme,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useHewanViewModel } from '@/hooks/useHewanViewModel';

export default function HewanFormScreen() {
  const { id } = useLocalSearchParams();
  const isEdit = !!id;
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const { fetchHewanById, addHewan, updateHewan, loading, error } = useHewanViewModel();

  const [nama, setNama] = useState('');
  const [jenis, setJenis] = useState('');
  const [tanggalLahir, setTanggalLahir] = useState('');
  const [harga, setHarga] = useState('');
  const [status, setStatus] = useState('tersedia');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);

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
    const newErrors: { [key: string]: string } = {};

    if (!nama.trim()) newErrors.nama = 'Nama hewan wajib diisi';
    if (!jenis.trim()) newErrors.jenis = 'Jenis hewan wajib diisi';
    
    if (!tanggalLahir.trim()) {
      newErrors.tanggalLahir = 'Tanggal lahir wajib diisi';
    } else {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(tanggalLahir.trim())) {
        newErrors.tanggalLahir = 'Format tanggal lahir harus YYYY-MM-DD (contoh: 2023-05-20)';
      }
    }

    if (!harga.trim()) {
      newErrors.harga = 'Harga wajib diisi';
    } else if (isNaN(Number(harga))) {
      newErrors.harga = 'Harga harus berupa angka';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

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

  const handleCancel = () => {
    if (nama.trim() || jenis.trim() || tanggalLahir.trim() || harga.trim()) {
      Alert.alert(
        'Batalkan Perubahan',
        'Apakah Anda yakin ingin keluar? Perubahan yang Anda lakukan belum disimpan.',
        [
          { text: 'Tetap di Sini', style: 'cancel' },
          { text: 'Buang Perubahan', style: 'destructive', onPress: () => router.back() },
        ]
      );
    } else {
      router.back();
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
    <ThemedView style={[styles.container, isDark && styles.containerDark]}>
      {/* Top Navbar */}
      <View style={[styles.header, isDark && styles.headerDark]}>
        <TouchableOpacity style={[styles.backBtn, isDark && styles.backBtnDark]} onPress={handleCancel}>
          <Text style={[styles.backBtnText, isDark && styles.backBtnTextDark]}>← Kembali</Text>
        </TouchableOpacity>
        <ThemedText style={[styles.headerTitle, isDark && styles.headerTitleDark]} type="title">
          {isEdit ? 'Ubah Data' : 'Tambah Ternak'}
        </ThemedText>
        <View style={{ width: 80 }} /> {/* Spacer to balance the layout */}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={[styles.formCard, isDark && styles.formCardDark]}>
          <Text style={[styles.label, isDark && styles.labelDark]}>Nama Hewan</Text>
          <TextInput
            style={[
              styles.input,
              isDark && styles.inputDark,
              errors.nama && styles.inputError,
              focusedField === 'nama' && styles.inputFocused
            ]}
            placeholder="Masukkan nama hewan"
            placeholderTextColor="#9CA3AF"
            value={nama}
            onFocus={() => setFocusedField('nama')}
            onBlur={() => setFocusedField(null)}
            onChangeText={(text) => {
              setNama(text);
              if (errors.nama) setErrors((prev) => ({ ...prev, nama: '' }));
            }}
          />
          {errors.nama && <Text style={styles.errorHelper}>{errors.nama}</Text>}

          <Text style={[styles.label, isDark && styles.labelDark]}>Jenis</Text>
          <TextInput
            style={[
              styles.input,
              isDark && styles.inputDark,
              errors.jenis && styles.inputError,
              focusedField === 'jenis' && styles.inputFocused
            ]}
            placeholder="Masukkan jenis hewan (contoh: Sapi, Kambing)"
            placeholderTextColor="#9CA3AF"
            value={jenis}
            onFocus={() => setFocusedField('jenis')}
            onBlur={() => setFocusedField(null)}
            onChangeText={(text) => {
              setJenis(text);
              if (errors.jenis) setErrors((prev) => ({ ...prev, jenis: '' }));
            }}
          />
          {errors.jenis && <Text style={styles.errorHelper}>{errors.jenis}</Text>}

          <Text style={[styles.label, isDark && styles.labelDark]}>Tanggal Lahir (YYYY-MM-DD)</Text>
          <TextInput
            style={[
              styles.input,
              isDark && styles.inputDark,
              errors.tanggalLahir && styles.inputError,
              focusedField === 'tanggalLahir' && styles.inputFocused
            ]}
            placeholder="2023-05-20"
            placeholderTextColor="#9CA3AF"
            value={tanggalLahir}
            onFocus={() => setFocusedField('tanggalLahir')}
            onBlur={() => setFocusedField(null)}
            onChangeText={(text) => {
              setTanggalLahir(text);
              if (errors.tanggalLahir) setErrors((prev) => ({ ...prev, tanggalLahir: '' }));
            }}
          />
           {errors.tanggalLahir && <Text style={styles.errorHelper}>{errors.tanggalLahir}</Text>}

          <View style={styles.quickDateContainer}>
            <TouchableOpacity style={styles.quickDateBtn} onPress={() => {
              const today = new Date().toISOString().split('T')[0];
              setTanggalLahir(today);
              if (errors.tanggalLahir) setErrors((prev) => ({ ...prev, tanggalLahir: '' }));
            }}>
              <Text style={styles.quickDateText}>Hari Ini</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickDateBtn} onPress={() => {
              const date = new Date();
              date.setFullYear(date.getFullYear() - 1);
              const oneYearAgo = date.toISOString().split('T')[0];
              setTanggalLahir(oneYearAgo);
              if (errors.tanggalLahir) setErrors((prev) => ({ ...prev, tanggalLahir: '' }));
            }}>
              <Text style={styles.quickDateText}>1 Tahun Lalu</Text>
            </TouchableOpacity>
          </View>

          <Text style={[styles.label, isDark && styles.labelDark]}>Harga (Rp)</Text>
          <TextInput
            style={[
              styles.input,
              isDark && styles.inputDark,
              errors.harga && styles.inputError,
              focusedField === 'harga' && styles.inputFocused
            ]}
            placeholder="Masukkan harga"
            placeholderTextColor="#9CA3AF"
            value={harga}
            onFocus={() => setFocusedField('harga')}
            onBlur={() => setFocusedField(null)}
            onChangeText={(text) => {
              const numericText = text.replace(/[^0-9]/g, '');
              setHarga(numericText);
              if (errors.harga) setErrors((prev) => ({ ...prev, harga: '' }));
            }}
            keyboardType="numeric"
          />
          {errors.harga && <Text style={styles.errorHelper}>{errors.harga}</Text>}

          <Text style={[styles.label, isDark && styles.labelDark]}>Status Ternak</Text>
          <View style={styles.dropdownContainer}>
            <TouchableOpacity
              style={[styles.dropdownButton, isDark && styles.dropdownButtonDark]}
              onPress={() => setDropdownOpen(!dropdownOpen)}
            >
              <Text style={[styles.dropdownButtonText, isDark && styles.dropdownButtonTextDark]}>
                {status.toUpperCase()}
              </Text>
              <Text style={styles.dropdownArrow}>{dropdownOpen ? '▲' : '▼'}</Text>
            </TouchableOpacity>

            {dropdownOpen && (
              <View style={[styles.dropdownMenu, isDark && styles.dropdownMenuDark]}>
                <TouchableOpacity
                  style={[
                    styles.dropdownItem,
                    isDark && styles.dropdownItemDark,
                    status === 'tersedia' && styles.dropdownItemActive
                  ]}
                  onPress={() => {
                    setStatus('tersedia');
                    setDropdownOpen(false);
                  }}
                >
                  <Text style={[
                    styles.dropdownItemText,
                    isDark && styles.dropdownItemTextDark,
                    status === 'tersedia' && styles.dropdownItemTextActive
                  ]}>
                    TERSEDIA
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.dropdownItem,
                    isDark && styles.dropdownItemDark,
                    status === 'terjual' && styles.dropdownItemActive
                  ]}
                  onPress={() => {
                    setStatus('terjual');
                    setDropdownOpen(false);
                  }}
                >
                  <Text style={[
                    styles.dropdownItemText,
                    isDark && styles.dropdownItemTextDark,
                    status === 'terjual' && styles.dropdownItemTextActive
                  ]}>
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
              onPress={handleCancel}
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
  inputError: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  errorHelper: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
    marginLeft: 4,
  },
  quickDateContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  quickDateBtn: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  quickDateText: {
    color: '#4F46E5',
    fontSize: 11,
    fontWeight: '600',
  },
  inputFocused: {
    borderColor: '#4F46E5',
    backgroundColor: '#fff',
  },
  containerDark: {
    backgroundColor: '#111827',
  },
  headerDark: {
    backgroundColor: '#1F2937',
    borderBottomColor: '#374151',
  },
  headerTitleDark: {
    color: '#F9FAFB',
  },
  backBtnDark: {
    backgroundColor: '#374151',
  },
  backBtnTextDark: {
    color: '#D1D5DB',
  },
  formCardDark: {
    backgroundColor: '#1F2937',
  },
  labelDark: {
    color: '#E5E7EB',
  },
  inputDark: {
    backgroundColor: '#374151',
    borderColor: '#4B5563',
    color: '#F9FAFB',
  },
  dropdownButtonDark: {
    backgroundColor: '#374151',
    borderColor: '#4B5563',
  },
  dropdownButtonTextDark: {
    color: '#F9FAFB',
  },
  dropdownMenuDark: {
    backgroundColor: '#1F2937',
    borderColor: '#374151',
  },
  dropdownItemDark: {
    borderBottomColor: '#374151',
  },
  dropdownItemTextDark: {
    color: '#D1D5DB',
  },
});
