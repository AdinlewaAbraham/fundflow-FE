import React, { forwardRef, useCallback, ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetModalProps,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import useTheme from '@/hooks/useTheme';

type BottomSheetModalCustomProps = {
  hideBackDrop?: boolean;
  children?: ReactNode;
  scrollable?: boolean;
} & BottomSheetModalProps;

const AppBottomSheet = forwardRef<
  BottomSheetModal,
  BottomSheetModalCustomProps
>(({ children, scrollable, hideBackDrop, ...rest }, ref) => {
  const { colors } = useTheme();

  const dragIndicatorStyle = {
    backgroundColor: colors.muted,
    height: 6,
    borderRadius: 2,
    width: 64,
  };

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        style={{
          backgroundColor: colors.backdrop,
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: 0,
          left: 0,
        }}
      />
    ),
    []
  );

  return (
    <BottomSheetModal
      ref={ref}
      index={0}
      handleIndicatorStyle={dragIndicatorStyle}
      enablePanDownToClose={true}
      backgroundStyle={{
        borderRadius: 40,
        backgroundColor: colors.background,
      }}
      backdropComponent={hideBackDrop ? null : renderBackdrop}
      {...rest}
      snapPoints={rest.snapPoints || ['50%']}
    >
      {scrollable ? (
        <BottomSheetScrollView
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
        >
          {children}
        </BottomSheetScrollView>
      ) : (
        children
      )}
    </BottomSheetModal>
  );
});

export default AppBottomSheet;

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: 100,
  },
});
