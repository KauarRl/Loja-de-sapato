/* eslint-disable react-native/no-inline-styles */
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Image, Text, TextInput } from 'react-native';
import { XStack, YStack } from 'tamagui';
import { BellIcon, MenuIcon, SearchIcon } from '../components/icons';
import { ShoeCard } from '../components/ShoeCard';
import { fonts } from '../hooks/useFonts';
import type { RootStackParamList } from '../navigation/types';
import type { Shoe } from '../types/shoe';
import { useLikes } from './FavoritesScreen/FavoritesContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { likeItem, removeLike } = useLikes();

  const [selectedBrand, setSelectedBrand] = useState<
    'nike' | 'adidas' | 'mizuno' | 'new-balance' | null
  >(null);

  const toggleBrand = (brand: 'nike' | 'adidas' | 'mizuno' | 'new-balance') => {
    setSelectedBrand((current) => (current === brand ? null : brand));
  };

  const handleOpenDetails = (shoe: Shoe) => {
    navigation.navigate('Details', { shoe });
  };

  const shoesNikes: Shoe[] = [
    {
      id: 'air-jordan-4',
      name: 'Air Jordan 4',
      price: 'R$ 1200,00',
      description: 'Air Jodan 4, modelo esclusivo ... ',
      image: require('../assets/imgs/sapatosSemFund/1.png'),
    },
    {
      id: 'air-jordan-1',
      name: 'Air Jordan 1',
      price: 'R$ 1500,00',
      description: 'Air Jodan 1, modelo esclusivo ultilizado pelo jogador de basquete Jodan ',
      image: require('../assets/imgs/sapatosSemFund/3.png'),
    },
  ];

  const shoesAdidas: Shoe[] = [
    {
      id: 'air-jordan-1-white',
      name: 'Air Jordan 1 white',
      price: 'R$ 1200,00',
      description: 'Air Jodan 1, modelo esclusivo.. ',
      image: require('../assets/imgs/sapatosSemFund/2.png'),
    },
    {
      id: 'air-max-1',
      name: 'Air Max 1',
      price: 'R$ 1500,00',
      description: 'Air Max 1, modelo esclusivo ultilizado pelo jogador de basquete Jodan ',
      image: require('../assets/imgs/sapatosSemFund/4.png'),
    },
  ];

  return (
    <YStack flex={1} backgroundColor="#e6e3e3ff">
      {/* ---- Header ---- */}
      <XStack jc="space-between" ai="center" pt="$11" pl={14} pr={14} w="100%" h="$11">
        <YStack jc="center" ai="center" bg="#fff" br={10} w={40} h={40}>
          <MenuIcon />
        </YStack>
        <Text style={{ fontFamily: fonts.alfaSlabOne, fontSize: 20 }}>Shoes Store</Text>
        <YStack jc="center" ai="center" bg="#fff" br={10} w={40} h={40}>
          <BellIcon />
        </YStack>
      </XStack>
      {/* ---------------- */}

      {/* ---- Search Input ---- */}
      <XStack jc="center" ai="center" mt={20}>
        <XStack w="88%" br={20} bg="#fff" ai="center" pl={10} gap={10}>
          <SearchIcon color="#858585ff" />
          <TextInput placeholder="Procure por modelos"></TextInput>
        </XStack>
      </XStack>
      {/* ---------------- */}
      {/* ---- Images highlights ---- */}
      <YStack jc="center" ai="center" mt={40} w="100%" h="24%">
        <YStack jc="center" ai="center" w="100%" h="100%" bg="#fff">
          <Text>Destaques aqui</Text>
        </YStack>
      </YStack>
      {/* ---------------- */}

      {/* ---- Marcas | Brands ---- */}
      <XStack jc="center" ai="center" gap={36} w="100%" h="$7" mt={30}>
        <YStack
          animation="quick"
          scale={selectedBrand === 'nike' ? 1.15 : 1}
          bw={selectedBrand === 'nike' ? 2 : 0}
          jc="center"
          ai="center"
          bg="white"
          br={10}
          w={60}
          h={60}
          onPress={() => toggleBrand('nike')}
        >
          <Image
            source={require('../assets/imgs/logos/nike.png')}
            resizeMode="contain"
            style={{ width: 26, height: 26 }}
          />
        </YStack>
        <YStack
          animation="quick"
          scale={selectedBrand === 'adidas' ? 1.15 : 1}
          bw={selectedBrand === 'adidas' ? 2 : 0}
          jc="center"
          ai="center"
          bg="white"
          br={10}
          w={60}
          h={60}
          onPress={() => toggleBrand('adidas')}
        >
          <Image
            source={require('../assets/imgs/logos/adidas.png')}
            resizeMode="contain"
            style={{ width: 26, height: 26 }}
          />
        </YStack>
        <YStack
          animation="quick"
          scale={selectedBrand === 'mizuno' ? 1.15 : 1}
          bw={selectedBrand === 'mizuno' ? 2 : 0}
          jc="center"
          ai="center"
          bg="white"
          br={10}
          w={60}
          h={60}
          onPress={() => toggleBrand('mizuno')}
        >
          <Image
            source={require('../assets/imgs/logos/mizuno.png')}
            resizeMode="contain"
            style={{ width: 36, height: 36 }}
          />
        </YStack>
        <YStack
          animation="quick"
          scale={selectedBrand === 'new-balance' ? 1.15 : 1}
          bw={selectedBrand === 'new-balance' ? 2 : 0}
          jc="center"
          ai="center"
          bg="white"
          br={10}
          w={60}
          h={60}
          onPress={() => toggleBrand('new-balance')}
        >
          <Image
            source={require('../assets/imgs/logos/newBalance.png')}
            resizeMode="contain"
            style={{ width: 26, height: 26 }}
          />
        </YStack>
      </XStack>
      {/* ---------------- */}
      {/* --- Conteudo / Sapatos --- */}
      <XStack jc="space-between" ai="center" pr={10} pl={10} mt={30} w="100%">
        <Text style={{ fontFamily: fonts.alfaSlabOne }}>Mais Populares</Text>
        <Text style={{ fontFamily: 'Arial' }}>Veja todos</Text>
      </XStack>
      {selectedBrand === 'nike' ? (
        <>
          <XStack jc="center" ai="center" mt={14} gap={30} w="100%">
            {shoesNikes.map((shoe) => (
              <ShoeCard key={shoe.id} shoe={shoe} onPress={handleOpenDetails} />
            ))}
          </XStack>
        </>
      ) : (
        <>
          <XStack jc="center" ai="center" mt={14} gap={30} w="100%">
            {shoesAdidas.map((shoe) => (
              <ShoeCard key={shoe.id} shoe={shoe} onPress={handleOpenDetails} />
            ))}
          </XStack>
        </>
      )}
    </YStack>
  );
};
