
import React from 'react';
// Fix: 'UserPersona' cannot be used as a value because it was imported using 'import type'.
import { UserPersona } from '../types';
import { PERSONAS } from '../constants';
import { ChartBarIcon } from './Icons';

interface PersonaSelectorProps {
  onSelectPersona: (persona: UserPersona) => void;
}

const PersonaCard: React.FC<{ persona: typeof PERSONAS[keyof typeof PERSONAS]; onSelect: () => void; }> = ({ persona, onSelect }) => (
    <div 
      className="bg-gray-800 rounded-lg p-6 flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300 cursor-pointer border border-gray-700 hover:border-blue-500"
      onClick={onSelect}
    >
      <img src={persona.avatar} alt={persona.name} className="w-24 h-24 rounded-full mb-4 border-4 border-gray-700" />
      <h3 className="text-xl font-bold text-white mb-2">{persona.name}</h3>
      <p className="text-sm text-gray-400 mb-4">{persona.age}, {persona.occupation}</p>
      <p className="text-gray-300 text-sm">{persona.description}</p>
    </div>
);

const PersonaSelector: React.FC<PersonaSelectorProps> = ({ onSelectPersona }) => {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
        <div className="text-center mb-12">
            <ChartBarIcon className="h-16 w-16 mx-auto text-blue-500 mb-4" />
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">금융 AI 에이전트</h1>
            <p className="text-lg text-gray-400">당신의 투자 성향에 맞는 페르소나를 선택해주세요.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
            <PersonaCard persona={PERSONAS.ImpulsiveStudent} onSelect={() => onSelectPersona(UserPersona.ImpulsiveStudent)} />
            <PersonaCard persona={PERSONAS.BusyMom} onSelect={() => onSelectPersona(UserPersona.BusyMom)} />
            <PersonaCard persona={PERSONAS.RetiredInvestor} onSelect={() => onSelectPersona(UserPersona.RetiredInvestor)} />
        </div>
    </div>
  );
};

export default PersonaSelector;
