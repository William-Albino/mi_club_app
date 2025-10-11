export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  dni: string;
  birthDate: string;
  phone: string;
  email: string;
  address: string;
  medicalClearance: boolean;
  medicalHistory: MedicalRecord[];
  emergencyContact: EmergencyContact;
  status: MemberStatus;
  statusHistory: StatusChange[];
  createdAt: string;
  updatedAt: string;
  deactivatedAt?: string;
  deactivationReason?: string;
  deactivatedBy?: string;
}

export interface EmergencyContact {
  firstName: string;
  lastName: string;
  relationship: string;
  phone: string;
}

export interface MedicalRecord {
  id: string;
  date: string;
  observations: string;
  attachments: string[];
  createdBy: string;
}

export interface StatusChange {
  id: string;
  previousStatus: MemberStatus;
  newStatus: MemberStatus;
  date: string;
  reason: string;
  changedBy: string;
}

export type MemberStatus = 'active' | 'inactive' | 'suspended' | 'pending';

export interface MemberFilters {
  search: string;
  status: MemberStatus | 'all';
  medicalClearance: 'all' | 'valid' | 'expired';
}