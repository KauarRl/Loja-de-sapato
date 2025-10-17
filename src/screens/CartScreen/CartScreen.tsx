import React from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { XStack, YStack } from 'tamagui';
import { CartIcon } from '../../components/icons/CartIcon';
import { fonts } from '../../hooks/useFonts';
import { formatCurrency, parseCurrencyToNumber } from '../../utils/currency';
import { useCart } from './CartContext';

export const CartScreen: React.FC = () => {
  const { state, removeItem, clearCart } = useCart();

  const hasItems = state.items.length > 0;
  const totalItems = state.items.reduce((acc, item) => acc + item.quantity, 0);
  const totalAmount = state.items.reduce(
    (acc, item) => acc + parseCurrencyToNumber(item.price) * item.quantity,
    0,
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <YStack flex={1} bg="#e6e3e3ff">
        {/* Header */}
        <XStack jc="space-between" ai="center" px="$4" mt="$3" mb="$3">
          <Text style={styles.title}>Carrinho</Text>
          {hasItems && (
            <Text style={styles.itemCount}>
              {totalItems} {totalItems === 1 ? 'item' : 'itens'}
            </Text>
          )}
        </XStack>

        {/* Empty State */}
        {!hasItems ? (
          <YStack flex={1} ai="center" jc="center" px="$4">
            <CartIcon size={80} color="#ccc" />
            <Text style={styles.emptyTitle}>Seu carrinho está vazio</Text>
            <Text style={styles.emptySubtitle}>
              Adicione produtos para começar suas compras
            </Text>
          </YStack>
        ) : (
          <>
            {/* Cart Items */}
            <FlatList
              data={state.items}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => {
                const unitPrice = parseCurrencyToNumber(item.price);
                const subtotal = unitPrice * item.quantity;

                return (
                  <YStack bg="white" br={12} p="$3" mb="$3" mx="$4" style={styles.card}>
                    <XStack gap="$3" ai="center">
                      <YStack bg="#f5f5f5" br={8} w={90} h={90} jc="center" ai="center">
                        <Image source={item.image} style={styles.image} resizeMode="contain" />
                      </YStack>

                      <YStack flex={1} gap="$2">
                        <Text style={styles.itemName} numberOfLines={2}>
                          {item.name}
                        </Text>
                        <Text style={styles.itemPrice}>{formatCurrency(item.price)}</Text>

                        <XStack ai="center" gap="$2">
                          <YStack bg="#f5f5f5" br={6} px={10} py={4}>
                            <Text style={styles.quantity}>Qtd: {item.quantity}</Text>
                          </YStack>
                          <Text style={styles.subtotal}>
                            Subtotal: {formatCurrency(subtotal)}
                          </Text>
                        </XStack>
                      </YStack>
                    </XStack>

                    <Pressable onPress={() => removeItem(item.id)} style={styles.removeButton}>
                      <Text style={styles.removeButtonText}>Remover</Text>
                    </Pressable>
                  </YStack>
                );
              }}
            />

            {/* Footer with Total and Actions */}
            <YStack bg="white" pt="$4" px="$4" pb="$4" style={styles.footer}>
              <YStack gap="$3">
                {/* Summary */}
                <YStack bg="#f5f5f5" br={12} p="$4" gap="$2">
                  <XStack jc="space-between">
                    <Text style={styles.summaryLabel}>Subtotal</Text>
                    <Text style={styles.summaryValue}>{formatCurrency(totalAmount)}</Text>
                  </XStack>
                  <XStack jc="space-between">
                    <Text style={styles.summaryLabel}>Entrega</Text>
                    <Text style={styles.summaryValue}>Grátis</Text>
                  </XStack>
                  <YStack h={1} bg="#ddd" my="$2" />
                  <XStack jc="space-between">
                    <Text style={styles.totalLabel}>Total</Text>
                    <Text style={styles.totalValue}>{formatCurrency(totalAmount)}</Text>
                  </XStack>
                </YStack>

                {/* Buttons */}
                <Pressable style={styles.checkoutButton}>
                  <Text style={styles.checkoutButtonText}>Finalizar Compra</Text>
                </Pressable>

                <Pressable onPress={clearCart} style={styles.clearButton}>
                  <Text style={styles.clearButtonText}>Limpar Carrinho</Text>
                </Pressable>
              </YStack>
            </YStack>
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
  itemCount: {
    fontFamily: fonts.robotoMedium,
    fontSize: 14,
    color: '#666',
  },
  emptyTitle: {
    fontFamily: fonts.robotoMedium,
    fontSize: 20,
    color: '#333',
    marginTop: 20,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 8,
    textAlign: 'center',
    maxWidth: 280,
  },
  listContent: {
    paddingTop: 8,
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
    width: 80,
    height: 80,
  },
  itemName: {
    fontFamily: fonts.robotoMedium,
    fontSize: 16,
    color: '#333',
  },
  itemPrice: {
    fontFamily: fonts.alfaSlabOne,
    fontSize: 16,
    color: '#000',
  },
  quantity: {
    fontFamily: fonts.robotoMedium,
    fontSize: 12,
    color: '#666',
  },
  subtotal: {
    fontSize: 12,
    color: '#777',
  },
  removeButton: {
    marginTop: 12,
    paddingVertical: 8,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  removeButtonText: {
    fontFamily: fonts.robotoMedium,
    fontSize: 14,
    color: '#e11919',
  },
  footer: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontFamily: fonts.robotoMedium,
    fontSize: 14,
    color: '#333',
  },
  totalLabel: {
    fontFamily: fonts.robotoMedium,
    fontSize: 16,
    color: '#333',
  },
  totalValue: {
    fontFamily: fonts.alfaSlabOne,
    fontSize: 20,
    color: '#000',
  },
  checkoutButton: {
    backgroundColor: '#424242ff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  checkoutButtonText: {
    fontFamily: fonts.robotoMedium,
    fontSize: 16,
    color: '#fff',
  },
  clearButton: {
    backgroundColor: 'transparent',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  clearButtonText: {
    fontFamily: fonts.robotoMedium,
    fontSize: 14,
    color: '#e11919',
  },
});
