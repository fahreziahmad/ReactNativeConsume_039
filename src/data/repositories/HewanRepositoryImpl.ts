import apiClient from '../api/apiClient';
import { Hewan, HewanRequest } from '../../domain/entities/Hewan';
import { IHewanRepository } from '../../domain/repositories/IHewanRepository';

export class HewanRepositoryImpl implements IHewanRepository {
  async getAll(): Promise<Hewan[]> {
    const response = await apiClient.get<{ data: Hewan[] }>('/hewan');
    return response.data.data;
  }

  async getById(id: number): Promise<Hewan> {
    const response = await apiClient.get<{ data: Hewan }>(`/hewan/${id}`);
    return response.data.data;
  }

  async create(data: HewanRequest): Promise<Hewan> {
    const response = await apiClient.post<{ data: Hewan }>('/hewan', data);
    return response.data.data;
  }

  async update(id: number, data: HewanRequest): Promise<Hewan> {
    const response = await apiClient.put<{ data: Hewan }>(`/hewan/${id}`, data);
    return response.data.data;
  }

  async delete(id: number): Promise<void> {
    await apiClient.delete(`/hewan/${id}`);
  }
}
