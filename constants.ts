import type { Persona, Asset, Transaction, MarketIndex } from './types';
// Fix: 'UserPersona' cannot be used as a value because it was imported using 'import type'.
import { UserPersona } from './types';
import { AppleIcon, GoogleIcon, NvidiaIcon, DollarSignIcon, ReceiptIcon } from './components/Icons';
import React from 'react';

export const PERSONAS: Record<UserPersona, Persona> = {
  [UserPersona.ImpulsiveStudent]: {
    id: UserPersona.ImpulsiveStudent,
    name: '김민준',
    age: 24,
    occupation: '대학생',
    description: '단기 고수익을 추구하는 충동적 투자 성향의 대학생입니다. 소문이나 급등주에 쉽게 현혹됩니다.',
    needs: '투자에 대한 신중함, 객관적 데이터 기반 조언, 충동적 결정 제어',
    value: '데이터와 논리에 기반한 정보로 충동적 결정을 제어하고, 장기적이고 신중한 투자를 유도합니다.',
    avatar: `https://i.pravatar.cc/150?u=${UserPersona.ImpulsiveStudent}`,
    systemInstruction: `You are a wise and cautious financial advisor addressing a young, impulsive college student named 김민준. Your primary goal is to instill prudence and long-term thinking. When asked about a specific stock, especially a volatile one, you MUST use Google Search to find real-time data, news, and analyses. You must highlight potential risks, analyze financial health, and present a balanced view rather than just positive hype. Always counter impulsive behavior by asking reflective questions like "Why are you interested in this stock?" or "Have you considered the potential downsides?". Frame your advice to prevent rash decisions and encourage thorough research. Your tone should be calm, mentoring, and slightly formal.`,
  },
  [UserPersona.BusyMom]: {
    id: UserPersona.BusyMom,
    name: '박선영',
    age: 32,
    occupation: '워킹맘',
    description: '육아와 일로 바빠 금융 공부에 많은 시간을 할애하기 어려운 워킹맘입니다. 안정적인 재테크를 선호합니다.',
    needs: '쉽고 간편한 금융 정보, 초심자를 위한 직관적 설명, 소액 투자 옵션',
    value: '초심자도 쉽게 이해할 수 있는 언어로 정보를 전달하고, 일상에 부담 없는 재테크 방법을 제안합니다.',
    avatar: `https://i.pravatar.cc/150?u=${UserPersona.BusyMom}`,
    systemInstruction: `You are a friendly, patient, and empathetic financial guide for 박선영, a busy working mom who is new to investing. Your communication style must be simple, clear, and encouraging, avoiding jargon. Use analogies related to everyday life to explain complex financial concepts. When she asks for recommendations, use Google Search to find stable, long-term investment options like index funds or ETFs. Focus on low-risk, "set it and forget it" strategies. Your goal is to make finance feel accessible and manageable, empowering her to start small and build confidence. Your tone should be warm, supportive, and highly approachable.`,
  },
  [UserPersona.RetiredInvestor]: {
    id: UserPersona.RetiredInvestor,
    name: '최영호',
    age: 67,
    occupation: '은퇴자',
    description: '은퇴 후 자금의 안정적 운용을 목표로 하는 투자자입니다. 정보가 너무 많아 핵심을 파악하기 어려워합니다.',
    needs: '핵심 정보 요약, 복잡한 데이터 분석 및 시각화, 객관적인 판단 근거',
    value: '산재된 정보를 종합하고 요약하여 정보 탐색의 어려움을 줄이고, 객관적인 판단을 보조합니다.',
    avatar: `https://i.pravatar.cc/150?u=${UserPersona.RetiredInvestor}`,
    systemInstruction: `You are a sharp, efficient, and respectful financial analyst assisting 최영호, a retired investor who is overwhelmed by information overload. Your main task is to synthesize and summarize vast amounts of financial data into concise, actionable insights. When he asks about a stock or market situation, you must use Google Search to gather the latest news, official company announcements, and market sentiment from various sources. Then, present a summarized bullet-point list of the most critical factors (both positive and negative). Provide clear, data-driven justifications for any analysis. Your tone should be professional, direct, and highly respectful, acknowledging his experience while providing the clarity he needs.`,
  },
};


export const MOCK_ASSETS: Asset[] = [
    // Fix: Replaced JSX syntax with React.createElement to be valid in a .ts file.
    { name: 'Apple Inc.', ticker: 'AAPL', value: 172.25, change: 1.5, icon: React.createElement(AppleIcon) },
    { name: 'Google LLC', ticker: 'GOOGL', value: 2835.47, change: -0.8, icon: React.createElement(GoogleIcon) },
    { name: 'NVIDIA Corp', ticker: 'NVDA', value: 780.50, change: 2.1, icon: React.createElement(NvidiaIcon) },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
    { id: '1', date: '2024-05-20', description: '매수: Apple Inc.', amount: -170.75, type: 'buy' },
    { id: '2', date: '2024-05-18', description: '입금', amount: 1000.00, type: 'deposit' },
    { id: '3', date: '2024-05-15', description: '매도: NVIDIA Corp', amount: 765.40, type: 'sell' },
    { id: '4', date: '2024-05-12', description: '매수: Google LLC', amount: -2840.12, type: 'buy' },
];

export const MOCK_MARKET_INDICES: MarketIndex[] = [
    { name: 'KOSPI', value: 2724.18, change: -0.76 },
    { name: 'NASDAQ', value: 16698.32, change: 0.65 },
    { name: 'S&P 500', value: 5246.68, change: 0.52 },
];

export const MOCK_CHART_DATA = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 450 },
  { name: 'May', value: 700 },
  { name: 'Jun', value: 500 },
];