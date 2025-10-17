import type { ImageSourcePropType } from 'react-native';

export type Shoe = {
  id: string;
  name: string;
  brand?: string;
  price: string | number;
  description: string;
  image: ImageSourcePropType;
};
