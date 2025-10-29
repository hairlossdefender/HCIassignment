
import React from 'react';

export const AppleIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.333 10.333c0-3.333-2-5-4.666-5-2.667 0-4.667 2-4.667 4.667 0 3.333 2.667 4.667 4.667 4.667a2.667 2.667 0 002.666-2.667zm-4.666-8a7.333 7.333 0 100 14.666A7.333 7.333 0 0014.667 2.333z" />
  </svg>
);

export const GoogleIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.35 11.1h-9.1v2.7h5.2c-.2 1-1.2 2.7-3.2 2.7-2.3 0-4.2-1.9-4.2-4.2s1.9-4.2 4.2-4.2c1.2 0 2.1.5 2.6 1l2-2c-1.2-1.2-2.8-2-4.6-2-3.9 0-7 3.1-7 7s3.1 7 7 7c4.1 0 6.7-2.8 6.7-6.8 0-.5-.1-.9-.2-1.3z"/>
  </svg>
);

export const NvidiaIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.68.342c.427-.234.933-.234 1.36 0L22.657 6.3c.427.234.68.69.68 1.18v10.198c0 .49-.253.946-.68 1.18l-10.316 5.658c-.427.234-.933.234-1.36 0L1.343 18.858c-.427-.234-.68-.69-.68-1.18V7.48c0-.49.253-.946.68-1.18L11.68.342zM12 2.25L3.26 7.27v9.46L12 21.75l8.74-4.78v-9.46L12 2.25zM12 7.788l-6.234 3.41v1.604L12 16.212l6.234-3.41v-1.604L12 7.788z"/>
    </svg>
);

export const DollarSignIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8v1m0 6v1m-2-5h4m-4 4h4m6-4a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const ReceiptIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);

export const ChartBarIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
);

export const ChatBubbleLeftRightIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.72 3.72a1.05 1.05 0 0 1-1.485 0l-3.72-3.72a2.123 2.123 0 0 1-1.98-2.193V10.608c0-.97 0.616-1.813 1.5-2.097m0 0A3.75 3.75 0 0 0 4.5 12.5v4.286c0 1.136.847 2.1 1.98 2.193l3.72 3.72a1.05 1.05 0 0 0 1.485 0l3.72-3.72a2.123 2.123 0 0 0 1.98-2.193V12.5A3.75 3.75 0 0 0 16.5 8.511m0 0a4.502 4.502 0 0 0-3.683-2.428C11.522 5.51 10.062 5 8.5 5c-1.74 0-3.32.56-4.5 1.5" />
    </svg>
);

export const ArrowPathIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 11.667 0l3.181-3.183m-11.667-11.667a8.25 8.25 0 0 1 11.667 0l3.181 3.183m-11.667-11.667-3.181 3.183a8.25 8.25 0 0 0 0 11.667l3.181 3.183" />
    </svg>
);

export const PaperAirplaneIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
    </svg>
);
