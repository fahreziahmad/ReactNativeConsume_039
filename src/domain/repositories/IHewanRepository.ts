import { Hewan, HewanRequest } from '../entities/Hewan';

export interface IHewanRepository {
  getAll(): Promise<Hewan[]>;
  getById(id: number): Promise<Hewan>;
  create(data: HewanRequest): Promise<Hewan>;
  update(id: number, data: HewanRequest): Promise<Hewan>;
  delete(id: number): Promise<void>;
}
