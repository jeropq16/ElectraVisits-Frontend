import apiClient from './api';
import type {
    LoginRequest,
    RegisterRequest,
    AuthResponseDto,
    LogoutRequest,
} from '../types/auth';
import { saveSession, clearSession } from '../utils/storage';

// Login
export const login = async (credentials: LoginRequest): Promise<AuthResponseDto> => {
    const response = await apiClient.post<AuthResponseDto>('/api/auth/login', credentials);
    const authData = response.data;

    // Guardar sesión en localStorage
    saveSession({
        accessToken: authData.accessToken,
        refreshToken: authData.refreshToken,
        roles: authData.roles,
        expiresInSeconds: authData.expiresInSeconds,
    });

    return authData;
};

// Register
export const register = async (data: RegisterRequest): Promise<AuthResponseDto> => {
    const response = await apiClient.post<AuthResponseDto>('/api/auth/register', data);
    const authData = response.data;

    // Guardar sesión en localStorage
    saveSession({
        accessToken: authData.accessToken,
        refreshToken: authData.refreshToken,
        roles: authData.roles,
        expiresInSeconds: authData.expiresInSeconds,
    });

    return authData;
};

// Logout
export const logout = async (refreshToken: string): Promise<void> => {
    const data: LogoutRequest = { refreshToken };
    await apiClient.post('/api/auth/logout', data);

    // Limpiar sesión del localStorage
    clearSession();
};
