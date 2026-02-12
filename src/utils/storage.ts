import type { UserSession } from '../types/auth';

const STORAGE_KEYS = {
    ACCESS_TOKEN: 'accessToken',
    REFRESH_TOKEN: 'refreshToken',
    ROLES: 'roles',
    EXPIRES_IN: 'expiresInSeconds'
};

export const saveSession = (session: UserSession): void => {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, session.accessToken);
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, session.refreshToken);
    localStorage.setItem(STORAGE_KEYS.ROLES, JSON.stringify(session.roles));
    localStorage.setItem(STORAGE_KEYS.EXPIRES_IN, session.expiresInSeconds.toString());
};

export const getAccessToken = (): string | null => {
    return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
};

export const getRefreshToken = (): string | null => {
    return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
};

export const getRoles = (): string[] => {
    const rolesStr = localStorage.getItem(STORAGE_KEYS.ROLES);
    return rolesStr ? JSON.parse(rolesStr) : [];
};

export const isAuthenticated = (): boolean => {
    return !!getAccessToken();
};

export const clearSession = (): void => {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.ROLES);
    localStorage.removeItem(STORAGE_KEYS.EXPIRES_IN);
};

export const updateAccessToken = (accessToken: string): void => {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
};
