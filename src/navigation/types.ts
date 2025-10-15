import type { Shoe } from '../types/shoe';

export type RootStackParamList = {
  Home: undefined;
  Details: { shoe: Shoe };
};

// Tipos para as abas (Bottom Tabs)
export type TabParamList = {
  HomeTab: undefined;
  Search: undefined;
  Cart: undefined;
  Profile: undefined;
};
