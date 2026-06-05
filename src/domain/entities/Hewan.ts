export interface Hewan {
  id: number;
  nama: string;
  jenis: string;
  usia: number;
  berat: number;
  keterangan?: string;
  created_at?: string;
  updated_at?: string;
}

export interface HewanRequest {
  nama: string;
  jenis: string;
  usia: number;
  berat: number;
  keterangan?: string;
}
