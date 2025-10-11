import React, { useState, useEffect } from 'react';
import { Member } from './types/member';
import { generateId } from './utils/memberData';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { MemberForm } from './components/MemberForm';
import { MemberProfile } from './components/MemberProfile';
import { MemberSearch } from './components/MemberSearch';
import { DeactivationModal } from './components/DeactivationModal';
import { SuccessModal } from './components/SuccessModal';

const initialMembers: Member[] = [
    {
      id: '1',
      firstName: 'Juan Carlos',
      lastName: 'González',
      dni: '12345678',
      birthDate: '1985-03-15',
      phone: '+54 11 1234-5678',
      email: 'juan.gonzalez@email.com',
      address: 'Av. Corrientes 1234, CABA',
      medicalClearance: true,
      medicalHistory: [],
      emergencyContact: {
        firstName: 'María',
        lastName: 'González',
        relationship: 'Esposa',
        phone: '+54 11 9876-5432'
      },
      status: 'active',
      statusHistory: [],
      createdAt: '2024-01-10',
      updatedAt: '2024-01-20'
    },
    {
      id: '2',
      firstName: 'Ana',
      lastName: 'Rodríguez',
      dni: '87654321',
      birthDate: '1990-07-22',
      phone: '+54 11 2468-1357',
      email: 'ana.rodriguez@email.com',
      address: 'Belgrano 567, San Martín',
      medicalClearance: false,
      medicalHistory: [],
      emergencyContact: {
        firstName: 'Carlos',
        lastName: 'Rodríguez',
        relationship: 'Padre',
        phone: '+54 11 1357-2468'
      },
      status: 'pending',
      statusHistory: [],
      createdAt: '2024-01-25',
      updatedAt: '2024-01-25'
    }
];

type ViewType = 'dashboard' | 'add' | 'edit' | 'view' | 'search' | 'settings';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [showDeactivationModal, setShowDeactivationModal] = useState(false);
  const [memberToDeactivate, setMemberToDeactivate] = useState<Member | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [members, setMembers] = useState<Member[]>(() => {
    try {
      const savedMembers = localStorage.getItem('miClubAppMembers');
      return savedMembers ? JSON.parse(savedMembers) : initialMembers;
    } catch (error) {
      console.error("Error loading members from localStorage", error);
      return initialMembers;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('miClubAppMembers', JSON.stringify(members));
    } catch (error) {
      console.error("Error saving members to localStorage", error);
    }
  }, [members]);

  const handleSaveMember = (member: Member) => {
    setMembers(prev => {
      if (member.id) {
        const existingIndex = prev.findIndex(m => m.id === member.id);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = { ...member, updatedAt: new Date().toISOString() };
          return updated;
        }
      }
      const newMember = {
        ...member,
        id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      return [...prev, newMember];
    });
    setShowSuccessModal(true);
    setCurrentView('dashboard');
    setSelectedMember(null);
  };

  const handleViewMember = (member: Member) => {
    setSelectedMember(member);
    setCurrentView('view');
  };

  const handleEditMember = (member: Member) => {
    setSelectedMember(member);
    setCurrentView('edit');
  };

  const handleDeactivateMember = (member: Member) => {
    setMemberToDeactivate(member);
    setShowDeactivationModal(true);
  };

  const confirmDeactivation = (reason: string) => {
    if (!memberToDeactivate) return;
    const now = new Date().toISOString();
    const updatedMember: Member = {
      ...memberToDeactivate,
      status: 'inactive',
      deactivatedAt: now,
      deactivationReason: reason,
      deactivatedBy: 'Admin',
      updatedAt: now,
      statusHistory: [
        ...memberToDeactivate.statusHistory,
        {
          id: generateId(),
          previousStatus: memberToDeactivate.status,
          newStatus: 'inactive',
          date: now,
          reason,
          changedBy: 'Admin'
        }
      ]
    };
    setMembers(prev => prev.map(m => m.id === memberToDeactivate.id ? updatedMember : m));
    setShowDeactivationModal(false);
    setMemberToDeactivate(null);
  };

  const handleAddNewMember = () => {
    setSelectedMember(null);
    setCurrentView('add');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedMember(null);
  };

  const handleViewChange = (view: string) => {
    setCurrentView(view as ViewType);
    setSelectedMember(null);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard
            members={members}
            onView={handleViewMember}
            onEdit={handleEditMember}
            onDeactivate={handleDeactivateMember}
            onAddNew={handleAddNewMember}
          />
        );
      case 'add':
        return (
          <MemberForm
            onSave={handleSaveMember}
            onCancel={handleBackToDashboard}
            isEdit={false}
          />
        );
      case 'edit':
        return selectedMember ? (
          <MemberForm
            member={selectedMember}
            onSave={handleSaveMember}
            onCancel={handleBackToDashboard}
            isEdit={true}
          />
        ) : null;
      case 'view':
        return selectedMember ? (
          <MemberProfile
            member={selectedMember}
            onBack={handleBackToDashboard}
            onEdit={handleEditMember}
            onDeactivate={handleDeactivateMember}
          />
        ) : null;
      case 'search':
        return (
          <MemberSearch
            members={members}
            onView={handleViewMember}
            onEdit={handleEditMember}
            onDeactivate={handleDeactivateMember}
          />
        );
      case 'settings':
        return (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">
                Configuración del Sistema
              </h1>
              <p className="text-gray-600">
                Funcionalidad de configuración en desarrollo...
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Layout currentView={currentView} onViewChange={handleViewChange}>
        {renderCurrentView()}
      </Layout>

      {showDeactivationModal && memberToDeactivate && (
        <DeactivationModal
          member={memberToDeactivate}
          onConfirm={confirmDeactivation}
          onCancel={() => {
            setShowDeactivationModal(false);
            setMemberToDeactivate(null);
          }}
        />
      )}

      {showSuccessModal && (
        <SuccessModal
          message="El socio ha sido guardado con éxito."
          onClose={() => setShowSuccessModal(false)}
        />
      )}
    </div>
  );
}

export default App;