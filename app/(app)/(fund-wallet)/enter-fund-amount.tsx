import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import Button from '@/components/Button';
import useTheme from '@/hooks/useTheme';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormInputField } from '@/components/Form';
import Spacer from '@/components/Spacer';
import KeyboardAwareScrollView from '@/components/KeyboardAwareScrollView';
import Spacing from '@/constants/Spacing';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FormFieldInitialType } from '@/interface';
import { useFormLogic } from '@/hooks/useFormLogic';
import { router } from 'expo-router';
import { createFundWalletIntent } from '@/services/transaction';

const FormSchema = z.object({
  email: z.string().email('Invalid email address'),
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Invalid amount'),
});

type FormData = z.infer<typeof FormSchema>;

const initialFormFields: Array<Omit<FormFieldInitialType<FormData>, 'fieldIndex'>> = [
  {
    formLabel: 'Email',
    name: 'email',
    keyboardType: 'email-address',
    textContentType: 'emailAddress',
    autoComplete: 'email',
    autoCapitalize: 'none',
    placeholder: 'Enter your email',
  },
  {
    formLabel: 'Amount',
    name: 'amount',
    keyboardType: 'decimal-pad',
    textContentType: 'none',
    autoComplete: 'off',
    autoCapitalize: 'none',
    placeholder: 'Enter amount',
  },
];

const formFields: Array<FormFieldInitialType<FormData>> = initialFormFields.map((field, index) => ({
  ...field,
  fieldIndex: index,
}));

const EnterFundAmount = () => {
  const { colors } = useTheme();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });

  const { createProps } = useFormLogic({
    formControl: form.control,
    formFieldsLength: formFields.length,
  });

  const onSubmit = async (values: z.infer<typeof FormSchema>) => {
    try {
      const { data } = await createFundWalletIntent({ amount: parseFloat(values.amount), email: values.email });

      const { tx_ref, integrity_hash, amount, currency, email } = data.createFundWalletIntent;

      router.push({
        pathname: '/(app)/(fund-wallet)/fund-wallet-payment-modal',
        params: { tx_ref, integrity_hash, amount, currency, email },
      });
    } catch (error) {
      console.error(error);
      Alert.alert('Failed to create intent', (error as any)?.message);
    }
  };

  return (
    <SafeAreaView style={[styles.safeContainer, { backgroundColor: colors.background }]}>
      <KeyboardAwareScrollView>
        <View style={styles.container}>
          <Form {...form}>
            {formFields.map((props, index) => (
              <View key={props.name + index}>
                <FormInputField {...props} {...createProps(props)} />
                {index !== formFields.length - 1 && <Spacer size="xxs" />}
              </View>
            ))}
            <Spacer size="lg" />
            <Button mode="contained" onPress={form.handleSubmit(onSubmit)}>
              Fund Wallet
            </Button>
          </Form>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default EnterFundAmount;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: Spacing.lg,
  },
});
