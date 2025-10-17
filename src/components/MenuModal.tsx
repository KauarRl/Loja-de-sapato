import type { NavigationProp } from '@react-navigation/native';
import React from 'react';
import { Animated, Modal, Pressable, StyleSheet, Text } from 'react-native';
import { XStack, YStack } from 'tamagui';
import { fonts } from '../hooks/useFonts';
import { BellIcon } from './icons/BellIcon';
import { CartIcon } from './icons/CartIcon';
import { CreditCardIcon } from './icons/CreditCardIcon';
import { HeartIcon } from './icons/HeartIcon';
import { HomeIcon } from './icons/HomeIcon';
import { UserIcon } from './icons/UserIcon';
import { WalletIcon } from './icons/WalletIcon';

type MenuModalProps = {
  visible: boolean;
  onClose: () => void;
  navigation?: NavigationProp<any>;
};

export const MenuModal: React.FC<MenuModalProps> = ({ visible, onClose, navigation }) => {
  const slideAnim = React.useRef(new Animated.Value(-300)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 8,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -300,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, slideAnim]);

  const menuItems = [
    {
      id: 'home',
      title: 'Início',
      icon: HomeIcon,
      color: '#000',
      screen: 'Home',
    },
    {
      id: 'favorites',
      title: 'Favoritos',
      icon: HeartIcon,
      color: '#e11919',
      screen: 'Favorites',
    },
    {
      id: 'cart',
      title: 'Carrinho',
      icon: CartIcon,
      color: '#000',
      screen: 'Cart',
    },
    {
      id: 'profile',
      title: 'Perfil',
      icon: UserIcon,
      color: '#000',
      screen: 'Profile',
    },
    {
      id: 'divider',
      title: '',
      icon: null,
      color: '',
      screen: null,
    },
    {
      id: 'orders',
      title: 'Meus Pedidos',
      icon: WalletIcon,
      color: '#555',
      screen: null,
    },
    {
      id: 'payments',
      title: 'Pagamentos',
      icon: CreditCardIcon,
      color: '#555',
      screen: null,
    },
    {
      id: 'notifications',
      title: 'Notificações',
      icon: BellIcon,
      color: '#555',
      screen: null,
    },
  ];

  const handleItemPress = (item: (typeof menuItems)[0]) => {
    if (item.screen && navigation) {
      navigation.navigate(item.screen);
      onClose();
    } else if (item.id !== 'divider') {
      // Placeholder for future screens
      onClose();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      {/* Backdrop */}
      <Pressable style={styles.backdrop} onPress={onClose}>
        {/* Menu Sidebar */}
        <Animated.View
          style={[
            styles.menuContainer,
            {
              transform: [{ translateX: slideAnim }],
            },
          ]}
          onStartShouldSetResponder={() => true}
        >
          <YStack bg="white" flex={1}>
            {/* Header */}
            <YStack bg="#424242ff" pt={60} pb={24} px={24}>
              <Text style={styles.menuTitle}>Menu</Text>
              <Text style={styles.menuSubtitle}>Shoes Store</Text>
            </YStack>

            {/* Menu Items */}
            <YStack flex={1} pt={24}>
              {menuItems.map((item) => {
                if (item.id === 'divider') {
                  return (
                    <YStack key={item.id} h={1} bg="#e0e0e0" my={20} mx={24} />
                  );
                }

                const Icon = item.icon;
                if (!Icon) return null;

                return (
                  <Pressable
                    key={item.id}
                    onPress={() => handleItemPress(item)}
                    style={({ pressed }) => [
                      styles.menuItem,
                      pressed && styles.menuItemPressed,
                    ]}
                  >
                    <Icon size={26} color={item.color} />
                    <Text style={styles.menuItemTitle}>{item.title}</Text>
                  </Pressable>
                );
              })}
            </YStack>

            {/* Footer */}
            <YStack p={20} borderTopWidth={1} borderTopColor="#f0f0f0">
              <Text style={styles.version}>Versão 1.0.0</Text>
            </YStack>
          </YStack>
        </Animated.View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
  },
  menuContainer: {
    width: 300,
    height: '100%',
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 4,
      height: 0,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 16,
  },
  menuTitle: {
    fontFamily: fonts.alfaSlabOne,
    fontSize: 28,
    color: '#fff',
  },
  menuSubtitle: {
    fontFamily: fonts.robotoMedium,
    fontSize: 14,
    color: '#fff',
    opacity: 0.8,
    marginTop: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 24,
    gap: 20,
  },
  menuItemPressed: {
    backgroundColor: '#f5f5f5',
  },
  menuItemTitle: {
    fontFamily: fonts.robotoMedium,
    fontSize: 17,
    color: '#333',
    flex: 1,
  },
  version: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});
