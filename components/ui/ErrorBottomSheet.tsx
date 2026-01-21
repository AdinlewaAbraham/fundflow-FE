import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { router, useNavigation } from 'expo-router';
import React, { forwardRef } from 'react';
import { Image } from 'react-native';
import { View } from 'react-native';
import AppBottomSheet from '../BottomSheet';
import { Text } from '@/components/Text';
import Button from '@/components/Button';
import Spacing from '@/constants/Spacing';
import useTheme from '@/hooks/useTheme';
const cancel = require('@/assets/iconLogo/cancel.png');

const genericErrorMessageMap: Record<number, string> = {
  400: 'Bad Request: The request cannot be fulfilled due to invalid syntax or parameters.',
  401: 'Unauthorized: The request requires user authentication.',
  403: 'Forbidden: The server refuses to fulfill the request.',
  404: 'Not Found: The requested resource could not be found.',
  409: 'Conflict: The request could not be completed due to a conflict.',
  500: 'Internal Server Error: An unexpected error occurred on the server.',
  502: 'Bad Gateway: The server received an invalid response from an upstream server.',
  503: 'Service Unavailable: The server is currently unavailable.',
};

type ErrorBottomSheetProps = {
  error: any;
  message?: string;
  customGenericErrorMessageMap?: Record<number, string>;
  handleDismiss?: () => void;
};

const ErrorBottomSheet = forwardRef<BottomSheetModal, ErrorBottomSheetProps>((props, ref) => {
  const { colors } = useTheme();

  const { error, customGenericErrorMessageMap, handleDismiss, message } = props;

  const errorMessageMap: Record<number, string> = {
    ...genericErrorMessageMap,
    ...(customGenericErrorMessageMap ?? {}),
  };

  const errorStatusCode = error?.response?.status ?? 0;
  const errorMessage = error?.response?.data?.message;

  const genericErrorMessage = errorMessageMap[errorStatusCode] || 'Something went wrong';

  const displayMessage = message || errorMessage || genericErrorMessage;

  const navigation = useNavigation();
  const navigateHome = () => {
    router.push('/(app)/(tabs)/');
    (ref as any)?.current?.close();
  };

  return (
    <AppBottomSheet ref={ref} snapPoints={['40%']} onDismiss={handleDismiss}>
      <View style={{ flex: 1, paddingHorizontal: Spacing.lg }}>
        <View
          style={{
            paddingHorizontal: 20,
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            marginTop: 20,
          }}
        >
          <Image source={cancel} width={150} height={150} style={{ alignSelf: 'center' }} />
        </View>
        <View style={{ marginTop: 20, alignSelf: 'center', width: '90%' }}>
          <Text
            style={{
              fontSize: 14,
              textAlign: 'center',
            }}
          >
            {displayMessage}
          </Text>
        </View>
        <Button onPress={navigateHome} style={{ marginVertical: 50, backgroundColor: colors.primary }} mode="contained">
          Back to Home
        </Button>
      </View>
    </AppBottomSheet>
  );
});

export default ErrorBottomSheet;
