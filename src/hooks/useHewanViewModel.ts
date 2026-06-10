import { useState, useCallback } from 'react';
import * as SecureStore from 'expo-secure-store';
import { HewanRepositoryImpl } from '../data/repositories/HewanRepositoryImpl';
import { Hewan } from '../domain/entities/Hewan';

const hewanRepo = new HewanRepositoryImpl();

export const useHewanViewModel = () => {
  const [hewanList, setHewanList] = useState<Hewan[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHewan = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await hewanRepo.getAll();
      setHewanList(res);
    } catch (err: any) {
      if (err.response?.status === 401) {
        await SecureStore.deleteItemAsync('user_token');
        setError('Sesi habis. Silakan masuk kembali.');
      } else {
        setError(err.response?.data?.message || 'Gagal mengambil data hewan');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const addHewan = async (payload: Omit<Hewan, 'id'>, onSuccess: () => void) => {
    setLoading(true);
    try {
      await hewanRepo.create(payload);
      await fetchHewan();
      onSuccess();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal menambahkan hewan');
    } finally {
      setLoading(false);
    }
  };

  const updateHewan = async (id: number, payload: Omit<Hewan, 'id'>, onSuccess: () => void) => {
    setLoading(true);
    try {
      await hewanRepo.update(id, payload);
      await fetchHewan();
      onSuccess();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal mengubah data hewan');
    } finally {
      setLoading(false);
    }
  };

  const fetchHewanById = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await hewanRepo.getById(id);
      return res;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal mengambil data hewan');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteHewan = async (id: number) => {
    try {
      await hewanRepo.delete(id);
      setHewanList((prev) => prev.filter((item) => item.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal menghapus data');
    }
  };

  return { hewanList, loading, error, fetchHewan, fetchHewanById, addHewan, updateHewan, deleteHewan };
};
