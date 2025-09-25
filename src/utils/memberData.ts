import { Member, MemberStatus } from '../types/member';

export const createEmptyMember = (): Partial<Member> => ({
  firstName: '',
  lastName: '',
  dni: '',
  birthDate: '',
  phone: '',
  email: '',
  address: '',
  medicalClearance: false,
  medicalHistory: [],
  emergencyContact: {
    firstName: '',
    lastName: '',
    relationship: '',
    phone: ''
  },
  status: 'pending' as MemberStatus
});

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('es-ES');
};

export const getStatusColor = (status: MemberStatus): string => {
  const colors = {
    active: 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border border-green-200',
    inactive: 'bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border border-gray-200',
    suspended: 'bg-gradient-to-r from-red-100 to-rose-100 text-red-800 border border-red-200',
    pending: 'bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-800 border border-yellow-200'
  };
  return colors[status];
};

export const getStatusLabel = (status: MemberStatus): string => {
  const labels = {
    active: 'Activo',
    inactive: 'Inactivo',
    suspended: 'Suspendido',
    pending: 'Pendiente'
  };
  return labels[status];
};