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
  const [selectedReason, setSelectedReason] = useState('');
  const [otherReasonText, setOtherReasonText] = useState('');

  const commonReasons = [
    'Solicitud del socio',
    'Incumplimiento de pagos',
    'Violación del reglamento',
    'Mudanza/Traslado',
    'Razones de salud',
    'Otro'
  ];

  const isConfirmDisabled = !selectedReason || (selectedReason === 'Otro' && !otherReasonText.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isConfirmDisabled) return;
    
    const finalReason = selectedReason === 'Otro' ? otherReasonText.trim() : selectedReason;
    onConfirm(finalReason);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in-0">
      <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-md mx-4 border border-white/20">
        <div className="flex justify-between items-start p-6">
          <div className="flex items-center">
            <div className="p-2 bg-gradient-to-r from-red-500 to-red-600 rounded-xl mr-3 shadow-lg">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
                Dar de Baja Socio
              </h2>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-all duration-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 pb-6">
          <div className="mb-6">
            <p className="text-gray-600 mb-3">
              ¿Está seguro que desea dar de baja al socio?
            </p>
            <div className="bg-gray-100 p-3 rounded-lg border border-gray-200">
                <p className="font-bold text-gray-800">
                    {member.firstName} {member.lastName}
                </p>
                <p className="text-sm text-gray-500">
                    DNI: {member.dni}
                </p>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              Motivo de la baja
            </label>
            
            <div className="space-y-2">
              {commonReasons.map((reason) => (
                <label key={reason} className="flex items-center p-3 rounded-lg cursor-pointer transition-colors border has-[:checked]:bg-blue-50 has-[:checked]:border-blue-300 border-gray-200 hover:bg-gray-50">
                  <input
                    type="radio"
                    name="reason"
                    value={reason}
                    checked={selectedReason === reason}
                    onChange={(e) => setSelectedReason(e.target.value)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">{reason}</span>
                </label>
              ))}
            </div>
          </div>

          {selectedReason === 'Otro' && (
            <div className="mb-6 animate-in fade-in-0 duration-300">
              <textarea
                value={otherReasonText}
                onChange={(e) => setOtherReasonText(e.target.value)}
                placeholder={'Especifique el motivo...'}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none bg-white/80"
                autoFocus
              />
            </div>
          )}

          <div className="flex space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-xl hover:bg-gray-300 transition-all duration-300 font-medium shadow-sm"
            >
              Cancelar
            </button>
            
            <button
              type="submit"
              disabled={isConfirmDisabled}
              className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-xl hover:from-red-700 hover:to-red-800 transition-all duration-300 font-medium shadow-lg hover:shadow-xl disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed disabled:shadow-none"
            >
              Confirmar Baja
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};