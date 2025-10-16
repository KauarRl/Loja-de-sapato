import React from 'react';
import { Button, Image, SafeAreaView, Text } from 'react-native';
import { XStack, YStack } from 'tamagui';
import { fonts } from '../../hooks/useFonts';
import { useLikes } from './FavoritesContext';

export const FavoritesScreen: React.FC = () => {
  const { state, clearFav } = useLikes();
  const hasItems = state.favorites.length > 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#e6e3e3ff' }}>
      <YStack flex={1} px="$4" py="$4" gap="$4">
        <YStack jc="center" ai="flex-start" mt={40} h="$6">
          <Text style={{ fontFamily: fonts.alfaSlabOne, fontSize: 16 }}>Favoritos</Text>
        </YStack>
        <YStack>
          {!hasItems ? (
            <>
              <YStack h="90%" jc="center" ai="center">
                <Text style={{ fontFamily: fonts.robotoMedium, fontSize: 16 }}>
                  Você nâo possui nenhum item favoritado ainda
                </Text>
              </YStack>
            </>
          ) : (
            <>
              <YStack>
                <Text>tem Item</Text>
                {state.favorites.map((fav) => (
                  <XStack key={fav.id} ai="center" gap="$3">
                    <Image
                      source={fav.image}
                      resizeMode="contain"
                      style={{ width: 80, height: 80 }}
                    />
                    <Text>{fav.name}</Text>
                    <Text>{fav.price}</Text>
                  </XStack>
                ))}
                <Button title="removerItem" onPress={clearFav} />
              </YStack>
            </>
          )}
        </YStack>
      </YStack>
    </SafeAreaView>
  );
};
