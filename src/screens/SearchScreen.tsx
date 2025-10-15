import React from 'react';
import { SafeAreaView, Text } from 'react-native';
import { YStack } from 'tamagui';

export const SearchScreen: React.FC = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <YStack flex={1} ai="center" jc="center" bg="#f5f5f5">
        <Text style={{ fontSize: 24 }}>Tela de Busca</Text>
      </YStack>
    </SafeAreaView>
  );
};
