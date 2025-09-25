import React, { useState } from 'react';
import { Member } from '../types/member';
import { Users, UserPlus, UserCheck, UserX, Activity, Bell, TrendingUp, Filter, Star, Award, Calendar, BarChart3, Zap, Crown, Heart, Target } from 'lucide-react';
import { MemberCard } from './MemberCard';

interface DashboardProps {
  members: Member[];
  onView: (member: Member) => void;
  onEdit: (member: Member) => void;
  onDeactivate: (member: Member) => void;
  onAddNew: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  members,
  onView,
  onEdit,
  onDeactivate,
  onAddNew
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  
  const stats = {
    total: members.length,
    active: members.filter(m => m.status === 'active').length,
    inactive: members.filter(m => m.status === 'inactive').length,
    suspended: members.filter(m => m.status === 'suspended').length,
    pending: members.filter(m => m.status === 'pending').length,
    withMedicalClearance: members.filter(m => m.medicalClearance).length
  };

  const filteredMembers = filterStatus === 'all' 
    ? members 
    : members.filter(m => m.status === filterStatus);

  const recentMembers = filteredMembers
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 6);

  const pendingActions = members.filter(m => 
    m.status === 'pending' || !m.medicalClearance
  );

  const statCards = [
    {
      title: 'Total de Socios',
      subtitle: 'Miembros registrados',
      value: stats.total,
      icon: Crown,
      gradient: 'from-violet-600 via-purple-600 to-indigo-700',
      bgGradient: 'from-violet-50 via-purple-50 to-indigo-50',
      shadowColor: 'shadow-violet-500/30',
      iconBg: 'from-violet-500 to-purple-600',
      trend: '+12%'
    },
    {
      title: 'Socios Activos',
      subtitle: 'Membresías vigentes',
      value: stats.active,
      icon: Heart,
      gradient: 'from-emerald-500 via-green-500 to-teal-600',
      bgGradient: 'from-emerald-50 via-green-50 to-teal-50',
      shadowColor: 'shadow-emerald-500/30',
      iconBg: 'from-emerald-500 to-green-600',
      trend: '+8%'
    },
    {
      title: 'Aptos Médicos',
      subtitle: 'Certificados vigentes',
      value: stats.withMedicalClearance,
      icon: Award,
      gradient: 'from-blue-500 via-cyan-500 to-teal-600',
      bgGradient: 'from-blue-50 via-cyan-50 to-teal-50',
      shadowColor: 'shadow-blue-500/30',
      iconBg: 'from-blue-500 to-cyan-600',
      trend: '+5%'
    },
    {
      title: 'Suspendidos',
      subtitle: 'Requieren atención',
      value: stats.suspended,
      icon: Zap,
      gradient: 'from-amber-500 via-orange-500 to-red-500',
      bgGradient: 'from-amber-50 via-orange-50 to-red-50',
      shadowColor: 'shadow-orange-500/30',
      iconBg: 'from-amber-500 to-orange-500',
      trend: pendingActions.length > 0 ? '!!' : '✓'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 rounded-3xl shadow-2xl">
        {/* Efectos de fondo animados */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full -translate-x-32 -translate-y-32 animate-pulse delay-75"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full translate-x-32 translate-y-32 animate-pulse delay-150"></div>
        
        <div className="relative p-12">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center space-y-8 lg:space-y-0">
            <div className="space-y-4">
              {/* Saludo personalizado con fecha */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                <span className="text-green-300 font-semibold text-lg">
                  {new Date().getHours() < 12 ? '🌅 Buenos días' : new Date().getHours() < 18 ? '☀️ Buenas tardes' : '🌙 Buenas noches'}
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-black text-white leading-tight">
                Mi Club App
                <span className="block text-2xl lg:text-3xl bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent font-bold mt-2">
                  Dashboard Ejecutivo
                </span>
              </h1>
              
              <p className="text-indigo-200 text-xl font-medium max-w-2xl leading-relaxed">
                Gestiona tu comunidad deportiva con estilo y eficiencia. 
                <span className="block mt-2 text-cyan-300">
                  {stats.total} socios confían en nuestra plataforma ✨
                </span>
              </p>
              
              {/* Fecha y estadística rápida */}
              <div className="flex items-center space-x-6 mt-6">
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-2xl">
                  <Calendar className="w-5 h-5 text-cyan-300" />
                  <span className="text-white font-semibold">
                    {new Date().toLocaleDateString('es-ES', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2 bg-green-500/20 backdrop-blur-sm px-4 py-2 rounded-2xl">
                  <Target className="w-5 h-5 text-green-300" />
                  <span className="text-green-200 font-semibold">
                    {stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0}% Actividad
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
              {/* Filtro elegante */}
              <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-xl px-6 py-4 rounded-2xl border border-white/20">
                <Filter className="w-5 h-5 text-cyan-300" />
                <select 
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="bg-transparent text-white font-bold text-sm focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="all" className="text-gray-900">🏆 Todos los Estados</option>
                  <option value="active" className="text-gray-900">💚 Solo Activos</option>
                  <option value="pending" className="text-gray-900">⏳ Solo Pendientes</option>
                  <option value="inactive" className="text-gray-900">😴 Solo Inactivos</option>
                </select>
              </div>
              
              {/* Botón CTA premium */}
              <button
                onClick={onAddNew}
                className="group relative bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-10 py-5 rounded-2xl font-black text-lg shadow-2xl hover:shadow-cyan-500/50 transition-all duration-500 transform hover:scale-110 hover:rotate-1"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center space-x-3">
                  <UserPlus className="w-6 h-6" />
                  <span>Nuevo Socio</span>
                  <Star className="w-5 h-5 text-yellow-300" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards Premium */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div 
              key={index} 
              className={`group relative overflow-hidden bg-gradient-to-br ${card.bgGradient} p-8 rounded-3xl shadow-2xl ${card.shadowColor} hover:shadow-3xl transition-all duration-700 border border-white/50 hover:scale-105 hover:-translate-y-2`}
            >
              {/* Efecto de brillo animado */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              {/* Decoración de fondo */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
              
              <div className="relative space-y-6">
                {/* Header de la card */}
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-gray-600 font-bold text-sm uppercase tracking-wider">
                      {card.title}
                    </p>
                    <p className="text-gray-500 text-xs font-medium">
                      {card.subtitle}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs font-black px-3 py-1 rounded-full ${
                      card.trend.startsWith('+') ? 'bg-green-200 text-green-800' :
                      card.trend === '!!' ? 'bg-red-200 text-red-800' :
                      'bg-blue-200 text-blue-800'
                    }`}>
                      {card.trend}
                    </span>
                  </div>
                </div>

                {/* Valor principal */}
                <div className="flex items-end space-x-4">
                  <div className="flex-1">
                    <p className="text-5xl font-black text-gray-900 leading-none mb-1">
                      {card.value}
                    </p>
                    
                    {/* Barra de progreso mini */}
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                      <div 
                        className={`bg-gradient-to-r ${card.gradient} h-2 rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: `${Math.min((card.value / stats.total) * 100, 100) || 0}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className={`p-5 bg-gradient-to-br ${card.iconBg} rounded-2xl shadow-2xl group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
        {/* Sección principal de socios */}
        <div className="xl:col-span-3">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-10 border border-white/50 relative overflow-hidden">
            {/* Decoración de fondo */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full -translate-x-20 -translate-y-20 opacity-60"></div>
            
            <div className="relative">
              <div className="flex items-center justify-between mb-10">
                <div className="space-y-2">
                  <h2 className="text-3xl font-black bg-gradient-to-r from-gray-900 via-purple-800 to-indigo-900 bg-clip-text text-transparent">
                    Socios Destacados
                  </h2>
                  <div className="flex items-center space-x-3 text-gray-600">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                    <span className="font-semibold">Actividad reciente</span>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-indigo-50 px-5 py-3 rounded-2xl border border-blue-200">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  <span className="text-blue-800 font-bold text-sm">
                    {filteredMembers.length} miembros
                  </span>
                </div>
              </div>
              
              {recentMembers.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-32 h-32 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 rounded-3xl mx-auto mb-8 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-3xl opacity-20 animate-pulse"></div>
                    <Users className="w-16 h-16 text-indigo-600 relative" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    ¡Tu Club te está esperando! 🌟
                  </h3>
                  <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto leading-relaxed">
                    Comienza a construir una comunidad increíble agregando tu primer socio al sistema
                  </p>
                  
                  <button
                    onClick={onAddNew}
                    className="group bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white px-12 py-6 rounded-2xl hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 transition-all duration-500 font-black shadow-2xl hover:shadow-purple-500/50 text-xl transform hover:scale-105"
                  >
                    <div className="flex items-center space-x-4">
                      <UserPlus className="w-7 h-7" />
                      <span>Crear Primer Socio</span>
                      <Star className="w-6 h-6 text-yellow-300 group-hover:rotate-12 transition-transform" />
                    </div>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {recentMembers.map(member => (
                    <MemberCard
                      key={member.id}
                      member={member}
                      onView={onView}
                      onEdit={onEdit}
                      onDeactivate={onDeactivate}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar informativo premium */}
        <div className="xl:col-span-2 space-y-6">
          {/* Distribución de membresías */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-green-100 to-emerald-100 rounded-full translate-x-16 -translate-y-16 opacity-60"></div>
            
            <div className="relative">
              <h3 className="text-2xl font-black bg-gradient-to-r from-emerald-800 to-green-700 bg-clip-text text-transparent mb-8">
                Estado de Membresías 📊
              </h3>
              
              <div className="space-y-5">
                {[
                  { 
                    label: 'Socios Activos', 
                    value: stats.active, 
                    color: 'emerald', 
                    emoji: '💚',
                    percentage: stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0 
                  },
                  { 
                    label: 'En Proceso', 
                    value: stats.pending, 
                    color: 'amber', 
                    emoji: '⏳',
                    percentage: stats.total > 0 ? Math.round((stats.pending / stats.total) * 100) : 0 
                  },
                  { 
                    label: 'Lista de Espera', 
                    value: stats.inactive, 
                    color: 'slate', 
                    emoji: '😴',
                    percentage: stats.total > 0 ? Math.round((stats.inactive / stats.total) * 100) : 0 
                  },
                  { 
                    label: 'Suspendidos', 
                    value: stats.suspended, 
                    color: 'red', 
                    emoji: '🚫',
                    percentage: stats.total > 0 ? Math.round((stats.suspended / stats.total) * 100) : 0 
                  }
                ].map((item, index) => (
                  <div key={index} className={`group relative overflow-hidden p-5 bg-gradient-to-r from-${item.color}-50 via-${item.color}-50 to-white rounded-2xl border-2 border-${item.color}-200/50 hover:border-${item.color}-300 transition-all duration-300 hover:scale-105`}>
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{item.emoji}</span>
                        <span className="font-bold text-gray-800">{item.label}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={`font-black text-2xl text-${item.color}-700`}>{item.value}</span>
                        <span className={`text-sm font-black px-3 py-1 rounded-full bg-${item.color}-200 text-${item.color}-800`}>
                          {item.percentage}%
                        </span>
                      </div>
                    </div>
                    
                    <div className={`w-full bg-${item.color}-200 rounded-full h-3 relative overflow-hidden`}>
                      <div 
                        className={`bg-gradient-to-r from-${item.color}-500 to-${item.color}-600 h-3 rounded-full transition-all duration-1000 ease-out relative`}
                        style={{ width: `${item.percentage}%` }}
                      >
                        <div className="absolute inset-0 bg-white/30 animate-pulse rounded-full"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Centro de notificaciones premium */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-28 h-28 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full -translate-x-14 -translate-y-14 opacity-60"></div>
            
            <div className="relative">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black bg-gradient-to-r from-amber-800 to-orange-700 bg-clip-text text-transparent">
                  Centro de Alertas 🚨
                </h3>
                <div className="relative">
                  <Bell className="w-6 h-6 text-amber-500" />
                  {pendingActions.length > 0 && (
                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">{pendingActions.length}</span>
                    </div>
                  )}
                </div>
              </div>
              
              {pendingActions.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full mx-auto mb-6 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-green-400 rounded-full opacity-20 animate-ping"></div>
                    <UserCheck className="w-10 h-10 text-green-600 relative" />
                  </div>
                  <p className="text-green-700 font-black text-xl mb-2">¡Todo perfecto! ✨</p>
                  <p className="text-green-600 font-semibold">No hay tareas pendientes</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {pendingActions.slice(0, 3).map((member, index) => (
                    <div key={member.id} className="group p-5 bg-gradient-to-r from-amber-50 via-orange-50 to-red-50 rounded-2xl border-2 border-amber-200/50 hover:border-amber-300 hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center justify-between">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-amber-200 to-orange-200 rounded-xl flex items-center justify-center">
                              <span className="font-bold text-amber-800">
                                {member.firstName.charAt(0)}{member.lastName.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <p className="font-black text-gray-900">
                                {member.firstName} {member.lastName}
                              </p>
                              <p className="text-sm text-amber-700 font-bold">
                                {member.status === 'pending' ? '🔄 Activación pendiente' : '⚕️ Renovar certificado médico'}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => onEdit(member)}
                          className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-5 py-3 rounded-xl hover:from-amber-600 hover:to-orange-600 text-sm font-black transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-110"
                        >
                          Resolver 🚀
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  {pendingActions.length > 3 && (
                    <div className="text-center pt-4">
                      <p className="text-amber-700 font-bold">
                        +{pendingActions.length - 3} alertas más requieren tu atención ⚡
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Panel de métricas premium */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/50 relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-blue-100 to-cyan-100 rounded-full translate-x-12 translate-y-12 opacity-60"></div>
            
            <div className="relative">
              <h3 className="text-2xl font-black bg-gradient-to-r from-blue-800 to-cyan-700 bg-clip-text text-transparent mb-8">
                Métricas de Rendimiento 📈
              </h3>
              
              <div className="space-y-6">
                <div className="p-6 bg-gradient-to-r from-emerald-50 via-green-50 to-teal-50 rounded-2xl border-2 border-emerald-200/50 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-200/50 rounded-full translate-x-8 -translate-y-8"></div>
                  
                  <div className="relative flex justify-between items-center mb-4">
                    <div className="flex items-center space-x-3">
                      <Award className="w-6 h-6 text-emerald-600" />
                      <span className="font-black text-gray-800">Cobertura Médica</span>
                    </div>
                    <span className="font-black text-emerald-700 text-2xl">
                      {stats.total > 0 ? Math.round((stats.withMedicalClearance / stats.total) * 100) : 0}%
                    </span>
                  </div>
                  
                  <div className="w-full bg-emerald-200 rounded-full h-4 relative overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 h-4 rounded-full transition-all duration-1000 ease-out relative"
                      style={{ width: `${stats.total > 0 ? Math.round((stats.withMedicalClearance / stats.total) * 100) : 0}%` }}
                    >
                      <div className="absolute inset-0 bg-white/40 animate-pulse rounded-full"></div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 bg-gradient-to-r from-blue-50 via-cyan-50 to-indigo-50 rounded-2xl border-2 border-blue-200/50 relative overflow-hidden">
                  <div className="absolute bottom-0 left-0 w-16 h-16 bg-blue-200/50 rounded-full -translate-x-8 translate-y-8"></div>
                  
                  <div className="relative flex justify-between items-center mb-4">
                    <div className="flex items-center space-x-3">
                      <Target className="w-6 h-6 text-blue-600" />
                      <span className="font-black text-gray-800">Engagement Rate</span>
                    </div>
                    <span className="font-black text-blue-700 text-2xl">
                      {stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0}%
                    </span>
                  </div>
                  
                  <div className="w-full bg-blue-200 rounded-full h-4 relative overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-500 via-cyan-500 to-indigo-500 h-4 rounded-full transition-all duration-1000 ease-out relative"
                      style={{ width: `${stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0}%` }}
                    >
                      <div className="absolute inset-0 bg-white/40 animate-pulse rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};