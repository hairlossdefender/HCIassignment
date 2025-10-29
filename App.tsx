
import React, { useState, useMemo } from 'react';
import { AppContext, View } from './contexts/AppContext';
import type { Message, Persona, UserPersona } from './types';
import { PERSONAS } from './constants';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ChatView from './components/ChatView';
import PersonaSelector from './components/PersonaSelector';

const App: React.FC = () => {
  const [selectedPersona, setSelectedPersona] = useState<Persona | null>(null);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [messages, setMessages] = useState<Message[]>([]);

  const handleSelectPersona = (persona: UserPersona) => {
    setSelectedPersona(PERSONAS[persona]);
    setMessages([]);
    setCurrentView('dashboard');
  };

  const contextValue = useMemo(() => ({
    selectedPersona,
    setSelectedPersona,
    currentView,
    setCurrentView,
    messages,
    setMessages
  }), [selectedPersona, currentView, messages]);

  const MainContent: React.FC = () => {
    if (!selectedPersona) {
      return <PersonaSelector onSelectPersona={handleSelectPersona} />;
    }
    return (
      <div className="flex h-full">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          {currentView === 'dashboard' ? <Dashboard /> : <ChatView />}
        </main>
      </div>
    );
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className="h-full w-full bg-gray-900 text-gray-200 font-sans">
        <MainContent />
      </div>
    </AppContext.Provider>
  );
};

export default App;
