import React from 'react';
import { Member } from '../types/member';
import { formatDate, getStatusColor, getStatusLabel } from '../utils/memberData';
import { Eye, Edit, UserX, Phone, Mail } from 'lucide-react';

interface MemberCardProps {
  member: Member;
  onView: (member: Member) => void;
  onEdit: (member: Member) => void;
  onDeactivate: (member: Member) => void;
}

export const MemberCard: React.FC<MemberCardProps> = ({
  member,
  onView,
  onEdit,
  onDeactivate
}) => {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border border-white/20">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text">
            {member.firstName} {member.lastName}
          </h3>
          <p className="text-sm text-gray-500 font-medium">DNI: {member.dni}</p>
        </div>
        
        <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${getStatusColor(member.status)}`}>
          {getStatusLabel(member.status)}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <Mail className="w-4 h-4 mr-2" />
          {member.email}
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Phone className="w-4 h-4 mr-2" />
          {member.phone}
        </div>
      </div>

      <div className="text-sm text-gray-500 mb-4">
        <p>Fecha de alta: {formatDate(member.createdAt)}</p>
        <p>
          Apto médico: 
          <span className={member.medicalClearance ? 'text-green-600' : 'text-red-600'}>
            {member.medicalClearance ? ' ✓ Vigente' : ' ✗ Vencido/Pendiente'}
          </span>
        </p>
      </div>

      <div className="flex space-x-2">
        <button
          onClick={() => onView(member)}
          className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center text-sm font-medium shadow-lg hover:shadow-xl"
        >
          <Eye className="w-4 h-4 mr-1" />
          Ver
        </button>
        
        <button
          onClick={() => onEdit(member)}
          className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 text-white px-3 py-2 rounded-lg hover:from-gray-700 hover:to-gray-800 transition-all duration-200 flex items-center justify-center text-sm font-medium shadow-lg hover:shadow-xl"
        >
          <Edit className="w-4 h-4 mr-1" />
          Editar
        </button>
        
        {member.status === 'active' && (
          <button
            onClick={() => onDeactivate(member)}
            className="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-2 rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-200 flex items-center justify-center text-sm font-medium shadow-lg hover:shadow-xl"
          >
            <UserX className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};