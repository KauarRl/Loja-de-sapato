import React from 'react';
import { Image, SafeAreaView, SectionList, StyleSheet, Text, View } from 'react-native';
import { Button, Separator, XStack, YStack } from 'tamagui';
import { useCart } from './CartContext';

export const CartScreen: React.FC = () => {
  const { state, removeItem, clearCart } = useCart();

  const hasItems = state.items.length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <YStack mt={20} flex={1} bg="#f5f5f5" px="$4" py="$4" gap="$4">
        <Text style={styles.title}>Carrinho</Text>

        {!hasItems ? (
          <YStack flex={1} ai="center" jc="center">
            <Text style={styles.emptyText}>Seu carrinho está vazio</Text>
          </YStack>
        ) : (
          <>
            <SectionList
              sections={[{ title: 'Itens', data: state.items }]}
              keyExtractor={(item) => item.id}
              ItemSeparatorComponent={Separator}
              renderItem={({ item }) => (
                <XStack ai="center" jc="space-between" py="$3" gap="$3">
                  <Image source={item.image} style={styles.thumbnail} resizeMode="contain" />
                  <YStack flex={1} gap="$1">
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemDetails}>
                      {item.quantity}x • {item.price}
                    </Text>
                  </YStack>
                  <Button size="$3" variant="outlined" onPress={() => removeItem(item.id)}>
                    Remover
                  </Button>
                </XStack>
              )}
            />

            <View style={styles.footer}>
              <Button flex={1} size="$4" variant="outlined" onPress={clearCart}>
                Limpar carrinho
              </Button>
            </View>
          </>
        )}
      </YStack>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold' },
  emptyText: { fontSize: 16, color: '#777' },
  thumbnail: { width: 64, height: 64 },
  itemName: { fontSize: 16, fontWeight: '600' },
  itemDetails: { fontSize: 14, color: '#777' },
  footer: { flexDirection: 'row', gap: 12, paddingTop: 12 },
});
