export interface Hewan {
  id: number;
  nama: string;
  jenis: string;
  tanggal_lahir: string;
  harga: number;
  status: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface HewanRequest {
  nama: string;
  jenis: string;
  tanggal_lahir: string;
  harga: number;
  status: string;
}
