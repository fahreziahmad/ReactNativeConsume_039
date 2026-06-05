import { Link } from 'expo-router';
import { useState, useEffect } from 'react';
import { ActivityIndicator, Alert, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useAuthViewModel } from '@/hooks/useAuthViewModel';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { handleLogin, loading, error } = useAuthViewModel();

  useEffect(() => {
    if (error) {
      Alert.alert('Login Gagal', error);
    }
  }, [error]);

  const onLoginPress = () => {
    if (!email.trim()) {
      Alert.alert('Validasi Gagal', 'Email dan Password wajib diisi!');
      return;
    }
    handleLogin(email.trim(), password);
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.hbSection}>
          <ThemedText type="title" style={styles.title}>
            Masuk Akun
          </ThemedText>
          <ThemedText type="subtitle" style={styles.subtitle}>
            Kelola data pertanakan Anda dengan mudah
          </ThemedText>
        </View>

        <ThemedView style={styles.formContainer}>
          {error && (
            <ThemedText style={styles.errorText}>
              {error}
            </ThemedText>
          )}

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#94a3b8"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#94a3b8"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={onLoginPress}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <ThemedText style={styles.buttonText}>Login</ThemedText>
            )}
          </TouchableOpacity>
        </ThemedView>

        <Link href="/auth/register" asChild>
          <TouchableOpacity style={styles.loginLink}>
            <ThemedText type="link" style={{ fontSize: 14 }}>
              Belum punya akun/ Daftar di sini
            </ThemedText>
          </TouchableOpacity>
        </Link>

      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  safeArea: { flex: 1, justifyContent: 'center', gap: 30 },
  hbSection: { alignItems: 'center', gap: 8, marginBottom: 10 },
  title: { textAlign: 'center', color: '#0284c7', fontSize: 28 },
  subtitle: { textAlign: 'center', color: '#64748b', fontSize: 14, marginBottom: 10 },
  formContainer: { gap: 16, alignItems: 'stretch' },
  input: {
    backgroundColor: '#F3F4F6',
    borderColor: '#E5E7EB',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#0f172a',
  },
  button: {
    backgroundColor: '#0284c7',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#0284c7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 3,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  errorText: { color: '#EF4444', textAlign: 'center', fontSize: 14, fontWeight: '600' },
  loginLink: { alignItems: 'center' },
});
