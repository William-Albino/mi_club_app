import React from 'react';
import { Users, UserPlus, Search, Settings } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: string;
  onViewChange: (view: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onViewChange }) => {
  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: Users, badge: null },
    { id: 'add', name: 'Nuevo Socio', icon: UserPlus, badge: null },
    { id: 'search', name: 'Buscar Socios', icon: Search, badge: null },
    { id: 'settings', name: 'Configuración', icon: Settings, badge: null }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex">
      {/* Sidebar modernizado */}
      <div className="w-72 bg-white/95 backdrop-blur-xl shadow-2xl border-r border-white/20 flex flex-col relative">
        {/* Gradiente decorativo */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 via-purple-600/5 to-blue-600/5 pointer-events-none"></div>
        
        {/* Header del sidebar */}
        <div className="relative p-8 text-center border-b border-gray-100">
          {/* Logo personalizado */}
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl overflow-hidden shadow-lg bg-white p-2">
            <img 
              src="Fotos/logo.png" 
              alt="Mi Club App Logo" 
              className="w-full h-full object-contain"
              onError={(e) => {
                // Fallback en caso de que no se encuentre el logo
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            {/* Fallback icon (se oculta si el logo carga correctamente) */}
            <div className="w-full h-full bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center" style={{display: 'none'}}>
              <Users className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Mi Club App
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Sistema de Gestión
          </p>
        </div>
        
        {/* Navegación */}
        <nav className="flex-1 p-6">
          <div className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`relative w-full flex items-center px-5 py-4 rounded-2xl transition-all duration-300 group ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-2xl shadow-indigo-500/25 scale-105'
                      : 'text-gray-600 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:text-indigo-700 hover:scale-105'
                  }`}
                >
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl blur opacity-75 -z-10"></div>
                  )}
                  <Icon className={`w-6 h-6 mr-4 transition-colors ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-indigo-600'}`} />
                  <span className="font-semibold text-left flex-1">{item.name}</span>
                  {item.badge && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Footer del sidebar */}
        <div className="relative p-6 border-t border-gray-100">
          <div className="text-center">
            <p className="text-xs text-gray-400 mb-2">Versión 2.1.0</p>
            <p className="text-xs text-gray-500 font-medium">© 2025 Mi Club App</p>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <main className="flex-1 overflow-auto relative">
        {/* Gradiente de fondo */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-blue-50/30 to-indigo-50/50 pointer-events-none"></div>
        <div className="relative p-8 min-h-full">
          {children}
        </div>
      </main>
    </div>
  );
};