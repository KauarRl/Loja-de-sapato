import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TamaguiProvider } from 'tamagui';
import { AppNavigator } from './src/navigation/AppNavigator';
import { CartProvider } from './src/screens/CartScreen/CartContext';
import { LikeProvider } from './src/screens/FavoritesScreen/FavoritesContext';
import config from './tamagui.config';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <TamaguiProvider config={config} defaultTheme={isDarkMode ? 'dark' : 'light'}>
        <LikeProvider>
          <CartProvider>
            <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
            <AppNavigator />
          </CartProvider>
        </LikeProvider>
      </TamaguiProvider>
    </SafeAreaProvider>
  );
}

export default App;
