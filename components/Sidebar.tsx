import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { resetChat } from '../services/geminiService';
import { ChartBarIcon, ChatBubbleLeftRightIcon, ArrowPathIcon } from './Icons';

const NavItem: React.FC<{
  // Fix: Changed icon type to JSX.Element to resolve issue with passing props via React.cloneElement.
  icon: JSX.Element;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-md transition-colors duration-200 ${
      isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'
    }`}
  >
    {React.cloneElement(icon, { className: 'h-5 w-5 mr-3' })}
    <span>{label}</span>
  </button>
);

const Sidebar: React.FC = () => {
  const { selectedPersona, setSelectedPersona, currentView, setCurrentView } = useAppContext();

  const handleReset = () => {
    resetChat();
    setSelectedPersona(null);
  };

  if (!selectedPersona) return null;

  return (
    <aside className="w-64 bg-gray-950 p-4 flex flex-col border-r border-gray-800">
      <div className="flex items-center mb-8">
        <ChartBarIcon className="h-8 w-8 text-blue-500" />
        <h1 className="text-xl font-bold ml-2 text-white">AI 에이전트</h1>
      </div>

      <div className="flex-1">
        <div className="mb-8 p-4 bg-gray-800 rounded-lg">
          <div className="flex items-center mb-3">
            <img src={selectedPersona.avatar} alt={selectedPersona.name} className="w-12 h-12 rounded-full border-2 border-blue-500" />
            <div className="ml-3">
              <h2 className="font-bold text-white">{selectedPersona.name}</h2>
              <p className="text-xs text-gray-400">{selectedPersona.occupation}</p>
            </div>
          </div>
          <p className="text-xs text-gray-400 italic">"{selectedPersona.needs}"</p>
        </div>

        <nav className="space-y-2">
          <NavItem
            icon={<ChartBarIcon />}
            label="대시보드"
            isActive={currentView === 'dashboard'}
            onClick={() => setCurrentView('dashboard')}
          />
          <NavItem
            icon={<ChatBubbleLeftRightIcon />}
            label="AI 채팅"
            isActive={currentView === 'chat'}
            onClick={() => setCurrentView('chat')}
          />
        </nav>
      </div>

      <div className="mt-auto">
        <button
          onClick={handleReset}
          className="flex items-center w-full px-4 py-3 text-sm font-medium rounded-md text-gray-300 hover:bg-gray-700 transition-colors duration-200"
        >
          <ArrowPathIcon className="h-5 w-5 mr-3" />
          <span>페르소나 변경</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;