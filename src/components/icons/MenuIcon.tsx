import React from 'react';
import Svg, { Rect } from 'react-native-svg';

type MenuIconProps = {
  size?: number;
  width?: number;
  height?: number;
  color?: string;
};

export const MenuIcon: React.FC<MenuIconProps> = ({ size = 24, width, height, color = '#000' }) => {
  const finalWidth = width || size;
  const finalHeight = height || size;

  return (
    <Svg width={finalWidth} height={finalHeight} viewBox="0 0 24 24" fill={color}>
      <Rect y="11" width="24" height="2" rx="1" />
      <Rect y="4" width="24" height="2" rx="1" />
      <Rect y="18" width="24" height="2" rx="1" />
    </Svg>
  );
};
