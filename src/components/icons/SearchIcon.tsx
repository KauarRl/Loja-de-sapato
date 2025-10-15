import React from 'react';
import Svg, { G, Path } from 'react-native-svg';

// Props que o ícone pode receber
type SearchIconProps = {
  size?: number; // Tamanho do ícone (width e height iguais)
  width?: number; // Largura personalizada
  height?: number; // Altura personalizada
  color?: string; // Cor do ícone
};

export const SearchIcon: React.FC<SearchIconProps> = ({
  size = 24,
  width,
  height,
  color = '#000',
}) => {
  const finalWidth = width || size;
  const finalHeight = height || size;

  return (
    <Svg width={finalWidth} height={finalHeight} viewBox="0 0 24 24" fill={color}>
      <G>
        <Path d="M24,22.586l-6.262-6.262a10.016,10.016,0,1,0-1.414,1.414L22.586,24ZM10,18a8,8,0,1,1,8-8A8.009,8.009,0,0,1,10,18Z" />
      </G>
    </Svg>
  );
};
