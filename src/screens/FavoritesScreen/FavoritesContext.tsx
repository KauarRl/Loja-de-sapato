import React, { createContext, useContext, useReducer } from 'react';
import type { PropsWithChildren } from 'react';
import type { Shoe } from '../../types/shoe';
import { LikeReducer, initialLikeState } from './FavoriteReducer';
import type { LikeState } from './FavoriteReducer';

type LikeContextValue = {
  state: LikeState;
  likeItem: (product: Shoe) => void;
  removeLike: (id: string) => void;
  clearFav: () => void;
};

const LikeContext = createContext<LikeContextValue | undefined>(undefined);

export const LikeProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [state, dispatch] = useReducer(LikeReducer, initialLikeState);

  const likeItem = (product: Shoe) => dispatch({ type: 'SET_LIKE', payload: product });
  const removeLike = (id: string) => dispatch({ type: 'REMOVE_LIKE', payload: { id } });
  const clearFav = () => dispatch({ type: 'CLEAR' });

  return (
    <LikeContext.Provider value={{ state, likeItem, removeLike, clearFav }}>
      {children}
    </LikeContext.Provider>
  );
};

export const useLikes = (): LikeContextValue => {
  const context = useContext(LikeContext);
  if (!context) {
    throw new Error('useLikes precisa ser usado dentro de um LikeProvider');
  }
  return context;
};
