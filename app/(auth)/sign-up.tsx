import { View, StyleSheet, TouchableOpacity } from 'react-native';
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
import Spinner from 'react-native-loading-spinner-overlay';
import { SafeAreaView } from 'react-native-safe-area-context';
import KeyboardAwareScrollView from '@/components/KeyboardAwareScrollView';
import Spacing from '@/constants/Spacing';
import { FormFieldInitialType } from '@/interface';
import { useFormLogic } from '@/hooks/useFormLogic';
import { useAuth } from '@/hooks/useAuth';

const FormSchema = z
  .object({
    fullname: z.string().min(3, 'Full name must be at least 3 characters'),
    username: z.string().min(3, 'Username must be at least 3 characters'),
    phoneNumber: z
      .string()
      .regex(
        /^(0\d{10}|\+234\d{10})$/,
        'Phone number must be 11 digits for local (08123456789) or 14 digits for international (+2348012345678) format'
      ),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(6, 'Password must be at least 6 characters'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type FormData = z.infer<typeof FormSchema>;

const initialFormFields: Array<Omit<FormFieldInitialType<FormData>, 'fieldIndex'>> = [
  {
    formLabel: 'Full Name',
    name: 'fullname',
    keyboardType: 'default',
    textContentType: 'name',
    autoComplete: 'name',
    autoCapitalize: 'words',
    placeholder: 'Enter your full name',
  },
  {
    formLabel: 'Username',
    name: 'username',
    keyboardType: 'default',
    textContentType: 'username',
    autoComplete: 'username',
    autoCapitalize: 'none',
    placeholder: 'Enter your username',
  },
  {
    formLabel: 'Phone Number',
    name: 'phoneNumber',
    keyboardType: 'phone-pad',
    textContentType: 'telephoneNumber',
    autoComplete: 'tel',
    autoCapitalize: 'none',
    placeholder: '08123456789 or +2348012345678',
  },
  {
    formLabel: 'Password',
    name: 'password',
    keyboardType: 'numeric',
    textContentType: 'oneTimeCode',
    autoComplete: 'new-password',
    autoCapitalize: 'none',
    placeholder: 'Enter your 6-digit password',
    secureTextEntry: true,
    maxLength: 6,
  },
  {
    formLabel: 'Confirm Password',
    name: 'confirmPassword',
    keyboardType: 'numeric',
    textContentType: 'oneTimeCode',
    autoComplete: 'new-password',
    autoCapitalize: 'none',
    placeholder: 'Confirm your password',
    secureTextEntry: true,
    maxLength: 6,
  },
];

const formFields: Array<FormFieldInitialType<FormData>> = initialFormFields.map((field, index) => ({
  ...field,
  fieldIndex: index,
}));

export default function SignUp() {
  const { colors } = useTheme();
  const safeContainerStyle = {
    flex: 1,
    backgroundColor: colors.background,
  };

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });

  const { createProps } = useFormLogic({
    formControl: form.control,
    formFieldsLength: formFields.length,
  });

  const { signUp, error, isLoading } = useAuth();

  const onSubmit = async ({ password, phoneNumber, username, fullname }: z.infer<typeof FormSchema>) => {
    await signUp({ password, phoneNumber, username, fullname }, () => {
      router.push({
        pathname: '/verify-otp',
        params: { phoneNumber: form.getValues().phoneNumber },
      });
    });
  };

  return (
    <>
      <Spinner visible={isLoading} />

      <SafeAreaView style={safeContainerStyle}>
        <KeyboardAwareScrollView>
          <View style={styles.container}>
            <View style={{ flex: 1 }}>
              <Heading>Create Account</Heading>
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
                    <Spacer size="xxs" />
                  </View>
                ))}
                <Button mode="contained" onPress={form.handleSubmit(onSubmit)}>
                  Create account
                </Button>
              </Form>
              <Spacer size="sm" />
            </View>

            <Spacer size={'xxl'} />

            <View style={styles.footer}>
              <Text style={{ color: colors.muted }}>Already have an account? </Text>
              <Link href="/login" asChild>
                <TouchableOpacity>
                  <Text style={{ color: colors.primary }}>Log in</Text>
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
    gap: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
});
