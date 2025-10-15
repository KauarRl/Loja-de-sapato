import React from 'react';
import Svg, { Path } from 'react-native-svg';

type HeartFilledIconProps = {
  size?: number;
  width?: number;
  height?: number;
  color?: string;
};

export const HeartFilledIcon: React.FC<HeartFilledIconProps> = ({
  size = 24,
  width,
  height,
  color = '#000',
}) => {
  const finalWidth = width || size;
  const finalHeight = height || size;

  return (
    <Svg width={finalWidth} height={finalHeight} viewBox="0 0 24 24" fill={color}>
      <Path d="M17.5.917a6.4,6.4,0,0,0-5.5,3.3A6.4,6.4,0,0,0,6.5.917,6.8,6.8,0,0,0,0,7.967c0,6.775,10.956,14.6,11.422,14.932l.578.409.578-.409C13.044,22.569,24,14.742,24,7.967A6.8,6.8,0,0,0,17.5.917Z" />
    </Svg>
  );
};
