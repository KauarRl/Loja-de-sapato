import React from 'react';
import Svg, { Path } from 'react-native-svg';

type RulerIconProps = {
  size?: number;
  width?: number;
  height?: number;
  color?: string;
};

export const RulerIcon: React.FC<RulerIconProps> = ({
  size = 24,
  width,
  height,
  color = '#000',
}) => {
  const finalWidth = width || size;
  const finalHeight = height || size;

  return (
    <Svg width={finalWidth} height={finalHeight} viewBox="0 0 24 24" fill={color}>
      <Path d="M20.5,7H3.5c-1.93,0-3.5,1.57-3.5,3.5v3c0,1.93,1.57,3.5,3.5,3.5H20.5c1.93,0,3.5-1.57,3.5-3.5v-3c0-1.93-1.57-3.5-3.5-3.5Zm2.5,6.5c0,1.379-1.121,2.5-2.5,2.5h-.5v-2.515c0-.276-.224-.5-.5-.5s-.5,.224-.5,.5v2.515h-4v-2.5c0-.276-.224-.5-.5-.5s-.5,.224-.5,.5v2.5h-4v-2.515c0-.276-.224-.5-.5-.5s-.5,.224-.5,.5v2.515H5v-2.515c0-.276-.224-.5-.5-.5s-.5,.224-.5,.5v2.515h-.5c-1.379,0-2.5-1.121-2.5-2.5v-3c0-1.379,1.121-2.5,2.5-2.5H20.5c1.379,0,2.5,1.121,2.5,2.5v3Z" />
    </Svg>
  );
};
