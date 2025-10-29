
import { createContext } from 'react';
import type { AppContextType } from '../types';

export type View = 'dashboard' | 'chat';

export const AppContext = createContext<AppContextType | undefined>(undefined);
