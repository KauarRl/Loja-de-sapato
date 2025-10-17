import React from 'react';
import { Image, Pressable, StyleSheet, Text } from 'react-native';
import { YStack } from 'tamagui';
import { fonts } from '../hooks/useFonts';
import { useLikes } from '../screens/FavoritesScreen/FavoritesContext';
import type { Shoe } from '../types/shoe';
import { formatCurrency } from '../utils/currency';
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
      w={180}
      bg="white"
      ai="center"
      jc="center"
      gap="$2"
      px="$4"
      py="$5"
      pressStyle={{ scale: 0.97 }}
      onPress={() => onPress?.(shoe)}
      style={styles.card}
    >
      <Pressable onPress={handleToggleFavorite} style={styles.heartButton} hitSlop={10}>
        {isFavorite ? (
          <HeartFilledIcon size={24} color="#e11919" />
        ) : (
          <HeartIcon size={24} color="#9a9a9a" />
        )}
      </Pressable>

      <Image resizeMode="contain" source={shoe.image} style={styles.image} />

      <YStack w="100%" gap={6} mt="$2">
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.title}>
          {shoe.name}
        </Text>
        <Text style={styles.price}>{formatCurrency(shoe.price)}</Text>
      </YStack>
    </YStack>
  );
};

const styles = StyleSheet.create({
  card: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  heartButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    padding: 8,
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  image: {
    width: 220,
    height: 140,
  },
  title: {
    fontFamily: fonts.robotoMedium,
    fontSize: 14,
    color: '#333',
  },
  price: {
    fontFamily: fonts.alfaSlabOne,
    fontSize: 16,
    color: '#000',
  },
});
