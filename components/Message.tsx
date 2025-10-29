
import React from 'react';
import type { Message as MessageType } from '../types';
import { useAppContext } from '../hooks/useAppContext';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MessageProps {
  message: MessageType;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const { selectedPersona } = useAppContext();
  const isUser = message.sender === 'user';

  const avatarSrc = isUser ? `https://i.pravatar.cc/150?u=user` : selectedPersona?.avatar;

  const SourceList: React.FC<{ sources: NonNullable<MessageType['sources']> }> = ({ sources }) => {
    if (!sources || sources.length === 0) return null;

    const validSources = sources.filter(s => s.web?.uri && s.web?.title);
    if (validSources.length === 0) return null;
    
    return (
        <div className="mt-4 border-t border-gray-700 pt-3">
            <h4 className="text-xs font-semibold text-gray-400 mb-2">출처:</h4>
            <ul className="space-y-1">
                {validSources.map((source, index) => (
                    <li key={index}>
                        <a 
                            href={source.web.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-xs text-blue-400 hover:underline break-all"
                        >
                            {index + 1}. {source.web.title || source.web.uri}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
  };


  return (
    <div className={`flex items-start gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <img src={avatarSrc} alt="AI Avatar" className="w-8 h-8 rounded-full" />
      )}
      <div
        className={`rounded-lg p-4 max-w-xl ${
          isUser
            ? 'bg-blue-600 text-white'
            : 'bg-gray-800 text-gray-200'
        }`}
      >
        <div className="prose prose-sm prose-invert max-w-none">
             <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.text}</ReactMarkdown>
        </div>
        {!isUser && <SourceList sources={message.sources || []} />}
      </div>
       {isUser && (
        <img src={avatarSrc} alt="User Avatar" className="w-8 h-8 rounded-full" />
      )}
    </div>
  );
};

export default Message;
