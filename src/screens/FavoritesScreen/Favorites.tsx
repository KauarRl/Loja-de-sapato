import React from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { XStack, YStack } from 'tamagui';
import { HeartFilledIcon } from '../../components/icons/HeartFilledIcon';
import { fonts } from '../../hooks/useFonts';
import { formatCurrency } from '../../utils/currency';
import { useLikes } from './FavoritesContext';

export const FavoritesScreen: React.FC = () => {
  const { state, removeLike, clearFav } = useLikes();
  const hasItems = state.favorites.length > 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <YStack flex={1} px="$4" gap="$4">
        {/* Header */}
        <XStack jc="space-between" ai="center" mt="$3" mb="$2">
          <Text style={styles.title}>Favoritos</Text>
          {hasItems && (
            <Text style={styles.count}>
              {state.favorites.length} {state.favorites.length === 1 ? 'item' : 'itens'}
            </Text>
          )}
        </XStack>

        {/* Empty State */}
        {!hasItems ? (
          <YStack flex={1} jc="center" ai="center" gap="$4">
            <HeartFilledIcon size={64} color="#ccc" />
            <Text style={styles.emptyText}>Nenhum item favoritado ainda</Text>
            <Text style={styles.emptySubtext}>
              Adicione produtos aos seus favoritos para vê-los aqui
            </Text>
          </YStack>
        ) : (
          <>
            {/* Favorites List */}
            <FlatList
              data={state.favorites}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContent}
              renderItem={({ item }) => (
                <YStack bg="white" br={12} p="$3" mb="$3" style={styles.card}>
                  <XStack gap="$3" ai="center">
                    <YStack bg="#f5f5f5" br={8} w={100} h={100} jc="center" ai="center">
                      <Image source={item.image} resizeMode="contain" style={styles.image} />
                    </YStack>

                    <YStack flex={1} gap="$2">
                      <Text style={styles.itemName} numberOfLines={2}>
                        {item.name}
                      </Text>
                      <Text style={styles.itemPrice}>{formatCurrency(item.price)}</Text>
                    </YStack>

                    <Pressable onPress={() => removeLike(item.id)} style={styles.removeButton}>
                      <HeartFilledIcon size={24} color="#e11919" />
                    </Pressable>
                  </XStack>
                </YStack>
              )}
            />

            {/* Clear All Button */}
            <Pressable onPress={clearFav} style={styles.clearButton}>
              <Text style={styles.clearButtonText}>Limpar Favoritos</Text>
            </Pressable>
          </>
        )}
      </YStack>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e6e3e3ff',
  },
  title: {
    fontFamily: fonts.alfaSlabOne,
    fontSize: 24,
    color: '#000',
  },
  count: {
    fontFamily: fonts.robotoMedium,
    fontSize: 14,
    color: '#666',
  },
  emptyText: {
    fontFamily: fonts.robotoMedium,
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    maxWidth: 280,
  },
  listContent: {
    paddingBottom: 16,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: 90,
    height: 90,
  },
  itemName: {
    fontFamily: fonts.robotoMedium,
    fontSize: 16,
    color: '#333',
  },
  itemPrice: {
    fontFamily: fonts.alfaSlabOne,
    fontSize: 18,
    color: '#000',
  },
  removeButton: {
    padding: 8,
  },
  clearButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  clearButtonText: {
    fontFamily: fonts.robotoMedium,
    fontSize: 16,
    color: '#e11919',
  },
});
