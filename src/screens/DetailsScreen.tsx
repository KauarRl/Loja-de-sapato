/* eslint-disable react-native/no-inline-styles */
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { XStack, YStack } from 'tamagui';
import { RulerIcon } from '../components/icons';
import { ArrowLeftIcon } from '../components/icons/ArrowLeftIcon';
import { CartIcon } from '../components/icons/CartIcon';
import { CreditCardIcon } from '../components/icons/CreditCardIcon';
import { HeartIcon } from '../components/icons/HeartIcon';
import { fonts } from '../hooks/useFonts';
import type { RootStackParamList } from '../navigation/types';
import { useCart } from './CartScreen/CartContext';
import { useLikes } from './FavoritesScreen/FavoritesContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

export const DetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { shoe } = route.params;
  const [InstallmentsVisible, setInstallmentsVisible] = useState(false);
  const [SizeVisible, setSizeVisible] = useState(false);
  const { addItem } = useCart();
  const { likeItem } = useLikes();

  if (!shoe) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <XStack jc="flex-start" ai="center" gap={10} px={10} py={10} bg="#e6e3e3ff">
        <YStack
          bg="#fff"
          jc="center"
          ai="center"
          br={6}
          h={50}
          w={50}
          pressStyle={{ scale: 0.89 }}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeftIcon size={20} />
        </YStack>
        <Text style={{ fontFamily: fonts.alfaSlabOne, fontSize: 16 }}>Detalhes do Produto</Text>
      </XStack>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Imagem do Produto */}
        <YStack jc="center" ai="center" h={350} bg="#fff" mb={10}>
          <Image source={shoe.image} resizeMode="contain" style={styles.productImage} />
        </YStack>

        {/* Informações do Produto */}
        <YStack gap={5} bg="#fff" p={10} mb={10}>
          <Text style={{ fontFamily: fonts.robotoMedium, fontSize: 18 }}>{shoe.name}</Text>
          <Text style={{ fontSize: 14, color: '#666' }}>{shoe.description}</Text>

          <YStack
            jc="center"
            ai="flex-start"
            borderLeftWidth={5}
            borderLeftColor="green"
            pl={8}
            my={5}
            pressStyle={{ scale: 0.98 }}
          >
            <Text style={{ fontSize: 17 }}>5.0 ⭐ | 30 avaliações</Text>
          </YStack>

          <Text style={{ fontFamily: fonts.alfaSlabOne, fontSize: 18 }}>{shoe.price}</Text>
        </YStack>
        {/*------------ */}

        {/* tamanhos */}

        <YStack bg="#fff" p={10}>
          <TouchableOpacity onPress={() => setSizeVisible(!SizeVisible)}>
            <XStack bg="#e6e3e3ff" br={10} gap={10} ai="center" p={14}>
              <RulerIcon size={30} />
              <Text style={{ fontFamily: fonts.robotoMedium, fontSize: 14 }}>
                Selecione o Tamanho
              </Text>
            </XStack>
          </TouchableOpacity>
          {SizeVisible && (
            <YStack mt={10} gap={5}>
              <Text style={{ borderLeftWidth: 5, borderLeftColor: '#b4b4b4ff' }}> 37</Text>
              <Text style={{ borderLeftWidth: 5, borderLeftColor: 'green' }}> 38</Text>
              <Text style={{ borderLeftWidth: 5, borderLeftColor: 'green' }}> 39</Text>
              <Text style={{ borderLeftWidth: 5, borderLeftColor: 'green' }}> 40</Text>
              <Text style={{ borderLeftWidth: 5, borderLeftColor: 'green' }}> 41</Text>
              <Text style={{ borderLeftWidth: 5, borderLeftColor: '#b4b4b4ff' }}>42</Text>
            </YStack>
          )}
        </YStack>

        {/* Parcelas */}
        <YStack bg="#fff" p={10} mb={10}>
          <TouchableOpacity onPress={() => setInstallmentsVisible(!InstallmentsVisible)}>
            <XStack bg="#e6e3e3ff" br={10} gap={10} ai="center" p={14}>
              <CreditCardIcon size={30} />
              <Text style={{ fontFamily: fonts.robotoMedium, fontSize: 14 }}>
                Escolha as Parcelas
              </Text>
            </XStack>
          </TouchableOpacity>

          {InstallmentsVisible && (
            <YStack mt={10} gap={5}>
              <Text>• 1x R$ 1200,00 sem juros</Text>
              <Text>• 2x R$ 600,00 sem juros</Text>
              <Text>• 3x R$ 400,00 sem juros</Text>
              <Text>• 4x R$ 300,00 sem juros</Text>
              <Text>• 5x R$ 240,00 sem juros</Text>
              <Text>• 6x R$ 200,00 sem juros</Text>
              <Text>• 7x R$ 171,43</Text>
              <Text>• 8x R$ 150,00</Text>
              <Text>• 9x R$ 133,33</Text>
              <Text>• 10x R$ 120,00</Text>
              <Text>• 11x R$ 109,09</Text>
              <Text>• 12x R$ 100,00</Text>
            </YStack>
          )}
        </YStack>

        {/* Descrição */}
        <YStack jc="center" ai="flex-start" p={10} bg="#fff" mb={150}>
          <Text style={{ fontFamily: fonts.robotoMedium, fontSize: 16, marginBottom: 10 }}>
            Descrição Do Produto
          </Text>
          <Text style={{ lineHeight: 22, color: '#333' }}>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsum incidunt debitis tenetur
            sint dolorum deleniti harum eius hic a, rem ipsam nesciunt nisi similique iusto sapiente
            aliquam dicta exercitationem perferendis. Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Dolore, aliquam. Inventore sed harum qui earum sapiente necessitatibus
            vitae, ipsa totam eum asperiores, tempora a pariatur dicta alias sint cumque quidem.
          </Text>
        </YStack>
      </ScrollView>

      {/* Footer Fixo */}
      <XStack
        pos="absolute"
        b={0}
        w="100%"
        jc="space-evenly"
        ai="center"
        bg="#fff"
        h={100}
        px={10}
        style={styles.footer}
      >
        <YStack>
          <Text style={{ fontFamily: fonts.robotoMedium, fontSize: 12 }}>Valor Do Carrinho</Text>
          <Text style={{ fontFamily: fonts.alfaSlabOne, fontSize: 14 }}>{shoe.price}</Text>
        </YStack>

        <XStack
          jc="center"
          ai="center"
          h={50}
          px={20}
          gap={10}
          br={10}
          bg="#424242ff"
          pressStyle={{ scale: 0.9 }}
          onPress={() => addItem(shoe)}
        >
          <CartIcon color="white" size={20} />
          <Text style={{ color: 'white', fontWeight: '600' }}>Adicionar ao Carrinho</Text>
        </XStack>

        <YStack
          jc="center"
          ai="center"
          w={50}
          h={50}
          br={10}
          bg="#e6e3e3ff"
          pressStyle={{ scale: 0.9 }}
          onPress={() => likeItem(shoe)}
        >
          <HeartIcon size={24} />
        </YStack>
      </XStack>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e6e3e3ff',
  },
  scrollContent: {
    flexGrow: 1,
  },
  productImage: {
    width: 350,
    height: 300,
  },
  footer: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
});
