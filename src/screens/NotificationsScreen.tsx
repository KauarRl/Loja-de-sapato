import React from 'react';
import { FlatList, Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { XStack, YStack } from 'tamagui';
import { BellIcon } from '../components/icons/BellIcon';
import { fonts } from '../hooks/useFonts';

type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning';
};

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Bem-vindo!',
    message: 'Obrigado por usar nosso app de sapatos. Aproveite nossas ofertas!',
    time: 'Agora',
    read: false,
    type: 'success',
  },
  {
    id: '2',
    title: 'Produto favoritado',
    message: 'O Air Jordan 4 foi adicionado aos seus favoritos',
    time: 'Há 5 min',
    read: false,
    type: 'info',
  },
  {
    id: '3',
    title: 'Promoção especial',
    message: 'Até 50% OFF em produtos selecionados. Não perca!',
    time: 'Há 1 hora',
    read: true,
    type: 'warning',
  },
  {
    id: '4',
    title: 'Carrinho atualizado',
    message: 'Você tem 2 itens no carrinho esperando por você',
    time: 'Há 3 horas',
    read: true,
    type: 'info',
  },
  {
    id: '5',
    title: 'Novos produtos',
    message: 'Confira os novos lançamentos da Nike e Adidas',
    time: 'Ontem',
    read: true,
    type: 'info',
  },
];

export const NotificationsScreen: React.FC = () => {
  const [notifications, setNotifications] = React.useState<Notification[]>(MOCK_NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)),
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })));
  };

  const getTypeColor = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return '#4CAF50';
      case 'warning':
        return '#FF9800';
      case 'info':
      default:
        return '#2196F3';
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <YStack flex={1} bg="#e6e3e3ff">
        {/* Header */}
        <YStack px="$4" mt="$3" mb="$3" gap="$2">
          <XStack jc="space-between" ai="center">
            <Text style={styles.title}>Notificações</Text>
            {unreadCount > 0 && (
              <YStack bg="#e11919" br={12} px={10} py={4}>
                <Text style={styles.badge}>{unreadCount} novas</Text>
              </YStack>
            )}
          </XStack>

          {unreadCount > 0 && (
            <Pressable onPress={markAllAsRead} style={styles.markAllButton}>
              <Text style={styles.markAllText}>Marcar todas como lidas</Text>
            </Pressable>
          )}
        </YStack>

        {/* Notifications List */}
        {notifications.length === 0 ? (
          <YStack flex={1} ai="center" jc="center" px="$4">
            <BellIcon size={80} color="#ccc" />
            <Text style={styles.emptyTitle}>Nenhuma notificação</Text>
            <Text style={styles.emptySubtitle}>Você está em dia com tudo!</Text>
          </YStack>
        ) : (
          <FlatList
            data={notifications}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <Pressable onPress={() => markAsRead(item.id)}>
                <YStack
                  bg="white"
                  br={12}
                  p="$4"
                  mb="$3"
                  mx="$4"
                  style={[styles.card, !item.read && styles.unreadCard]}
                >
                  <XStack gap="$3">
                    <YStack
                      bg={getTypeColor(item.type) + '20'}
                      w={48}
                      h={48}
                      br={24}
                      jc="center"
                      ai="center"
                    >
                      <BellIcon size={24} color={getTypeColor(item.type)} />
                    </YStack>

                    <YStack flex={1} gap="$2">
                      <XStack jc="space-between" ai="flex-start">
                        <Text style={styles.notificationTitle} numberOfLines={1}>
                          {item.title}
                        </Text>
                        {!item.read && <YStack bg="#e11919" w={8} h={8} br={4} mt={4} />}
                      </XStack>

                      <Text style={styles.notificationMessage} numberOfLines={2}>
                        {item.message}
                      </Text>

                      <Text style={styles.notificationTime}>{item.time}</Text>
                    </YStack>
                  </XStack>
                </YStack>
              </Pressable>
            )}
          />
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
  badge: {
    fontFamily: fonts.robotoMedium,
    fontSize: 12,
    color: '#fff',
  },
  markAllButton: {
    alignSelf: 'flex-start',
  },
  markAllText: {
    fontFamily: fonts.robotoMedium,
    fontSize: 13,
    color: '#2196F3',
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
  unreadCard: {
    borderLeftWidth: 3,
    borderLeftColor: '#2196F3',
  },
  notificationTitle: {
    fontFamily: fonts.robotoMedium,
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  notificationTime: {
    fontSize: 12,
    color: '#999',
  },
});
