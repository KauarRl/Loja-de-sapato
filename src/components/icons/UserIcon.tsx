import React from 'react';
import Svg, { Path } from 'react-native-svg';

// Props que o ícone pode receber
type UserIconProps = {
  size?: number; // Tamanho do ícone (width e height iguais)
  width?: number; // Largura personalizada
  height?: number; // Altura personalizada
  color?: string; // Cor do ícone
};

export const UserIcon: React.FC<UserIconProps> = ({ size = 24, width, height, color = '#000' }) => {
  const finalWidth = width || size;
  const finalHeight = height || size;

  return (
    <Svg width={finalWidth} height={finalHeight} viewBox="0 0 24 24" fill={color}>
      <Path d="M12,12A6,6,0,1,0,6,6,6.006,6.006,0,0,0,12,12ZM12,2A4,4,0,1,1,8,6,4,4,0,0,1,12,2Z" />
      <Path d="M12,14a9.01,9.01,0,0,0-9,9,1,1,0,0,0,2,0,7,7,0,0,1,14,0,1,1,0,0,0,2,0A9.01,9.01,0,0,0,12,14Z" />
    </Svg>
  );
};
