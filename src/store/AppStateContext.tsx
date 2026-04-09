import {
  PropsWithChildren,
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { mockCards } from '../data/mockCards';
import { AppLanguage, AppThemeMode, AuthStep, CardItem } from '../types';

type AppStateContextValue = {
  authStep: AuthStep;
  email: string;
  otp: string;
  themeMode: AppThemeMode;
  language: AppLanguage;
  cards: CardItem[];
  finishSplash: () => void;
  submitEmail: (nextEmail: string) => void;
  submitOtp: (nextOtp: string) => void;
  logout: () => void;
  setThemeMode: (mode: AppThemeMode) => void;
  setLanguage: (language: AppLanguage) => void;
};

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export function AppStateProvider({ children }: PropsWithChildren) {
  const [authStep, setAuthStep] = useState<AuthStep>('splash');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [themeMode, setThemeMode] = useState<AppThemeMode>('light');
  const [language, setLanguage] = useState<AppLanguage>('az');

  const finishSplash = useCallback(() => {
    setAuthStep('login');
  }, []);

  const submitEmail = useCallback((nextEmail: string) => {
    setEmail(nextEmail);
    setAuthStep('otp');
  }, []);

  const submitOtp = useCallback((nextOtp: string) => {
    setOtp(nextOtp);
    setAuthStep('home');
  }, []);

  const logout = useCallback(() => {
    setOtp('');
    setAuthStep('login');
  }, []);

  const value = useMemo(
    () => ({
      authStep,
      email,
      otp,
      themeMode,
      language,
      cards: mockCards,
      finishSplash,
      submitEmail,
      submitOtp,
      logout,
      setThemeMode,
      setLanguage,
    }),
    [
      authStep,
      email,
      otp,
      themeMode,
      language,
      finishSplash,
      submitEmail,
      submitOtp,
      logout,
    ],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }

  return context;
}
