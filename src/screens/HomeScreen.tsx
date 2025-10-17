import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { XStack, YStack } from 'tamagui';
import { BannerCarousel } from '../components/BannerCarousel';
import { BellIcon, MenuIcon, SearchIcon } from '../components/icons';
import { MenuModal } from '../components/MenuModal';
import { ShoeCard } from '../components/ShoeCard';
import { fonts } from '../hooks/useFonts';
import type { RootStackParamList } from '../navigation/types';
import type { Shoe } from '../types/shoe';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const BRANDS = [
  { id: 'nike', name: 'Nike', logo: require('../assets/imgs/logos/nike.png'), size: 26 },
  { id: 'adidas', name: 'Adidas', logo: require('../assets/imgs/logos/adidas.png'), size: 26 },
  { id: 'mizuno', name: 'Mizuno', logo: require('../assets/imgs/logos/mizuno.png'), size: 36 },
  {
    id: 'new-balance',
    name: 'New Balance',
    logo: require('../assets/imgs/logos/newBalance.png'),
    size: 26,
  },
] as const;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);

  const toggleBrand = (brand: string) => {
    setSelectedBrand((current) => (current === brand ? null : brand));
  };

  const handleOpenDetails = (shoe: Shoe) => {
    navigation.navigate('Details', { shoe });
  };

  const shoesNikes: Shoe[] = [
    {
      id: 'air-jordan-4',
      name: 'Air Jordan 4',
      price: '1200',
      description: 'Air Jordan 4, modelo exclusivo...',
      image: require('../assets/imgs/sapatosSemFund/1.png'),
    },
    {
      id: 'air-jordan-1',
      name: 'Air Jordan 1',
      price: '1500',
      description: 'Air Jordan 1, modelo exclusivo utilizado pelo jogador de basquete Jordan',
      image: require('../assets/imgs/sapatosSemFund/3.png'),
    },
  ];

  const shoesAdidas: Shoe[] = [
    {
      id: 'air-jordan-1-white',
      name: 'Air Jordan 1 White',
      price: '1200',
      description: 'Air Jordan 1, modelo exclusivo...',
      image: require('../assets/imgs/sapatosSemFund/2.png'),
    },
    {
      id: 'air-max-1',
      name: 'Air Max 1',
      price: '1500',
      description: 'Air Max 1, modelo exclusivo utilizado pelo jogador de basquete Jordan',
      image: require('../assets/imgs/sapatosSemFund/4.png'),
    },
  ];

  const displayedShoes = selectedBrand === 'nike' ? shoesNikes : shoesAdidas;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <YStack flex={1} bg="#e6e3e3ff">
        {/* Header */}
        <XStack jc="space-between" ai="center" px="$4" py="$3">
          <Pressable
            onPress={() => setMenuVisible(true)}
            style={({ pressed }) => [styles.headerButton, pressed && styles.headerButtonPressed]}
          >
            <MenuIcon size={20} />
          </Pressable>

          <Text style={styles.title}>Shoes Store</Text>

          <Pressable
            style={({ pressed }) => [styles.headerButton, pressed && styles.headerButtonPressed]}
          >
            <BellIcon size={20} />
          </Pressable>
        </XStack>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Search Bar */}
          <YStack px="$4" mt="$2">
            <XStack bg="white" br={16} ai="center" px="$3" py="$2" style={styles.searchBar}>
              <SearchIcon color="#858585ff" size={20} />
              <TextInput
                placeholder="Procure por modelos"
                placeholderTextColor="#999"
                style={styles.searchInput}
              />
            </XStack>
          </YStack>

          {/* Featured Banner */}
          <YStack mt="$5">
            <BannerCarousel />
          </YStack>

          {/* Brands Section */}
          <YStack px="$4" mt="$6">
            <Text style={styles.sectionTitle}>Marcas</Text>
            <XStack jc="space-around" ai="center" mt="$3">
              {BRANDS.map((brand) => (
                <Pressable key={brand.id} onPress={() => toggleBrand(brand.id)}>
                  <YStack
                    animation="quick"
                    scale={selectedBrand === brand.id ? 1.1 : 1}
                    bg="white"
                    br={12}
                    w={70}
                    h={70}
                    jc="center"
                    ai="center"
                    style={[
                      styles.brandButton,
                      selectedBrand === brand.id && styles.brandButtonActive,
                    ]}
                  >
                    <Image
                      source={brand.logo}
                      resizeMode="contain"
                      style={{ width: brand.size, height: brand.size }}
                    />
                  </YStack>
                </Pressable>
              ))}
            </XStack>
          </YStack>

          {/* Products Section */}
          <YStack px="$4" mt="$6" mb="$6">
            <XStack jc="space-between" ai="center" mb="$3">
              <Text style={styles.sectionTitle}>Mais Populares</Text>
              <Pressable>
                <Text style={styles.seeAll}>Ver todos</Text>
              </Pressable>
            </XStack>

            {!selectedBrand ? (
              <YStack ai="center" jc="center" py="$8">
                <Text style={styles.emptyText}>Selecione uma marca para ver os produtos</Text>
              </YStack>
            ) : (
              <XStack jc="space-around" ai="center" flexWrap="wrap" gap="$3">
                {displayedShoes.map((shoe) => (
                  <ShoeCard key={shoe.id} shoe={shoe} onPress={handleOpenDetails} />
                ))}
              </XStack>
            )}
          </YStack>
        </ScrollView>
      </YStack>

      {/* Menu Modal */}
      <MenuModal
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        navigation={navigation}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e6e3e3ff',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  headerButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  headerButtonPressed: {
    opacity: 0.7,
  },
  title: {
    fontFamily: fonts.alfaSlabOne,
    fontSize: 20,
    color: '#000',
  },
  searchBar: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    fontFamily: fonts.roboto,
    color: '#333',
  },
  banner: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  bannerTitle: {
    fontFamily: fonts.alfaSlabOne,
    fontSize: 24,
    color: '#333',
  },
  bannerSubtitle: {
    fontFamily: fonts.robotoMedium,
    fontSize: 14,
    color: '#777',
    marginTop: 8,
  },
  sectionTitle: {
    fontFamily: fonts.alfaSlabOne,
    fontSize: 18,
    color: '#000',
  },
  brandButton: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  brandButtonActive: {
    borderColor: '#000',
    shadowOpacity: 0.15,
  },
  seeAll: {
    fontFamily: fonts.robotoMedium,
    fontSize: 14,
    color: '#666',
  },
  emptyText: {
    fontFamily: fonts.robotoMedium,
    fontSize: 15,
    color: '#999',
    textAlign: 'center',
  },
});
