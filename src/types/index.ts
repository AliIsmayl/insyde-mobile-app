export type AuthStep = 'splash' | 'login' | 'otp' | 'home';
export type AppThemeMode = 'light' | 'dark';
export type AppLanguage = 'az' | 'en';

export type CardItem = {
  id: string;
  title: string;
  holder: string;
  last4: string;
  limit: string;
  spent: string;
  usagePercent: number;
  status: 'Active' | 'Watch' | 'Review';
  summary: string;
};
