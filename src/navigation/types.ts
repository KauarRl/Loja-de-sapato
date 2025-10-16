import type { Shoe } from '../types/shoe';

export type RootStackParamList = {
  Home: undefined;
  Details: { shoe: Shoe };
};

// Tipos para as abas (Bottom Tabs)
export type TabParamList = {
  Home: undefined;
  Search: undefined;
  Cart: undefined;
  Favorites: undefined;
  Profile: undefined;
};
