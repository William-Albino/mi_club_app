import React, { useState, useEffect } from 'react';
import { Member, MemberStatus } from '../types/member';
import { createEmptyMember, generateId } from '../utils/memberData';
import { Save, X, Plus } from 'lucide-react';

interface MemberFormProps {
  member?: Member;
  onSave: (member: Member) => void;
  onCancel: () => void;
  isEdit?: boolean;
}

export const MemberForm: React.FC<MemberFormProps> = ({
  member,
  onSave,
  onCancel,
  isEdit = false
}) => {
  const [formData, setFormData] = useState<Partial<Member>>(
    member || createEmptyMember()
  );

  const [medicalObservation, setMedicalObservation] = useState('');

  useEffect(() => {
    if (member) {
      setFormData(member);
    }
  }, [member]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...((prev as any)[parent] || {}),
          [child]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
      }));
    }
  };

  const addMedicalRecord = () => {
    if (!medicalObservation.trim()) return;
    
    const newRecord = {
      id: generateId(),
      date: new Date().toISOString(),
      observations: medicalObservation,
      attachments: [],
      createdBy: 'Admin' // En producción sería el usuario logueado
    };

    setFormData(prev => ({
      ...prev,
      medicalHistory: [...(prev.medicalHistory || []), newRecord]
    }));
    
    setMedicalObservation('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const now = new Date().toISOString();
    const memberData: Member = {
      ...formData,
      id: formData.id || generateId(),
      firstName: formData.firstName!,
      lastName: formData.lastName!,
      dni: formData.dni!,
      birthDate: formData.birthDate!,
      phone: formData.phone!,
      email: formData.email!,
      address: formData.address!,
      medicalClearance: formData.medicalClearance || false,
      medicalHistory: formData.medicalHistory || [],
      emergencyContact: formData.emergencyContact!,
      status: formData.status! as MemberStatus,
      statusHistory: formData.statusHistory || [],
      createdAt: formData.createdAt || now,
      updatedAt: now
    };

    onSave(memberData);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-white/20">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            {isEdit ? 'Modificar Socio' : 'Nuevo Socio'}
          </h2>
          
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onCancel}
              className="bg-gradient-to-r from-gray-500 to-gray-600 text-white px-6 py-3 rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-300 flex items-center font-medium shadow-lg hover:shadow-xl"
            >
              <X className="w-4 h-4 mr-2" />
              Cancelar
            </button>
            
            <button
              type="submit"
              form="member-form"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 flex items-center font-medium shadow-lg hover:shadow-xl"
            >
              <Save className="w-4 h-4 mr-2" />
              Guardar
            </button>
          </div>
        </div>

        <form id="member-form" onSubmit={handleSubmit} className="space-y-8">
          {/* Datos Personales */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Datos Personales
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName || ''}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Apellido
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName || ''}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  DNI
                </label>
                <input
                  type="text"
                  name="dni"
                  value={formData.dni || ''}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Fecha de Nacimiento
                </label>
                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate || ''}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone || ''}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email || ''}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>
            </div>
            
            <div className="mt-6">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Dirección
              </label>
              <input
                type="text"
                name="address"
                value={formData.address || ''}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
              />
            </div>

            <div className="mt-6">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Estado
              </label>
              <select
                name="status"
                value={formData.status || 'pending'}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
              >
                <option value="pending">Pendiente</option>
                <option value="active">Activo</option>
                <option value="inactive">Inactivo</option>
                <option value="suspended">Suspendido</option>
              </select>
            </div>
          </div>

          {/* Contacto de Emergencia */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-8 rounded-2xl border border-green-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Contacto de Emergencia
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  name="emergencyContact.firstName"
                  value={formData.emergencyContact?.firstName || ''}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Apellido
                </label>
                <input
                  type="text"
                  name="emergencyContact.lastName"
                  value={formData.emergencyContact?.lastName || ''}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Parentesco
                </label>
                <input
                  type="text"
                  name="emergencyContact.relationship"
                  value={formData.emergencyContact?.relationship || ''}
                  onChange={handleInputChange}
                  required
                  placeholder="Ej: Padre, Madre, Hermano/a, Cónyuge"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  name="emergencyContact.phone"
                  value={formData.emergencyContact?.phone || ''}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>
            </div>
          </div>

          {/* Información Médica */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-2xl border border-purple-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Información Médica
            </h3>
            
            <div className="mb-6">
              <label className="flex items-center p-4 bg-white/60 rounded-xl border border-purple-200">
                <input
                  type="checkbox"
                  name="medicalClearance"
                  checked={formData.medicalClearance || false}
                  onChange={handleInputChange}
                  className="mr-3 h-5 w-5 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                />
                <span className="text-sm font-bold text-gray-700">
                  Apto médico vigente
                </span>
              </label>
            </div>

            {/* Historial Médico */}
            <div className="mt-6">
              <h4 className="text-lg font-bold text-gray-800 mb-4">
                Historial Médico
              </h4>
              
              {formData.medicalHistory && formData.medicalHistory.length > 0 && (
                <div className="space-y-4 mb-6">
                  {formData.medicalHistory.map((record) => (
                    <div key={record.id} className="bg-white/80 p-4 rounded-xl border border-purple-200 shadow-sm">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-bold text-gray-700">
                          {new Date(record.date).toLocaleDateString('es-ES')}
                        </span>
                        <span className="text-xs text-purple-600 font-medium">
                          por {record.createdBy}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{record.observations}</p>
                    </div>
                  ))}
                </div>
              )}
              
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={medicalObservation}
                  onChange={(e) => setMedicalObservation(e.target.value)}
                  placeholder="Nueva observación médica..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
                <button
                  type="button"
                  onClick={addMedicalRecord}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 flex items-center font-medium shadow-lg hover:shadow-xl"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Agregar
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};