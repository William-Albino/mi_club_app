import React, { useState } from 'react';
import { Member, MemberFilters } from '../types/member';
import { Search, Filter, X, Users } from 'lucide-react';
import { getStatusLabel } from '../utils/memberData';
import { MemberCard } from './MemberCard';

interface MemberSearchProps {
  members: Member[];
  onView: (member: Member) => void;
  onEdit: (member: Member) => void;
  onDeactivate: (member: Member) => void;
  onDelete: (memberId: string) => void;
}

export const MemberSearch: React.FC<MemberSearchProps> = ({
  members,
  onView,
  onEdit,
  onDeactivate,
  onDelete
}) => {
  const [filters, setFilters] = useState<MemberFilters>({
    search: '',
    status: 'all',
    medicalClearance: 'all'
  });

  const [showFilters, setShowFilters] = useState(false);

  const filteredMembers = members.filter(member => {
    const searchMatch = 
      member.firstName.toLowerCase().includes(filters.search.toLowerCase()) ||
      member.lastName.toLowerCase().includes(filters.search.toLowerCase()) ||
      member.dni.includes(filters.search) ||
      member.email.toLowerCase().includes(filters.search.toLowerCase());

    const statusMatch = filters.status === 'all' || member.status === filters.status;

    const medicalMatch = 
      filters.medicalClearance === 'all' ||
      (filters.medicalClearance === 'valid' && member.medicalClearance) ||
      (filters.medicalClearance === 'expired' && !member.medicalClearance);

    return searchMatch && statusMatch && medicalMatch;
  });

  const clearFilters = () => {
    setFilters({
      search: '',
      status: 'all',
      medicalClearance: 'all'
    });
  };

  const hasActiveFilters = filters.search || filters.status !== 'all' || filters.medicalClearance !== 'all';

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8 border border-white/20">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Buscar Socios
          </h1>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 px-6 py-3 rounded-xl hover:from-gray-200 hover:to-gray-300 transition-all duration-300 flex items-center font-medium shadow-lg hover:shadow-xl"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filtros {hasActiveFilters && <span className="ml-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs rounded-full px-2 py-1 font-bold">!</span>}
          </button>
        </div>

        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
            <input
              type="text"
              placeholder="Buscar por nombre, apellido, DNI o email..."
              value={filters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              className="w-full pl-12 pr-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80 text-lg shadow-lg"
            />
          </div>
        </div>

        {showFilters && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl mb-8 border border-blue-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Estado
                </label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters(prev => ({ 
                    ...prev, 
                    status: e.target.value as MemberFilters['status'] 
                  }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                >
                  <option value="all">Todos los estados</option>
                  <option value="active">Activos</option>
                  <option value="inactive">Inactivos</option>
                  <option value="suspended">Suspendidos</option>
                  <option value="pending">Pendientes</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Apto Médico
                </label>
                <select
                  value={filters.medicalClearance}
                  onChange={(e) => setFilters(prev => ({ 
                    ...prev, 
                    medicalClearance: e.target.value as MemberFilters['medicalClearance'] 
                  }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80"
                >
                  <option value="all">Todos</option>
                  <option value="valid">Con apto vigente</option>
                  <option value="expired">Sin apto / Vencido</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={clearFilters}
                  className="bg-gradient-to-r from-red-100 to-red-200 text-red-700 px-6 py-3 rounded-xl hover:from-red-200 hover:to-red-300 transition-all duration-300 flex items-center font-medium shadow-lg hover:shadow-xl"
                >
                  <X className="w-4 h-4 mr-2" />
                  Limpiar
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center mb-4">
          <p className="text-gray-600 font-medium text-lg">
            Mostrando {filteredMembers.length} de {members.length} socios
          </p>
          
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2">
              {filters.search && (
                <span className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold border border-blue-200">
                  Búsqueda: "{filters.search}"
                </span>
              )}
              {filters.status !== 'all' && (
                <span className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold border border-blue-200">
                  Estado: {getStatusLabel(filters.status)}
                </span>
              )}
              {filters.medicalClearance !== 'all' && (
                <span className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold border border-blue-200">
                  Apto: {filters.medicalClearance === 'valid' ? 'Vigente' : 'Vencido'}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {filteredMembers.length === 0 ? (
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-16 text-center border border-white/20">
          <div className="w-20 h-20 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full mx-auto mb-6 flex items-center justify-center">
            <Users className="w-10 h-10 text-gray-500" />
          </div>
          <p className="text-gray-500 text-xl font-medium">
            {members.length === 0 ? 'No hay socios registrados.' : 'No se encontraron socios que coincidan con los criterios de búsqueda.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMembers.map(member => (
            <MemberCard
              key={member.id}
              member={member}
              onView={onView}
              onEdit={onEdit}
              onDeactivate={onDeactivate}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};