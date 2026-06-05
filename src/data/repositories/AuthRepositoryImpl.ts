import * as SecureStore from 'expo-secure-store';
import apiClient from '../api/apiClient';
import { AuthResponse, LoginRequest, RegisterRequest } from '../../domain/entities/Auth';
import { IAuthRepository } from '../../domain/repositories/IAuthRepository';

export class AuthRepositoryImpl implements IAuthRepository {
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);
    await SecureStore.setItemAsync('user_token', response.data.token);
    return response.data;
  }

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    await SecureStore.setItemAsync('user_token', response.data.token);
    return response.data;
  }

  async logout(): Promise<void> {
    await SecureStore.deleteItemAsync('user_token');
  }

  async getToken(): Promise<string | null> {
    return await SecureStore.getItemAsync('user_token');
  }
}
