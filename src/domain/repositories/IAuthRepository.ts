import { AuthResponse, LoginRequest, RegisterRequest } from '../entities/Auth';

export interface IAuthRepository {
  login(data: LoginRequest): Promise<AuthResponse>;
  register(data: RegisterRequest): Promise<AuthResponse>;
  logout(): Promise<void>;
  getToken(): Promise<string | null>;
}
