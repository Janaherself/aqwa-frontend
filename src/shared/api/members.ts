import client from './client';

export interface Member {
  id: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  fullName: string;
  dateOfBirth?: string;
  gender?: 0 | 1 | 2;
  notes?: string;
  isActive: boolean;
  createdAt: string;
}

export interface MemberSummary {
  id: string;
  phoneNumber: string;
  fullName: string;
  isActive: boolean;
  gender?: 0 | 1 | 2;
}

export interface CreateMemberDto {
  phoneNumber: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
  gender?: number;
  notes?: string;
}

export const membersApi = {
  search: (params: { name?: string; phone?: string; isActive?: boolean }) =>
    client.get<MemberSummary[]>('/members', { params }),
  getById: (id: string) => client.get<Member>(`/members/${id}`),
  create: (data: CreateMemberDto) => client.post<{ id: string; fullName: string; phoneNumber: string }>('/members', data),
  update: (id: string, data: CreateMemberDto & { id: string }) => client.put(`/members/${id}`, data),
  deactivate: (id: string) => client.delete(`/members/${id}`),
};
