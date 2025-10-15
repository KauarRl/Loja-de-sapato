import React from 'react';
import Svg, { Circle, G, Path } from 'react-native-svg';

// Props que o ícone pode receber
type CartIconProps = {
  size?: number; // Tamanho do ícone (width e height iguais)
  width?: number; // Largura personalizada
  height?: number; // Altura personalizada
  color?: string; // Cor do ícone
};

export const CartIcon: React.FC<CartIconProps> = ({
  size = 24, // Tamanho padrão
  width,
  height,
  color = '#000', // Cor padrão preta
}) => {
  // Se passar size, usa ele. Se passar width/height, usa eles
  const finalWidth = width || size;
  const finalHeight = height || size;

  return (
    <Svg width={finalWidth} height={finalHeight} viewBox="0 0 24 24" fill={color}>
      <G>
        <Path d="M24,3H4.242L4.2,2.649A3,3,0,0,0,1.222,0H0V2H1.222a1,1,0,0,1,.993.883L3.8,16.351A3,3,0,0,0,6.778,19H20V17H6.778a1,1,0,0,1-.993-.884L5.654,15H21.836ZM20.164,13H5.419L4.478,5H21.607Z" />
        <Circle cx="7" cy="22" r="2" />
        <Circle cx="17" cy="22" r="2" />
      </G>
    </Svg>
  );
};
