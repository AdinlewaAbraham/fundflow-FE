import React from 'react';
import { TouchableRipple, TouchableRippleProps } from 'react-native-paper';

const CustomTouchableFeedback: React.FC<TouchableRippleProps> = (props) => {
  return <TouchableRipple unstable_pressDelay={65} {...props} />;
};

export default CustomTouchableFeedback;
