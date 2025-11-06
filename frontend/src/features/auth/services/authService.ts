import apiClient from '@/services/apiClient';
import { mockApiResponse, shouldUseMockApi } from '@/services/mockAdapter';
import type { ApiResponse, AuthSession, AuthUser, UserRole } from '@/services/api/types';

interface LoginPayload {
  email: string;
  password: string;
}

interface CreateUserPayload {
  name: string;
  email: string;
  roles: UserRole[];
  password?: string;
}

interface UpdateProfilePayload {
  name?: string;
  avatarUrl?: string;
  password?: string;
}

const mockUsers: AuthUser[] = [
  { id: 1, name: 'Tatiana', email: 'tatiana@experientia.com', roles: ['admin'] },
  { id: 2, name: 'Ana', email: 'ana@experientia.com', roles: ['empleada'] },
  { id: 3, name: 'Laura', email: 'laura@experientia.com', roles: ['empleada'] },
  { id: 4, name: 'María (Novia)', email: 'novia@correo.com', roles: ['novia'] }
];

let mockCurrentUser: AuthUser | null = mockUsers[0];
let mockToken = 'mock-token-123';

export async function login(payload: LoginPayload): Promise<ApiResponse<AuthSession>> {
  if (shouldUseMockApi()) {
    const user = mockUsers.find((item) => item.email === payload.email);

    if (!user || payload.password !== '123456') {
      return Promise.reject(new Error('Credenciales inválidas.'));
    }

    mockCurrentUser = user;
    mockToken = `mock-token-${user.id}`;
    return mockApiResponse({ token: mockToken, user });
  }

  const { data } = await apiClient.post<ApiResponse<AuthSession>>('/set_auth_login.php', payload);
  return data;
}

export async function logout(): Promise<void> {
  if (shouldUseMockApi()) {
    mockCurrentUser = null;
    mockToken = '';
    return;
  }

  await apiClient.post('/set_auth_logout.php');
}

export async function me(): Promise<ApiResponse<AuthUser>> {
  if (shouldUseMockApi()) {
    if (!mockCurrentUser) {
      return Promise.reject(new Error('Sesión expirada'));
    }

    return mockApiResponse(mockCurrentUser);
  }

  const { data } = await apiClient.get<ApiResponse<AuthUser>>('/get_auth_me.php');
  return data;
}

export async function forgotPassword(email: string): Promise<ApiResponse<{ message: string }>> {
  if (shouldUseMockApi()) {
    const exists = mockUsers.some((user) => user.email === email);

    if (!exists) {
      return mockApiResponse({ message: 'Si el correo existe, enviaremos instrucciones.' });
    }

    return mockApiResponse({ message: 'Hemos enviado un enlace de restablecimiento a tu correo.' });
  }

  const { data } = await apiClient.post<ApiResponse<{ message: string }>>('/set_auth_forgot_password.php', {
    email
  });
  return data;
}

export async function updateProfile(payload: UpdateProfilePayload): Promise<ApiResponse<AuthUser>> {
  if (shouldUseMockApi()) {
    if (!mockCurrentUser) {
      return Promise.reject(new Error('Sesión expirada'));
    }

    mockCurrentUser = { ...mockCurrentUser, ...payload };
    return mockApiResponse(mockCurrentUser);
  }

  const { data } = await apiClient.post<ApiResponse<AuthUser>>('/set_usuario_perfil.php', payload);
  return data;
}

export async function listUsers(): Promise<ApiResponse<AuthUser[]>> {
  if (shouldUseMockApi()) {
    return mockApiResponse(mockUsers);
  }

  const { data } = await apiClient.get<ApiResponse<AuthUser[]>>('/get_usuarios.php');
  return data;
}

export async function createUser(payload: CreateUserPayload): Promise<ApiResponse<AuthUser>> {
  if (shouldUseMockApi()) {
    const newId = (mockUsers.at(-1)?.id ?? 0) + 1;
    const newUser: AuthUser = {
      id: newId,
      name: payload.name,
      email: payload.email,
      roles: payload.roles
    };
    mockUsers.push(newUser);
    return mockApiResponse(newUser);
  }

  const { data } = await apiClient.post<ApiResponse<AuthUser>>('/set_usuario.php', payload);
  return data;
}

export async function updateUserRoles(
  userId: number,
  roles: UserRole[]
): Promise<ApiResponse<AuthUser>> {
  if (shouldUseMockApi()) {
    const target = mockUsers.find((user) => user.id === userId);

    if (!target) {
      return Promise.reject(new Error('Usuario no encontrado'));
    }

    Object.assign(target, { roles });
    return mockApiResponse({ ...target });
  }

  const { data } = await apiClient.post<ApiResponse<AuthUser>>('/set_usuario_roles.php', {
    userId,
    roles
  });
  return data;
}
