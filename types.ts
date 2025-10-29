import type { Dispatch, SetStateAction } from 'react';
import type { GroundingChunk } from "@google/genai";

export enum UserPersona {
  ImpulsiveStudent = 'ImpulsiveStudent',
  BusyMom = 'BusyMom',
  RetiredInvestor = 'RetiredInvestor',
}

export interface Persona {
  id: UserPersona;
  name: string;
  age: number;
  occupation: string;
  description: string;
  needs: string;
  value: string;
  avatar: string;
  systemInstruction: string;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  sources?: GroundingChunk[];
}

export interface Asset {
  name: string;
  ticker: string;
  value: number;
  change: number;
  // Fix: Changed ReactElement to JSX.Element for better JSX typing.
  icon: JSX.Element;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'buy' | 'sell' | 'deposit';
}

export interface MarketIndex {
    name: string;
    value: number;
    change: number;
}

export type View = 'dashboard' | 'chat';

export interface AppContextType {
  selectedPersona: Persona | null;
  setSelectedPersona: Dispatch<SetStateAction<Persona | null>>;
  currentView: View;
  setCurrentView: Dispatch<SetStateAction<View>>;
  messages: Message[];
  setMessages: Dispatch<SetStateAction<Message[]>>;
}