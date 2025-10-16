import type { Shoe } from '../../types/shoe';

export type LikeState = {
  favorites: Shoe[];
};

export type LikeAction =
  | { type: 'SET_LIKE'; payload: Shoe }
  | { type: 'REMOVE_LIKE'; payload: { id: string } }
  | { type: 'CLEAR' };

export const initialLikeState: LikeState = { favorites: [] };

export const LikeReducer = (state: LikeState, action: LikeAction): LikeState => {
  switch (action.type) {
    case 'SET_LIKE': {
      const exists = state.favorites.some((item) => item.id === action.payload.id);
      if (exists) {
        return state;
      }

      return {
        ...state,
        favorites: [...state.favorites, action.payload],
      };
    }
    case 'REMOVE_LIKE':
      return {
        ...state,
        favorites: state.favorites.filter((item) => item.id !== action.payload.id),
      };
    case 'CLEAR':
      return initialLikeState;
    default:
      return state;
  }
};
