import client from './client';

export interface Plan {
  id: string;
  name: string;
  durationMonths: number;
  basePrice: number;
  isActive: boolean;
}

export interface Offer {
  id: string;
  name: string;
  planId: string;
  bonusDays: number;
  discountAmount?: number;
  description?: string;
  isActive: boolean;
  validFrom?: string;
  validTo?: string;
}

export const plansApi = {
  getAll: (activeOnly = true) => client.get<Plan[]>('/plans', { params: { activeOnly } }),
  create: (data: Omit<Plan, 'id' | 'isActive'>) => client.post('/plans', data),
  update: (id: string, data: Omit<Plan, 'id' | 'isActive'>) => client.put(`/plans/${id}`, { id, ...data }),
};

export const offersApi = {
  getAll: (params?: { planId?: string; activeOnly?: boolean }) =>
    client.get<Offer[]>('/offers', { params }),
  create: (data: Omit<Offer, 'id' | 'isActive'>) => client.post('/offers', data),
  deactivate: (id: string) => client.patch(`/offers/${id}/deactivate`),
};
