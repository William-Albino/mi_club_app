import React from 'react';
import { X, CheckCircle } from 'lucide-react';

interface FilterOption {
  value: string;
  label: string;
}

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  options: FilterOption[];
  currentFilter: string;
  onSelectFilter: (filter: string) => void;
}

export const FilterModal: React.FC<FilterModalProps> = ({
  isOpen,
  onClose,
  options,
  currentFilter,
  onSelectFilter,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in-0">
      <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-sm mx-4 border border-white/20 p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800">Filtrar por Estado</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-3">
          {options.map((option) => {
            const isSelected = option.value === currentFilter;
            return (
              <button
                key={option.value}
                onClick={() => {
                  onSelectFilter(option.value);
                  onClose();
                }}
                className={`w-full flex items-center justify-between text-left p-4 rounded-xl transition-all duration-200 font-semibold
                  ${isSelected 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                <span>{option.label}</span>
                {isSelected && <CheckCircle className="w-5 h-5" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};