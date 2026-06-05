import { useState, useEffect } from 'react';
import { HewanRepositoryImpl } from '../data/repositories/HewanRepositoryImpl';
import { Hewan, HewanRequest } from '../domain/entities/Hewan';

const hewanRepo = new HewanRepositoryImpl();

export function useHewan() {
  const [hewanList, setHewanList] = useState<Hewan[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await hewanRepo.getAll();
      setHewanList(data);
    } catch (e: any) {
      setError(e?.response?.data?.message ?? 'Gagal memuat data hewan.');
    } finally {
      setLoading(false);
    }
  };

  const create = async (data: HewanRequest) => {
    setLoading(true);
    try {
      await hewanRepo.create(data);
      await fetchAll();
    } catch (e: any) {
      setError(e?.response?.data?.message ?? 'Gagal menambah hewan.');
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id: number) => {
    setLoading(true);
    try {
      await hewanRepo.delete(id);
      await fetchAll();
    } catch (e: any) {
      setError(e?.response?.data?.message ?? 'Gagal menghapus hewan.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return { hewanList, loading, error, fetchAll, create, remove };
}
