import { useRouter } from 'expo-router';
import { ActivityIndicator, Alert, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useState, useEffect } from 'react';
import { useAuthViewModel } from '@/hooks/useAuthViewModel';

export default function RegisterScreen() {
  const router = useRouter();
  const { handleRegister, loading, error } = useAuthViewModel();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    if (error) {
      Alert.alert('Registrasi Gagal', error);
    }
  }, [error]);

  const handleRegisterPress = async () => {
    if (!username.trim()) {
      Alert.alert('Validasi Gagal', 'Username wajib diisi.');
      return;
    }

    if (username.includes(' ')) {
      Alert.alert('Validasi Gagal', 'Username tidak boleh mengandung spasi.');
      return;
    }

    if (!email.trim()) {
      Alert.alert('Validasi Gagal', 'Email wajib diisi.');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Validasi Gagal', 'Email tidak valid.');
      return;
    }

    if (!password) {
      Alert.alert('Validasi Gagal', 'Password wajib diisi.');
      return;
    }

    if (password.length < 8) {
      Alert.alert('Validasi Gagal', 'Password minimal 8 karakter.');
      return;
    }

    if (!confirmPassword) {
      Alert.alert('Validasi Gagal', 'Konfirmasi password wajib diisi.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Validasi Gagal', 'Password tidak cocok dengan konfirmasi password.');
      return;
    }

    await handleRegister(username.trim(), email.trim(), password);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title} type="title">
        Daftar
      </ThemedText>

      <ThemedText style={styles.subtitle} type="muted">
        Silakan isi form berikut untuk membuat akun baru
      </ThemedText>

      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#9CA3AF"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        editable={!loading}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#9CA3AF"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        editable={!loading}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#9CA3AF"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        editable={!loading}
      />

      <TextInput
        style={styles.input}
        placeholder="Konfirmasi Password"
        placeholderTextColor="#9CA3AF"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        editable={!loading}
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleRegisterPress}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <ThemedText style={styles.buttonText}>Daftar Sekarang</ThemedText>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.loginLink}
        onPress={() => router.replace('/auth/login')}
        disabled={loading}
      >
        <ThemedText style={styles.loginText} type="muted">
          Sudah punya akun?{' '}
          <ThemedText style={styles.loginBold} type="link">
            Masuk
          </ThemedText>
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 32, marginBottom: 4 },
  subtitle: { marginBottom: 32 },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 14,
    marginBottom: 14,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#111827',
  },
  button: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  loginLink: { alignItems: 'center' },
  loginText: { fontSize: 14 },
  loginBold: { fontWeight: '600' },
});
