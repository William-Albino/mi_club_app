import React from 'react';
import { Member } from '../types/member';
import { formatDate, getStatusColor, getStatusLabel } from '../utils/memberData';
import { Eye, Edit, Phone, Mail, Trash2 } from 'lucide-react';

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
  onDeactivate,
}) => {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border border-white/20 flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-black text-gray-900">
            {member.firstName} {member.lastName}
          </h3>
          <p className="text-sm text-gray-500 font-medium">DNI: {member.dni}</p>
        </div>
        
        <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${getStatusColor(member.status)}`}>
          {getStatusLabel(member.status)}
        </span>
      </div>

      <div className="space-y-3 mb-4 flex-grow">
        <div className="flex items-center text-sm text-gray-700">
          <Mail className="w-4 h-4 mr-3 text-gray-400" />
          <span>{member.email}</span>
        </div>
        <div className="flex items-center text-sm text-gray-700">
          <Phone className="w-4 h-4 mr-3 text-gray-400" />
          <span>{member.phone}</span>
        </div>
      </div>

      <div className="text-sm text-gray-500 mb-5 border-t border-gray-200 pt-3">
        <p>Fecha de alta: {formatDate(member.createdAt)}</p>
        <p className="flex items-center">
          Apto médico: 
          <span className={`ml-2 font-bold ${member.medicalClearance ? 'text-green-600' : 'text-red-600'}`}>
            {member.medicalClearance ? '✓ Vigente' : '✗ Vencido/Pendiente'}
          </span>
        </p>
      </div>

      <div className="flex space-x-2">
        <button
          onClick={() => onView(member)}
          className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 flex items-center justify-center text-sm font-bold shadow-lg hover:shadow-xl"
        >
          <Eye className="w-4 h-4 mr-2" />
          Ver
        </button>
        
        <button
          onClick={() => onEdit(member)}
          className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 text-white px-3 py-2 rounded-lg hover:from-gray-700 hover:to-gray-800 transition-all duration-200 flex items-center justify-center text-sm font-bold shadow-lg hover:shadow-xl"
        >
          <Edit className="w-4 h-4 mr-2" />
          Editar
        </button>
        
        {(member.status === 'active' || member.status === 'pending') && (
          <button
            onClick={() => onDeactivate(member)}
            className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-2 rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-200 flex items-center justify-center text-sm font-bold shadow-lg hover:shadow-xl"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Baja
          </button>
        )}
      </div>
    </div>
  );
};