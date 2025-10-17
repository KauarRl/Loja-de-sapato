import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { XStack, YStack } from 'tamagui';
import { ArrowLeftIcon, CartIcon, CreditCardIcon, HeartFilledIcon, HeartIcon, RulerIcon } from '../components/icons';
import { fonts } from '../hooks/useFonts';
import type { RootStackParamList } from '../navigation/types';
import { formatCurrency, parseCurrencyToNumber } from '../utils/currency';
import { useToast } from '../context/ToastContext';
import { useCart } from './CartScreen/CartContext';
import { useLikes } from './FavoritesScreen/FavoritesContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

const SIZES = [37, 38, 39, 40, 41, 42];
const AVAILABLE_SIZES = [38, 39, 40, 41];

export const DetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { shoe } = route.params;
  const [installmentsVisible, setInstallmentsVisible] = useState(false);
  const [sizesVisible, setSizesVisible] = useState(false);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  const { state: cartState, addItem } = useCart();
  const { state: likesState, likeItem, removeLike } = useLikes();
  const { showToast } = useToast();

  const isFavorite = likesState.favorites.some((fav) => fav.id === shoe.id);
  const hasCartItems = cartState.items.length > 0;

  const totalCartValue = cartState.items.reduce(
    (acc, item) => acc + parseCurrencyToNumber(item.price) * item.quantity,
    0,
  );

  const priceValue = parseCurrencyToNumber(shoe.price);

  const installments = Array.from({ length: 12 }, (_, i) => {
    const times = i + 1;
    const value = priceValue / times;
    const hasInterest = times > 6;
    return {
      times,
      value,
      text: `${times}x de ${formatCurrency(value)}${hasInterest ? '' : ' sem juros'}`,
    };
  });

  const handleToggleFavorite = () => {
    if (isFavorite) {
      removeLike(shoe.id);
    } else {
      likeItem(shoe);
    }
  };

  const handleAddToCart = () => {
    addItem(shoe);
    showToast({
      message: `${shoe.name} foi adicionado ao carrinho`,
    });
  };

  if (!shoe) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <YStack flex={1} bg="#e6e3e3ff">
        {/* Header */}
        <XStack jc="flex-start" ai="center" gap={10} px="$4" py="$3" bg="#e6e3e3ff">
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <ArrowLeftIcon size={20} />
          </Pressable>
          <Text style={styles.headerTitle}>Detalhes do Produto</Text>
        </XStack>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Product Image */}
          <YStack bg="white" mx="$4" mt="$3" br={20} style={styles.imageContainer}>
            <Image source={shoe.image} resizeMode="contain" style={styles.productImage} />
          </YStack>

          {/* Product Info Card */}
          <YStack bg="white" mx="$4" mt="$3" br={16} p="$4" style={styles.card}>
            <Text style={styles.productName}>{shoe.name}</Text>
            <Text style={styles.productDescription} numberOfLines={2}>
              {shoe.description}
            </Text>

            {/* Rating */}
            <XStack ai="center" gap="$2" mt="$3">
              <YStack bg="#4CAF5020" px={12} py={6} br={8}>
                <Text style={styles.rating}>⭐ 5.0</Text>
              </YStack>
              <Text style={styles.reviews}>30 avaliações</Text>
            </XStack>

            {/* Price */}
            <Text style={styles.price}>{formatCurrency(shoe.price)}</Text>
          </YStack>

          {/* Size Selector */}
          <YStack bg="white" mx="$4" mt="$3" br={16} p="$4" style={styles.card}>
            <Pressable
              onPress={() => setSizesVisible(!sizesVisible)}
              style={styles.expandableHeader}
            >
              <XStack ai="center" gap="$3" flex={1}>
                <YStack bg="#f5f5f5" w={44} h={44} br={12} jc="center" ai="center">
                  <RulerIcon size={22} />
                </YStack>
                <YStack flex={1}>
                  <Text style={styles.expandableTitle}>
                    {selectedSize ? `Tamanho ${selectedSize}` : 'Selecione o Tamanho'}
                  </Text>
                  <Text style={styles.expandableSubtitle}>
                    {selectedSize ? 'Alterar tamanho' : 'Escolha o tamanho ideal'}
                  </Text>
                </YStack>
              </XStack>
              <Text style={styles.expandIcon}>{sizesVisible ? '▼' : '▶'}</Text>
            </Pressable>

            {sizesVisible && (
              <XStack flexWrap="wrap" gap="$2" mt="$3">
                {SIZES.map((size) => {
                  const isAvailable = AVAILABLE_SIZES.includes(size);
                  const isSelected = selectedSize === size;
                  return (
                    <Pressable
                      key={size}
                      onPress={() => isAvailable && setSelectedSize(size)}
                      disabled={!isAvailable}
                      style={[
                        styles.sizeButton,
                        isSelected && styles.sizeButtonSelected,
                        !isAvailable && styles.sizeButtonDisabled,
                      ]}
                    >
                      <Text
                        style={[
                          styles.sizeButtonText,
                          isSelected && styles.sizeButtonTextSelected,
                          !isAvailable && styles.sizeButtonTextDisabled,
                        ]}
                      >
                        {size}
                      </Text>
                    </Pressable>
                  );
                })}
              </XStack>
            )}
          </YStack>

          {/* Installments */}
          <YStack bg="white" mx="$4" mt="$3" br={16} p="$4" style={styles.card}>
            <Pressable
              onPress={() => setInstallmentsVisible(!installmentsVisible)}
              style={styles.expandableHeader}
            >
              <XStack ai="center" gap="$3" flex={1}>
                <YStack bg="#f5f5f5" w={44} h={44} br={12} jc="center" ai="center">
                  <CreditCardIcon size={22} />
                </YStack>
                <YStack flex={1}>
                  <Text style={styles.expandableTitle}>Parcelamento</Text>
                  <Text style={styles.expandableSubtitle}>Até 12x sem juros</Text>
                </YStack>
              </XStack>
              <Text style={styles.expandIcon}>{installmentsVisible ? '▼' : '▶'}</Text>
            </Pressable>

            {installmentsVisible && (
              <YStack mt="$3" gap="$2">
                {installments.map((inst) => (
                  <Pressable key={inst.times} style={styles.installmentItem}>
                    <Text style={styles.installmentText}>{inst.text}</Text>
                  </Pressable>
                ))}
              </YStack>
            )}
          </YStack>

          {/* Description */}
          <YStack bg="white" mx="$4" mt="$3" mb={140} br={16} p="$4" style={styles.card}>
            <Text style={styles.sectionTitle}>Descrição</Text>
            <Text style={styles.descriptionText}>
              {shoe.description}
              {'\n\n'}
              Este produto oferece máximo conforto e estilo para o seu dia a dia. Desenvolvido
              com tecnologia de ponta e materiais de alta qualidade para garantir durabilidade
              e performance.
            </Text>
          </YStack>
        </ScrollView>

        {/* Fixed Footer */}
        <XStack
          pos="absolute"
          b={0}
          w="100%"
          bg="white"
          px="$4"
          py="$3"
          style={styles.footer}
        >
          <YStack flex={1}>
            <Text style={styles.footerLabel}>
              {hasCartItems ? 'Total do Carrinho' : 'Preço'}
            </Text>
            <Text style={styles.footerPrice}>
              {hasCartItems ? formatCurrency(totalCartValue) : formatCurrency(shoe.price)}
            </Text>
          </YStack>

          <Pressable onPress={handleAddToCart} style={styles.addToCartButton}>
            <CartIcon color="white" size={20} />
            <Text style={styles.addToCartText}>Adicionar</Text>
          </Pressable>

          <Pressable onPress={handleToggleFavorite} style={styles.favoriteButton}>
            {isFavorite ? (
              <HeartFilledIcon size={24} color="#e11919" />
            ) : (
              <HeartIcon size={24} color="#666" />
            )}
          </Pressable>
        </XStack>
      </YStack>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e6e3e3ff',
  },
  backButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  headerTitle: {
    fontFamily: fonts.alfaSlabOne,
    fontSize: 16,
    color: '#000',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  imageContainer: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  productImage: {
    width: '90%',
    height: '90%',
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  productName: {
    fontFamily: fonts.robotoMedium,
    fontSize: 22,
    color: '#333',
  },
  productDescription: {
    fontSize: 14,
    color: '#777',
    marginTop: 8,
    lineHeight: 20,
  },
  rating: {
    fontFamily: fonts.robotoMedium,
    fontSize: 14,
    color: '#4CAF50',
  },
  reviews: {
    fontSize: 13,
    color: '#999',
  },
  price: {
    fontFamily: fonts.alfaSlabOne,
    fontSize: 28,
    color: '#000',
    marginTop: 16,
  },
  expandableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  expandableTitle: {
    fontFamily: fonts.robotoMedium,
    fontSize: 16,
    color: '#333',
  },
  expandableSubtitle: {
    fontSize: 13,
    color: '#999',
    marginTop: 2,
  },
  expandIcon: {
    fontSize: 12,
    color: '#999',
  },
  sizeButton: {
    backgroundColor: '#f5f5f5',
    borderWidth: 2,
    borderColor: '#f5f5f5',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    minWidth: 60,
    alignItems: 'center',
  },
  sizeButtonSelected: {
    backgroundColor: '#000',
    borderColor: '#000',
  },
  sizeButtonDisabled: {
    backgroundColor: '#f9f9f9',
    borderColor: '#e0e0e0',
    opacity: 0.5,
  },
  sizeButtonText: {
    fontFamily: fonts.robotoMedium,
    fontSize: 16,
    color: '#333',
  },
  sizeButtonTextSelected: {
    color: '#fff',
  },
  sizeButtonTextDisabled: {
    color: '#ccc',
  },
  installmentItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  installmentText: {
    fontSize: 14,
    color: '#333',
  },
  sectionTitle: {
    fontFamily: fonts.robotoMedium,
    fontSize: 18,
    color: '#333',
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
  footer: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  footerLabel: {
    fontSize: 12,
    color: '#999',
  },
  footerPrice: {
    fontFamily: fonts.alfaSlabOne,
    fontSize: 20,
    color: '#000',
    marginTop: 2,
  },
  addToCartButton: {
    backgroundColor: '#424242ff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 8,
  },
  addToCartText: {
    fontFamily: fonts.robotoMedium,
    fontSize: 15,
    color: '#fff',
  },
  favoriteButton: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    width: 52,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
