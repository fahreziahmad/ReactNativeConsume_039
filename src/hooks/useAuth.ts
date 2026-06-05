import { useState } from 'react';
import { router } from 'expo-router';
import { AuthRepositoryImpl } from '../data/repositories/AuthRepositoryImpl';
import { LoginRequest, RegisterRequest } from '../domain/entities/Auth';

const authRepo = new AuthRepositoryImpl();

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (data: LoginRequest) => {
    setLoading(true);
    setError(null);
    try {
      await authRepo.login(data);
      router.replace('/main');
    } catch (e: any) {
      setError(e?.response?.data?.message ?? 'Login gagal. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const register = async (data: RegisterRequest) => {
    setLoading(true);
    setError(null);
    try {
      await authRepo.register(data);
      router.replace('/main');
    } catch (e: any) {
      setError(e?.response?.data?.message ?? 'Registrasi gagal. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await authRepo.logout();
    router.replace('/auth/login');
  };

  return { login, register, logout, loading, error };
}
