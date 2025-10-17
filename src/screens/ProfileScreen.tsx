import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { XStack, YStack } from 'tamagui';
import { BellIcon } from '../components/icons/BellIcon';
import { CreditCardIcon } from '../components/icons/CreditCardIcon';
import { HeartIcon } from '../components/icons/HeartIcon';
import { UserIcon } from '../components/icons/UserIcon';
import { WalletIcon } from '../components/icons/WalletIcon';
import { fonts } from '../hooks/useFonts';

export const ProfileScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <YStack flex={1} px="$4" gap="$4">
          {/* Header */}
          <YStack mt="$3" mb="$2">
            <Text style={styles.title}>Perfil</Text>
          </YStack>

          {/* User Card */}
          <YStack bg="white" br={16} p="$4" gap="$3" style={styles.card}>
            <XStack ai="center" gap="$3">
              <YStack
                bg="#e6e3e3ff"
                w={70}
                h={70}
                br={35}
                jc="center"
                ai="center"
                style={styles.avatar}
              >
                <UserIcon size={36} color="#666" />
              </YStack>
              <YStack flex={1} gap="$1">
                <Text style={styles.userName}>Visitante</Text>
                <Text style={styles.userEmail}>Faça login para continuar</Text>
              </YStack>
            </XStack>

            <Pressable style={styles.loginButton}>
              <Text style={styles.loginButtonText}>Entrar / Cadastrar</Text>
            </Pressable>
          </YStack>

          {/* Menu Options */}
          <YStack gap="$3" mt="$2">
            <Text style={styles.sectionTitle}>Minha Conta</Text>

            <Pressable style={styles.menuItem}>
              <XStack ai="center" gap="$3" flex={1}>
                <YStack bg="#f5f5f5" w={40} h={40} br={8} jc="center" ai="center">
                  <HeartIcon size={20} color="#333" />
                </YStack>
                <YStack flex={1}>
                  <Text style={styles.menuItemTitle}>Meus Favoritos</Text>
                  <Text style={styles.menuItemSubtitle}>Produtos que você curtiu</Text>
                </YStack>
              </XStack>
            </Pressable>

            <Pressable style={styles.menuItem}>
              <XStack ai="center" gap="$3" flex={1}>
                <YStack bg="#f5f5f5" w={40} h={40} br={8} jc="center" ai="center">
                  <WalletIcon size={20} color="#333" />
                </YStack>
                <YStack flex={1}>
                  <Text style={styles.menuItemTitle}>Meus Pedidos</Text>
                  <Text style={styles.menuItemSubtitle}>Histórico de compras</Text>
                </YStack>
              </XStack>
            </Pressable>

            <Pressable style={styles.menuItem}>
              <XStack ai="center" gap="$3" flex={1}>
                <YStack bg="#f5f5f5" w={40} h={40} br={8} jc="center" ai="center">
                  <CreditCardIcon size={20} color="#333" />
                </YStack>
                <YStack flex={1}>
                  <Text style={styles.menuItemTitle}>Pagamentos</Text>
                  <Text style={styles.menuItemSubtitle}>Métodos de pagamento</Text>
                </YStack>
              </XStack>
            </Pressable>

            <Pressable style={styles.menuItem}>
              <XStack ai="center" gap="$3" flex={1}>
                <YStack bg="#f5f5f5" w={40} h={40} br={8} jc="center" ai="center">
                  <BellIcon size={20} color="#333" />
                </YStack>
                <YStack flex={1}>
                  <Text style={styles.menuItemTitle}>Notificações</Text>
                  <Text style={styles.menuItemSubtitle}>Preferências de notificação</Text>
                </YStack>
              </XStack>
            </Pressable>
          </YStack>

          {/* Footer */}
          <YStack ai="center" py="$6">
            <Text style={styles.version}>Versão 1.0.0</Text>
          </YStack>
        </YStack>
      </ScrollView>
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
  card: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  avatar: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  userName: {
    fontFamily: fonts.robotoMedium,
    fontSize: 20,
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#777',
  },
  loginButton: {
    backgroundColor: '#424242ff',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  loginButtonText: {
    fontFamily: fonts.robotoMedium,
    fontSize: 16,
    color: '#fff',
  },
  sectionTitle: {
    fontFamily: fonts.robotoMedium,
    fontSize: 16,
    color: '#333',
    marginLeft: 4,
  },
  menuItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  menuItemTitle: {
    fontFamily: fonts.robotoMedium,
    fontSize: 16,
    color: '#333',
  },
  menuItemSubtitle: {
    fontSize: 13,
    color: '#777',
    marginTop: 2,
  },
  version: {
    fontSize: 12,
    color: '#999',
  },
});
