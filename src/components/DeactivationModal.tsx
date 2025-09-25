import React, { useState } from 'react';
import { Member } from '../types/member';
import { X, AlertTriangle } from 'lucide-react';

interface DeactivationModalProps {
  member: Member;
  onConfirm: (reason: string) => void;
  onCancel: () => void;
}

export const DeactivationModal: React.FC<DeactivationModalProps> = ({
  member,
  onConfirm,
  onCancel
}) => {
  const [reason, setReason] = useState('');
  const [selectedReason, setSelectedReason] = useState('');

  const commonReasons = [
    'Solicitud del socio',
    'Incumplimiento de pagos',
    'Violación del reglamento',
    'Mudanza/Traslado',
    'Razones de salud',
    'Otro'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalReason = selectedReason === 'Otro' ? reason : selectedReason || reason;
    if (finalReason.trim()) {
      onConfirm(finalReason);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-8 w-full max-w-md mx-4 border border-white/20">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center">
            <div className="p-2 bg-gradient-to-r from-red-500 to-red-600 rounded-xl mr-3">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
              Dar de Baja Socio
            </h2>
          </div>
          
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-all duration-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mb-6">
          <p className="text-gray-600 mb-3 text-lg">
            ¿Está seguro que desea dar de baja al socio?
          </p>
          <p className="font-bold text-gray-900 text-lg bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text">
            {member.firstName} {member.lastName} (DNI: {member.dni})
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              Motivo de la baja
            </label>
            
            <div className="space-y-3 mb-6">
              {commonReasons.map((commonReason) => (
                <label key={commonReason} className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                  <input
                    type="radio"
                    name="reason"
                    value={commonReason}
                    checked={selectedReason === commonReason}
                    onChange={(e) => setSelectedReason(e.target.value)}
                    className="mr-3 h-5 w-5 text-red-600 focus:ring-red-500 border-gray-300"
                  />
                  <span className="text-sm font-medium text-gray-700">{commonReason}</span>
                </label>
              ))}
            </div>

            {(selectedReason === 'Otro' || !selectedReason) && (
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={selectedReason === 'Otro' ? 'Especifique el motivo...' : 'Ingrese el motivo de la baja...'}
                required={selectedReason === 'Otro' || !selectedReason}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 resize-none bg-white/80"
              />
            )}
          </div>

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gradient-to-r from-gray-300 to-gray-400 text-gray-700 px-6 py-3 rounded-xl hover:from-gray-400 hover:to-gray-500 transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
            >
              Cancelar
            </button>
            
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-xl hover:from-red-700 hover:to-red-800 transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
            >
              Confirmar Baja
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};