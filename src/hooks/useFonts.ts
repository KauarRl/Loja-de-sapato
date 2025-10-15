// Hook para carregar fontes customizadas
// No React Native você pode usar fontes diretamente pelo nome do arquivo

export const fonts = {
  alfaSlabOne: 'AlfaSlabOne-Regular',
  // Fontes do sistema (não precisa baixar):
  roboto: 'sans-serif', // Roboto no Android, SF no iOS
  robotoMedium: 'sans-serif-medium', // Roboto Medium (Android)
  robotoLight: 'sans-serif-light', // Roboto Light (Android)
  robotoThin: 'sans-serif-thin', // Roboto Thin (Android)
  serif: 'serif', // Fonte com serifa
  monospace: 'monospace', // Fonte monoespaçada
};

// Exemplo de uso:
// import { fonts } from '../hooks/useFonts';
// <Text style={{ fontFamily: fonts.robotoMedium }}>Texto</Text>
