import React from 'react';
import { Member } from '../types/member';
import { formatDate, getStatusColor, getStatusLabel } from '../utils/memberData';
import { ArrowLeft, Edit, UserX, Phone, Mail, MapPin, Calendar, User, FileText, Activity } from 'lucide-react';

interface MemberProfileProps {
  member: Member;
  onBack: () => void;
  onEdit: (member: Member) => void;
  onDeactivate: (member: Member) => void;
}

export const MemberProfile: React.FC<MemberProfileProps> = ({
  member,
  onBack,
  onEdit,
  onDeactivate
}) => {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8 border border-white/20">
        <div className="flex justify-between items-start">
          <div className="flex items-center">
            <button
              onClick={onBack}
              className="mr-6 p-3 text-gray-600 hover:text-gray-900 hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-200 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                {member.firstName} {member.lastName}
              </h1>
              <p className="text-gray-500 mt-2 text-lg font-medium">DNI: {member.dni}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <span className={`px-4 py-2 rounded-full text-sm font-bold shadow-lg ${getStatusColor(member.status)}`}>
              {getStatusLabel(member.status)}
            </span>
            
            <button
              onClick={() => onEdit(member)}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 flex items-center font-medium shadow-lg hover:shadow-xl"
            >
              <Edit className="w-4 h-4 mr-2" />
              Editar
            </button>
            
            {member.status === 'active' && (
              <button
                onClick={() => onDeactivate(member)}
                className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 flex items-center font-medium shadow-lg hover:shadow-xl"
              >
                <UserX className="w-4 h-4 mr-2" />
                Dar de Baja
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Información Personal */}
        <div className="lg:col-span-2">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 mb-8 border border-white/20">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              <User className="w-5 h-5 mr-2" />
              Datos Personales
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                <div>
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-wide">Fecha de Nacimiento</span>
                  <p className="text-gray-900 font-semibold">{formatDate(member.birthDate)}</p>
                </div>
              </div>
              
              <div className="flex items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                <Phone className="w-4 h-4 mr-2 text-gray-400" />
                <div>
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-wide">Teléfono</span>
                  <p className="text-gray-900 font-semibold">{member.phone}</p>
                </div>
              </div>
              
              <div className="flex items-center p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                <Mail className="w-4 h-4 mr-2 text-gray-400" />
                <div>
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-wide">Email</span>
                  <p className="text-gray-900 font-semibold">{member.email}</p>
                </div>
              </div>
              
              <div className="flex items-center p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl">
                <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                <div>
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-wide">Dirección</span>
                  <p className="text-gray-900 font-semibold">{member.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-gradient-to-r from-gray-50 to-slate-50 rounded-xl">
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-wide">Fecha de Alta</span>
                  <p className="text-gray-900 font-semibold">{formatDate(member.createdAt)}</p>
                </div>
                
                <div className="p-4 bg-gradient-to-r from-gray-50 to-slate-50 rounded-xl">
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-wide">Última Actualización</span>
                  <p className="text-gray-900 font-semibold">{formatDate(member.updatedAt)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Historial Médico */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              <FileText className="w-5 h-5 mr-2" />
              Historial Médico
            </h2>
            
            <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
              <span className="text-sm font-bold text-gray-500 uppercase tracking-wide">Apto Médico: </span>
              <span className={member.medicalClearance ? 'text-green-600 font-bold text-lg' : 'text-red-600 font-bold text-lg'}>
                {member.medicalClearance ? '✓ Vigente' : '✗ Vencido/Pendiente'}
              </span>
            </div>

            {member.medicalHistory && member.medicalHistory.length > 0 ? (
              <div className="space-y-6">
                {member.medicalHistory.map((record) => (
                  <div key={record.id} className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-100">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-bold text-gray-700">
                        {formatDate(record.date)}
                      </span>
                      <span className="text-xs text-purple-600 font-medium">
                        por {record.createdBy}
                      </span>
                    </div>
                    <p className="text-gray-700 font-medium">{record.observations}</p>
                    {record.attachments.length > 0 && (
                      <div className="mt-2">
                        <span className="text-xs text-purple-600 font-medium">
                          Archivos adjuntos: {record.attachments.length}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <FileText className="w-8 h-8 text-gray-500" />
                </div>
                <p className="text-gray-500 font-medium">No hay registros médicos disponibles.</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contacto de Emergencia */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Contacto de Emergencia
            </h2>
            
            <div className="space-y-4">
              <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                <span className="text-sm font-bold text-gray-500 uppercase tracking-wide">Nombre</span>
                <p className="text-gray-900 font-semibold">
                  {member.emergencyContact.firstName} {member.emergencyContact.lastName}
                </p>
              </div>
              
              <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                <span className="text-sm font-bold text-gray-500 uppercase tracking-wide">Parentesco</span>
                <p className="text-gray-900 font-semibold">{member.emergencyContact.relationship}</p>
              </div>
              
              <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                <span className="text-sm font-bold text-gray-500 uppercase tracking-wide">Teléfono</span>
                <p className="text-gray-900 font-bold text-lg">{member.emergencyContact.phone}</p>
              </div>
            </div>
          </div>

          {/* Historial de Estados */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Historial de Estados
            </h2>
            
            {member.statusHistory && member.statusHistory.length > 0 ? (
              <div className="space-y-4">
                {member.statusHistory.map((change) => (
                  <div key={change.id} className="border-l-4 border-blue-300 pl-4 bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-r-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className={`text-sm px-3 py-1 rounded-full font-bold ${getStatusColor(change.newStatus)}`}>
                          {getStatusLabel(change.newStatus)}
                        </span>
                        <p className="text-xs text-blue-600 mt-1 font-medium">
                          {formatDate(change.date)} por {change.changedBy}
                        </p>
                      </div>
                    </div>
                    {change.reason && (
                      <p className="text-sm text-gray-700 mt-2 font-medium">{change.reason}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-12 h-12 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-gray-500" />
                </div>
                <p className="text-gray-500 text-sm font-medium">No hay cambios de estado registrados.</p>
              </div>
            )}
          </div>

          {/* Información de Baja */}
          {member.deactivatedAt && (
            <div className="bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-200 rounded-2xl p-6 shadow-xl">
              <h2 className="text-lg font-bold text-red-800 mb-4">
                Información de Baja
              </h2>
              
              <div className="space-y-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <span className="text-sm font-bold text-red-700 uppercase tracking-wide">Fecha de Baja</span>
                  <p className="text-red-900 font-semibold">{formatDate(member.deactivatedAt)}</p>
                </div>
                
                {member.deactivationReason && (
                  <div className="p-3 bg-red-100 rounded-lg">
                    <span className="text-sm font-bold text-red-700 uppercase tracking-wide">Motivo</span>
                    <p className="text-red-900 font-semibold">{member.deactivationReason}</p>
                  </div>
                )}
                
                {member.deactivatedBy && (
                  <div className="p-3 bg-red-100 rounded-lg">
                    <span className="text-sm font-bold text-red-700 uppercase tracking-wide">Responsable</span>
                    <p className="text-red-900 font-semibold">{member.deactivatedBy}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};