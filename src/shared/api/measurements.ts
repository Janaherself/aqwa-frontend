import client from './client';

export interface Measurement {
  id: string;
  memberId: string;
  recordedAt: string;
  weight?: number;
  height?: number;
  bmi?: number;
  rightThigh?: number;
  leftThigh?: number;
  rightUpperArm?: number;
  leftUpperArm?: number;
  hip?: number;
  waist?: number;
  chest?: number;
  neck?: number;
  rightCalf?: number;
  leftCalf?: number;
  bodyFatPercentage?: number;
  notes?: string;
}

export const measurementsApi = {
  getByMember: (memberId: string) =>
    client.get<Measurement[]>(`/members/${memberId}/measurements`),
  create: (memberId: string, data: Omit<Measurement, 'id' | 'memberId' | 'bmi'>) =>
    client.post(`/members/${memberId}/measurements`, data),
};
