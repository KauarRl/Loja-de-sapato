/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Image, Pressable, Text } from 'react-native';
import { YStack } from 'tamagui';
import { fonts } from '../hooks/useFonts';
import { useLikes } from '../screens/FavoritesScreen/FavoritesContext';
import type { Shoe } from '../types/shoe';
import { HeartFilledIcon } from './icons/HeartFilledIcon';
import { HeartIcon } from './icons/HeartIcon';

type Props = {
  shoe: Shoe;
  onPress?: (shoe: Shoe) => void;
};

export const ShoeCard: React.FC<Props> = ({ shoe, onPress }) => {
  const { state, likeItem, removeLike } = useLikes();
  const isFavorite = state.favorites.some((fav) => fav.id === shoe.id);

  const handleToggleFavorite = () => {
    if (isFavorite) {
      removeLike(shoe.id);
    } else {
      likeItem(shoe);
    }
  };

  return (
    <YStack
      animation="quick"
      br={16}
      w={160}
      bg="white"
      ai="center"
      jc="center"
      gap="$2"
      px="$4"
      py="$5"
      pressStyle={{ scale: 0.97 }}
      onPress={() => onPress?.(shoe)}
    >
      <Pressable
        onPress={handleToggleFavorite}
        style={{
          position: 'absolute',
          top: 8,
          right: 8,
          backgroundColor: 'white',
          borderRadius: 20,
          padding: 8,
          zIndex: 10,
        }}
        hitSlop={10}
      >
        {isFavorite ? <HeartFilledIcon size={26} color="#e11919" /> : <HeartIcon color="#9a9a9a" />}
      </Pressable>

      <Image resizeMode="contain" source={shoe.image} style={{ width: 140, height: 120 }} />

      <YStack w="100%" gap={6}>
        <Text numberOfLines={1} ellipsizeMode="tail" style={{ fontFamily: fonts.robotoMedium }}>
          {shoe.name}
        </Text>
        <Text style={{ fontFamily: fonts.alfaSlabOne }}>{shoe.price}</Text>
      </YStack>
    </YStack>
  );
};
