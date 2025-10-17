import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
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

type BrandKey = (typeof BRANDS)[number]['id'];

const SHOES_BY_BRAND: Record<BrandKey, Shoe[]> = {
  nike: [
    {
      id: 'nike-jordan-4',
      name: 'Nike Air Jordan 4',
      price: 1199.9,
      description: 'Edição icônica do Air Max 90 com amortecimento Air visível.',
      image: require('../assets/imgs/sapatosSemFund/1.png'),
    },
    {
      id: 'nike-jordan-1',
      name: 'Nike Air Jordan 1',
      price: 1099.9,
      description: 'Colorway OG com sola em Air visível em toda a extensão.',
      image: require('../assets/imgs/sapatosSemFund/2.png'),
    },
    {
      id: 'nike-jordan-1- white',
      name: 'Air Jordan 1 white',
      price: 1499.9,
      description: 'A lenda das quadras em couro premium e cores clássicas.',
      image: require('../assets/imgs/sapatosSemFund/3.png'),
    },
    {
      id: 'nike-air-force-one',
      name: 'Nike Air Force One',
      price: 1299.9,
      description: 'Design TN com estabilidade Tuned Air e linhas orgânicas.',
      image: require('../assets/imgs/sapatosSemFund/4.png'),
    },
    {
      id: 'nike-vapormax',
      name: 'Nike Air VaporMax',
      price: 1599.9,
      description: 'Amortecimento em cápsulas independentes para máxima resposta.',
      image: require('../assets/imgs/sapatosSemFund/5.png'),
    },
  ],
  adidas: [
    {
      id: 'adidas-ultraboost',
      name: 'Adidas Ultraboost 22',
      price: 999.9,
      description: 'Conforto Boost e cabedal Primeknit para treinos e lifestyle.',
      image: require('../assets/imgs/sapatosSemFund/adidas1-removebg-preview.png'),
    },
    {
      id: 'adidas-forum-low',
      name: 'Adidas Forum Low',
      price: 799.9,
      description: 'Retro dos anos 80 com tira de velcro e estilo urbano.',
      image: require('../assets/imgs/sapatosSemFund/adidas2-removebg-preview.png'),
    },
    {
      id: 'adidas-superstar',
      name: 'Adidas Superstar Bold',
      price: 699.9,
      description: 'Toe cap em borracha e plataforma discreta para o dia a dia.',
      image: require('../assets/imgs/sapatosSemFund/adidas3-removebg-preview.png'),
    },
    {
      id: 'adidas-samba',
      name: 'Adidas Samba OG',
      price: 649.9,
      description: 'Clássico do streetwear com couro premium e sola em borracha.',
      image: require('../assets/imgs/sapatosSemFund/adidas4-removebg-preview.png'),
    },
  ],
  mizuno: [
    {
      id: 'mizuno-wave-rider',
      name: 'Mizuno Wave Rider 27',
      price: 899.9,
      description: 'Tecnologia Wave para amortecimento responsivo em cada passada.',
      image: require('../assets/imgs/sapatosSemFund/mizuno1-removebg-preview.png'),
    },
    {
      id: 'mizuno-wave-sky',
      name: 'Mizuno Wave Sky Neo',
      price: 1099.9,
      description: 'Cabedal knit e espuma Enerzy para corridas longas.',
      image: require('../assets/imgs/sapatosSemFund/mizuno2-removebg-preview.png'),
    },
    {
      id: 'mizuno-wave-mujin',
      name: 'Mizuno Wave Mujin 8',
      price: 999.9,
      description: 'Trail robusto com sola Michelin e máxima tração.',
      image: require('../assets/imgs/sapatosSemFund/mizuno3-removebg-preview.png'),
    },
    {
      id: 'mizuno-wave-prophecy',
      name: 'Mizuno Wave Prophecy X',
      price: 1399.9,
      description: 'Estrutura Infinity Wave contínua para amortecimento extremo.',
      image: require('../assets/imgs/sapatosSemFund/mizuno5-removebg-preview.png'),
    },
  ],
  'new-balance': [
    {
      id: 'nb-550',
      name: 'New Balance 550',
      price: 899.9,
      description: 'Silhueta retrô de basquete com materiais premium.',
      image: require('../assets/imgs/sapatosSemFund/NB1-removebg-preview.png'),
    },
    {
      id: 'nb-574',
      name: 'New Balance 574 Core',
      price: 749.9,
      description: 'Equilíbrio entre amortecimento ENCAP e estilo clássico.',
      image: require('../assets/imgs/sapatosSemFund/NB2-removebg-preview.png'),
    },
    {
      id: 'nb-327',
      name: 'New Balance 327',
      price: 799.9,
      description: 'Design inspirado nos anos 70 com sola denteada.',
      image: require('../assets/imgs/sapatosSemFund/NB3-removebg-preview.png'),
    },
    {
      id: 'nb-9060',
      name: 'New Balance 9060',
      price: 1099.9,
      description: 'Visual futurista com entressola exagerada e conforto Abzorb.',
      image: require('../assets/imgs/sapatosSemFund/NB4-removebg-preview.png'),
    },
    {
      id: 'nb-1080',
      name: 'New Balance Fresh Foam 1080v12',
      price: 1199.9,
      description: 'Running premium com entressola Fresh Foam macia e responsiva.',
      image: require('../assets/imgs/sapatosSemFund/NB5-removebg-preview.png'),
    },
  ],
};

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedBrand, setSelectedBrand] = useState<BrandKey | null>('nike');
  const [menuVisible, setMenuVisible] = useState(false);

  const toggleBrand = (brand: BrandKey) => {
    setSelectedBrand((current) => (current === brand ? null : brand));
  };

  const handleOpenDetails = (shoe: Shoe) => {
    navigation.navigate('Details', { shoe });
  };

  const allShoes = useMemo(() => BRANDS.flatMap((brand) => SHOES_BY_BRAND[brand.id]), []);
  const displayedShoes = selectedBrand ? SHOES_BY_BRAND[selectedBrand] : allShoes;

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

            <XStack jc="space-around" ai="center" flexWrap="wrap" gap="$3">
              {displayedShoes.map((shoe) => (
                <ShoeCard key={shoe.id} shoe={shoe} onPress={handleOpenDetails} />
              ))}
            </XStack>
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
