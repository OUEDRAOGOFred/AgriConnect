import React from 'react';
import Svg, { Path } from 'react-native-svg';

export interface IconProps {
  path: string;
  size?: number;
  color?: string;
  viewBox?: string;
}

export const Icon: React.FC<IconProps> = ({
  path,
  size = 24,
  color = '#000000',
  viewBox = '0 0 24 24',
}) => {
  return (
    <Svg width={size} height={size} viewBox={viewBox} fill="none">
      <Path d={path} fill={color} />
    </Svg>
  );
};
