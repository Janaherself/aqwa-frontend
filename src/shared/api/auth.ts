import client from './client';

export const authApi = {
  login: (username: string, password: string) =>
    client.post<{ token: string; username: string; role: string }>('/auth/login', { username, password }),
};
