import client from './client';

export interface MemberSubscription {
  id: string;
  planId: string;
  planName: string;
  offerId?: string;
  offerName?: string;
  startedAt: string;
  expiresAt: string;
  priceCharged: number;
  notes?: string;
  isActive: boolean;
  daysRemaining: number;
}

export interface ExpiringSoon {
  memberId: string;
  memberFullName: string;
  phoneNumber: string;
  subscriptionId: string;
  expiresAt: string;
  daysRemaining: number;
}

export const subscriptionsApi = {
  getByMember: (memberId: string) =>
    client.get<MemberSubscription[]>(`/members/${memberId}/subscriptions`),
  create: (memberId: string, data: { planId: string; offerId?: string; startedAt?: string; notes?: string }) =>
    client.post(`/members/${memberId}/subscriptions`, data),
  getExpiringSoon: () => client.get<ExpiringSoon[]>('/subscriptions/expiring-soon'),
};
