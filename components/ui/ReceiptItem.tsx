import { View, Text } from 'react-native';
import React from 'react';
import DashedLine from '../DashedLine';

type Props = {
  title?: string;
  content?: string;
};

const ReceiptItem = ({ title, content }: Props) => {
  return (
    <View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          paddingVertical: 15,
        }}
      >
        <Text style={{ fontWeight: '700', fontSize: 14 }}>{title}:</Text>
        <Text
          style={{
            fontSize: 14,
            flex: 1,
          }}
          numberOfLines={1}
        >
          {content}
        </Text>
      </View>

      <DashedLine height={1} style={{ width: '100%' }} testID="dashed-line" />
    </View>
  );
};

export default ReceiptItem;
