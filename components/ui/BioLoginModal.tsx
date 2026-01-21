import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import * as LocalAuthentication from 'expo-local-authentication';
import { router } from 'expo-router';
import { MaterialCommunityIcons, Ionicons, AntDesign } from '@expo/vector-icons';
import useTheme from '@/hooks/useTheme';
import Button from '../Button';
import TextInput from '../TextInput';
import { Text } from '@/components/Text';
import Spinner from '../Spinner';
import { useUserConfigStore } from '@/store/userConfig.store';
import { verifyUserPassword } from '@/services/user';
import Radius from '@/constants/Radius';
import Spacing from '@/constants/Spacing';

type Props = {
  setShowBioLoginModal: React.Dispatch<React.SetStateAction<boolean>>;
  setPass?: React.Dispatch<React.SetStateAction<string>>;
  disableBiometrics?: boolean;
  showCloseButton?: boolean;
  header?: string;
};

const BioLoginModal: React.FC<Props> = ({
  setShowBioLoginModal,
  setPass,
  disableBiometrics = false,
  showCloseButton = false,
  header = 'Biometric Login',
}) => {
  const { enableBiometric } = useUserConfigStore();
  const { colors } = useTheme();

  const [biometricError, setBiometricError] = useState(false);
  const [biometryType, setBiometryType] = useState<LocalAuthentication.AuthenticationType | null>(null);
  const [password, setPassword] = useState('');

  useEffect(() => {
    const checkBiometryType = async () => {
      try {
        const compatible = await LocalAuthentication.hasHardwareAsync();
        if (!compatible) {
          throw new Error('Biometrics not available on this device');
        }

        const enrolledTypes = await LocalAuthentication.getEnrolledLevelAsync();
        if (enrolledTypes === LocalAuthentication.SecurityLevel.NONE) {
          throw new Error('No biometrics enrolled on this device');
        }

        const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
        setBiometryType(supportedTypes[0]);
      } catch (error) {
        console.error(error);
        setBiometricError(true);
      }
    };
    checkBiometryType();
  }, []);

  const authenticateBiometrics = async () => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'zfintech Authentication',
        fallbackLabel: 'Use password',
      });

      if (result.success) {
        setShowBioLoginModal(false);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleVerifyPassword = async () => {
    await verifyUserPassword({ password });
    if (setPass) setPass(password);
    setShowBioLoginModal(false);
    return true;
  };

  const {
    isFetching,
    refetch: verifyPassword,
    error,
  } = useQuery({
    queryFn: handleVerifyPassword,
    queryKey: ['verify-password'],
    enabled: false,
    gcTime: 0,
  });

  const goBack = () => {
    router.push('/(app)/(tabs)/');
    setShowBioLoginModal(false);
  };

  return (
    <>
      <Spinner visible={isFetching} />

      <View>
        {showCloseButton && (
          <TouchableOpacity
            onPress={goBack}
            style={{
              justifyContent: 'flex-end',
              alignSelf: 'flex-end',
              padding: Spacing.lg,
            }}
          >
            <AntDesign name="close" size={30} />
          </TouchableOpacity>
        )}
        <ScrollView>
          <View
            style={{
              flex: 1,
              padding: Spacing.lg,
              paddingTop: showCloseButton ? 0 : 50,
            }}
          >
            <View
              style={{
                backgroundColor: colors.mutedContainer,
                width: 100,
                height: 100,
                alignSelf: 'center',
                borderRadius: Radius.full,
              }}
            ></View>
            <Text style={styles.header} variant="h2">
              {header}
            </Text>
            <TextInput
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              password={true}
              keyboardType="numeric"
              maxLength={6}
              autoComplete="off"
              autoCapitalize="none"
            />
            {error && <Text style={{ color: colors.error, paddingTop: 3 }}>{error.message}</Text>}
            <Button
              onPress={() => verifyPassword()}
              style={{ marginVertical: 80 }}
              disabled={password.length < 6 || isFetching}
              mode="contained"
            >
              verify
            </Button>
            {!biometricError && enableBiometric && !disableBiometrics && (
              <TouchableOpacity
                testID="biometric-button"
                onPress={authenticateBiometrics}
                style={{
                  borderColor: '#999999',
                  borderWidth: 1.5,
                  width: 50,
                  height: 50,
                  marginTop: 60,
                  borderRadius: 25,
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignSelf: 'center',
                }}
              >
                {biometryType === LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION ? (
                  <MaterialCommunityIcons name="face-recognition" color={colors.onBackground} size={30} />
                ) : (
                  <Ionicons name="finger-print" color={colors.onBackground} size={30} />
                )}
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    textAlign: 'center',
    marginBottom: 40,
    marginTop: 15,
  },
});

export default BioLoginModal;