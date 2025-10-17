import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, View } from 'react-native';
import { YStack } from 'tamagui';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.75;
const SPACING = 16;
const SIDE_CARD_PEEK = (SCREEN_WIDTH - CARD_WIDTH) / 2;

const BANNER_IMAGES = [
  require('../assets/imgs/sapatos/jordan1Red1.jpg'),
  require('../assets/imgs/sapatos/jordan1Blue.jpg'),
  require('../assets/imgs/sapatos/airMax90.jpg'),
  require('../assets/imgs/sapatos/jordan4Black.jpg'),
  require('../assets/imgs/sapatos/jordan1Orange.jpg'),
];

export const BannerCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % BANNER_IMAGES.length;
        flatListRef.current?.scrollToOffset({
          offset: nextIndex * (CARD_WIDTH + SPACING),
          animated: true,
        });
        return nextIndex;
      });
    }, 3000); // Troca a cada 3 segundos

    return () => clearInterval(interval);
  }, []);

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    return (
      <YStack
        w={CARD_WIDTH}
        h={180}
        br={20}
        overflow="hidden"
        mx={SPACING / 2}
        style={styles.card}
      >
        <Image source={item} style={styles.image} resizeMode="cover" />
      </YStack>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={BANNER_IMAGES}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + SPACING}
        decelerationRate="fast"
        contentContainerStyle={{
          paddingHorizontal: SIDE_CARD_PEEK,
        }}
        onMomentumScrollEnd={(event) => {
          const newIndex = Math.round(
            event.nativeEvent.contentOffset.x / (CARD_WIDTH + SPACING),
          );
          setCurrentIndex(newIndex);
        }}
      />

      {/* Dots Indicator */}
      <YStack ai="center" mt={12}>
        <View style={styles.dotsContainer}>
          {BANNER_IMAGES.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, currentIndex === index && styles.activeDot]}
            />
          ))}
        </View>
      </YStack>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  card: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
  },
  activeDot: {
    backgroundColor: '#000',
    width: 24,
  },
});
