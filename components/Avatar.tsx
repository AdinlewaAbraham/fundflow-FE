import { View, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { Avatar as OriginalAvatar } from 'react-native-paper';
import useTheme from '@/hooks/useTheme';
import Radius from '@/constants/Radius';
import { MaterialCommunityIcons } from '@expo/vector-icons';

function Avatar({
  size,
  imageUri,
  additionalStyles,
}: Readonly<{
  size?: number;
  imageUri?: string | null;
  additionalStyles?: View['props']['style'];
}>) {
  const [imageError, setImageError] = useState(false);
  const { colors } = useTheme();

  const _size = size ?? 40;

  return (
    <View
      style={[
        styles.avatarContainer,
        { borderColor: colors.primary, backgroundColor: colors.mutedContainer, width: _size, height: _size },
        additionalStyles,
      ]}
    >
      {imageUri && !imageError ? (
        <OriginalAvatar.Image
          size={_size}
          source={{
            uri: imageUri,
          }}
          onError={() => setImageError(true)}
        />
      ) : (
        <MaterialCommunityIcons name="account-circle-outline" size={_size * 0.6} color={colors.muted} />
      )}
    </View>
  );
}

export default Avatar;

const styles = StyleSheet.create({
  avatarContainer: {
    borderWidth: 2,
    borderRadius: Radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
