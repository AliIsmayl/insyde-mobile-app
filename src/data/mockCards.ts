import { CardItem } from '../types';

export const mockCards: CardItem[] = [
  {
    id: '1',
    title: 'Korporativ',
    holder: 'Aylin Mammadova',
    last4: '4821',
    limit: '2,194',
    spent: '847',
    usagePercent: 39,
    status: 'Active',
    summary: 'Bu kart aktivdir. Son emeliyyatlar normal davranis gosterir.',
  },
  {
    id: '2',
    title: 'Marketinq',
    holder: 'Murad Aliyev',
    last4: '1187',
    limit: '1,420',
    spent: '372',
    usagePercent: 57,
    status: 'Watch',
    summary: 'Marketinq xercleri artib. Manual baxis faydali ola biler.',
  },
  {
    id: '3',
    title: 'Tedaruk',
    holder: 'Nigar Hesenli',
    last4: '9032',
    limit: '980',
    spent: '352',
    usagePercent: 36,
    status: 'Active',
    summary: 'Tedaruk karti normal istifade olunur.',
  },
];
