
import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { sendMessageToAI } from '../services/geminiService';
import Message from './Message';
import PromptInput from './PromptInput';
import { ChatBubbleLeftRightIcon } from './Icons';
import type { GenerateContentResponse } from "@google/genai";

const ChatView: React.FC = () => {
  const { selectedPersona, messages, setMessages } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading || !selectedPersona) return;

    const userMessage = { id: Date.now().toString(), text, sender: 'user' as const };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response: GenerateContentResponse = await sendMessageToAI(userMessage, selectedPersona);
      const aiText = response.text;
      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks;

      const aiMessage = {
        id: (Date.now() + 1).toString(),
        text: aiText,
        sender: 'ai' as const,
        sources: sources,
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        text: "죄송합니다, 답변을 생성하는 중에 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
        sender: 'ai' as const,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-900">
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          {messages.length === 0 ? (
            <div className="text-center text-gray-400 mt-12">
                <ChatBubbleLeftRightIcon className="h-16 w-16 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">AI 어드바이저와 대화를 시작하세요</h2>
                <p>{selectedPersona?.name}님, 무엇이 궁금하신가요? 금융 관련 질문을 자유롭게 해보세요.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((msg) => (
                <Message key={msg.id} message={msg} />
              ))}
               {isLoading && (
                 <div className="flex items-center justify-start">
                    <div className="flex items-center space-x-2 bg-gray-800 text-sm text-white rounded-lg p-3 max-w-xl">
                        <span className="animate-pulse">●</span>
                        <span className="animate-pulse delay-150">●</span>
                        <span className="animate-pulse delay-300">●</span>
                    </div>
                </div>
               )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>
      <div className="p-6 bg-gray-900 border-t border-gray-800">
        <div className="max-w-4xl mx-auto">
          <PromptInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default ChatView;
