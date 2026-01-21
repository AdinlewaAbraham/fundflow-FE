import { useCallback, useEffect,  } from 'react';
import { View, StyleSheet, TouchableOpacity, Keyboard, Platform } from 'react-native';
import { Text } from '@/components/Text';
import Button from '@/components/Button';
import useTheme from '@/hooks/useTheme';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormInputField } from '@/components/Form';
import Spacer from '@/components/Spacer';
import Heading from '@/components/Heading';
import { Link, router } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { Checkbox, Switch } from 'react-native-paper';
import { moderateScale } from 'react-native-size-matters';
import { useRememberMeStore } from '@/store/rememberMe.store';
import KeyboardAwareScrollView from '@/components/KeyboardAwareScrollView';
import Spacing from '@/constants/Spacing';
import { SafeAreaView } from 'react-native-safe-area-context';
import Spinner from '@/components/Spinner';
import { useAuth } from '@/hooks/useAuth';
import { FormFieldInitialType } from '@/interface';
import { useFormLogic } from '@/hooks/useFormLogic';

const FormSchema = z.object({
  phoneNumber: z.string().regex(/^(\+234|0)[789][01]\d{8}$/, 'Invalid Nigerian phone number'),
  password: z
    .string()
    .length(6, 'Password must be exactly 6 digits')
    .regex(/^\d{6}$/, 'Password must contain only digits'),
});

type FormData = z.infer<typeof FormSchema>;

const initialFormFields: Array<Omit<FormFieldInitialType<FormData>, 'fieldIndex'>> = [
  {
    formLabel: 'Phone Number',
    name: 'phoneNumber',
    keyboardType: 'phone-pad',
    textContentType: 'telephoneNumber',
    autoComplete: 'tel',
    autoCapitalize: 'none',
    placeholder: '+2348012345678',
  },
  {
    formLabel: 'Password',
    name: 'password',
    keyboardType: 'numeric',
    textContentType: 'oneTimeCode',
    autoComplete: 'off',
    autoCapitalize: 'none',
    placeholder: '6-digit PIN',
    maxLength: 6,
  },
];

const formFields: Array<FormFieldInitialType<FormData>> = initialFormFields.map((field, index) => ({
  ...field,
  fieldIndex: index,
}));

export default function LogIn() {
  const { colors } = useTheme();
  const safeContainerStyle = {
    flex: 1,
    backgroundColor: colors.background,
  };

  const onLayoutRootView = useCallback(async () => {
    await SplashScreen.hideAsync();
  }, []);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });
  const { createProps } = useFormLogic({
    formControl: form.control,
    formFieldsLength: formFields.length,
  });
  const { phone: rememberedPhone, rememberMe, setPhone: setRememberedPhone, setRememberMe } = useRememberMeStore();

  useEffect(() => {
    if (rememberedPhone) {
      form.setValue('phoneNumber', rememberedPhone);
    }
  }, [rememberedPhone]);

  const { signIn, isLoading, error } = useAuth();

  const onSubmit = async (values: z.infer<typeof FormSchema>) => {
    Keyboard.dismiss();
    const deviceId = 'not_implementing_this';
    const deviceName = 'not_implementing_this';
    const deviceType = 'not_implementing_this';
    const ipAddress = 'not_implementing_this';

    const deviceInfo = { deviceId, deviceName, deviceType, ipAddress: ipAddress ?? '19.168.0.1' };
    await signIn({ deviceInfo, password: values.password, phoneNumber: values.phoneNumber }, () => {
      if (rememberMe) {
        setRememberedPhone(values.phoneNumber);
      } else {
        setRememberedPhone(null);
      }

      setTimeout(() => {
        router.push('/(app)/(tabs)/');
      }, 100);
    });
  };

  return (
    <>
      <Spinner visible={isLoading} />

      <SafeAreaView style={safeContainerStyle} onLayout={onLayoutRootView}>
        <KeyboardAwareScrollView>
          <View style={styles.container}>
            <View style={{ flex: 1 }}>
              <Heading>Log in</Heading>
              <Spacer size="xxs" />
              {error && (
                <Text variant="h5" style={{ color: colors.error }}>
                  {error.message}
                </Text>
              )}
              <Spacer size="lg" />
              <Form {...form}>
                {formFields.map((props, index) => (
                  <View key={props.name + index}>
                    <FormInputField {...props} {...createProps(props)} />
                    {index !== formFields.length - 1 && <Spacer size="xxs" />}
                  </View>
                ))}
                <Spacer size="xs" />
                <View style={[styles.row, { justifyContent: 'space-between' }]}>
                  <View style={styles.row}>
                    {Platform.OS === 'ios' && (
                      <Switch
                        style={{
                          transform: [{ scale: moderateScale(0.8, 0.05) }],
                        }}
                        value={rememberMe}
                        onValueChange={setRememberMe}
                      />
                    )}
                    {Platform.OS !== 'ios' && (
                      <Checkbox.Android
                        status={rememberMe ? 'checked' : 'unchecked'}
                        onPress={() => {
                          setRememberMe(!rememberMe);
                        }}
                        color={colors.primary}
                        uncheckedColor={colors.outlineVariant}
                      />
                    )}
                    <Text variant="h5" style={{ color: colors.muted }}>
                      Keep me signed in
                    </Text>
                  </View>
                  <View>
                    <Link href="/forgot-password" asChild>
                      <TouchableOpacity>
                        <Text variant="h5" style={{ color: colors.muted }}>
                          Forgot password?
                        </Text>
                      </TouchableOpacity>
                    </Link>
                  </View>
                </View>
                <Spacer size="lg" />
                <Button mode="contained" onPress={form.handleSubmit(onSubmit)}>
                  Log in
                </Button>
              </Form>
            </View>

            <Spacer size={'xxl'} />

            <View style={styles.footer}>
              <Text style={{ color: colors.muted }}>Don't have an account? </Text>
              <Link href="/sign-up" asChild>
                <TouchableOpacity>
                  <Text style={{ color: colors.primary }}>Sign up</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.lg,
    paddingTop: Spacing.xxl,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
});
