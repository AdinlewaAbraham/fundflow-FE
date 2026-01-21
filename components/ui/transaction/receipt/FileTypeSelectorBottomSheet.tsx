import { StyleSheet, TouchableOpacity, View } from 'react-native';
import React, { forwardRef, useContext } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Text } from '@/components/Text';
import AppBottomSheet from '@/components/BottomSheet';

type Props = {
  onSelectExportFileType(exportFileType: string): void;
  exportOptions: { title: string; value: string }[];
};

const FileTypeSelectorBottomSheet = forwardRef<BottomSheetModal, Props>(
  ({ onSelectExportFileType, exportOptions }, ref) => {
    return (
      <AppBottomSheet ref={ref} snapPoints={['20%']}>
        <View style={styles.container}>
          {exportOptions.map(({ title, value }) => (
            <TouchableOpacity
              onPress={() => {
                onSelectExportFileType(value);
              }}
              key={value}
              style={styles.option}
            >
              <Text style={styles.text} variant="h5">
                {title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </AppBottomSheet>
    );
  }
);

export { FileTypeSelectorBottomSheet };

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 8,
  },
  option: {
    padding: 20,
  },
  text: {
    textAlign: 'center',
    fontWeight: '600',
  },
});
