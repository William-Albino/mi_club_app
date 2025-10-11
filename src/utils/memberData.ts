import { Member, MemberStatus } from '../types/member';

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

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
  status: 'pending',
  statusHistory: [],
});

export const formatDate = (dateString: string): string => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const getStatusColor = (status: MemberStatus): string => {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800';
    case 'pending':
      return 'bg-amber-100 text-amber-800';
    case 'inactive':
      return 'bg-slate-100 text-slate-800';
    case 'suspended':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const getStatusLabel = (status: MemberStatus): string => {
  switch (status) {
    case 'active':
      return 'Activo';
    case 'pending':
      return 'Pendiente';
    case 'inactive':
      return 'Inactivo';
    case 'suspended':
      return 'Suspendido';
    default:
      return 'Desconocido';
  }
};