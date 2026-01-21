import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, StyleSheet, Alert, ActivityIndicator, TouchableOpacity, ScrollView } from 'react-native';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/Button';
import useTheme from '@/hooks/useTheme';
import { Form, FormInputField } from '@/components/Form';
import Spacer from '@/components/Spacer';
import Spacing from '@/constants/Spacing';
import { Bank, FormFieldInitialType } from '@/interface';
import { useFormLogic } from '@/hooks/useFormLogic';
import { initiateWithdrawal, fetchAccountDetails } from '@/services/transaction';
import withErrorAndLoading from '@/hoc/withErrorAndLoading';
import { router } from 'expo-router';
import { Text } from '@/components/Text';
import { useQuery } from '@tanstack/react-query';
import Radius from '@/constants/Radius';
import TextInput from '@/components/TextInput';
import { TextInput as PaperInput } from 'react-native-paper';
import KeyboardAwareScrollView from '@/components/KeyboardAwareScrollView';

const FormSchema = z.object({
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Invalid amount'),
  accountBank: z.string().min(1, 'Bank is required'),
  accountNumber: z.string().regex(/^\d{10}$/, 'Account number must be 10 digits'),
});

type FormData = z.infer<typeof FormSchema>;

const formFields: Array<FormFieldInitialType<FormData>> = [
  {
    formLabel: 'Amount',
    name: 'amount',
    keyboardType: 'decimal-pad',
    textContentType: 'none',
    autoComplete: 'off',
    autoCapitalize: 'none',
    placeholder: 'Enter amount',
    fieldIndex: 0,
  },
  {
    formLabel: 'Account Number',
    name: 'accountNumber',
    keyboardType: 'number-pad',
    textContentType: 'none',
    autoComplete: 'off',
    autoCapitalize: 'none',
    placeholder: 'Enter account number',
    maxLength: 10,
    fieldIndex: 1,
  },
];

const WithdrawalForm: React.FC<{ banks: Bank[] }> = ({ banks }) => {
  const { colors } = useTheme();
  const [selectedBank, setSelectedBank] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showBankList, setShowBankList] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(FormSchema),
  });

  const { createProps } = useFormLogic({
    formControl: form.control,
    formFieldsLength: formFields.length,
  });

  const accountNumber = useWatch({
    control: form.control,
    name: 'accountNumber',
  });

  const sortedBanks = useMemo(() => {
    return [...banks].sort((a, b) => a.name.localeCompare(b.name));
  }, [banks]);

  const filteredBanks = useMemo(() => {
    const lowercaseQuery = searchQuery.toLowerCase();
    return sortedBanks.filter(
      (bank) => bank.name.toLowerCase().includes(lowercaseQuery) || bank.code.includes(searchQuery)
    );
  }, [sortedBanks, searchQuery]);

  useEffect(() => {
    if (selectedBank) {
      form.setValue('accountBank', selectedBank);
    }
  }, [selectedBank, form]);

  const getAccountDetails = useCallback(async () => {
    const { data } = await fetchAccountDetails({ accountNumber, bankCode: selectedBank });
    return data.getAccountDetails;
  }, [accountNumber, selectedBank]);

  const {
    isLoading,
    error,
    data,
    refetch: queryAccountDetails,
  } = useQuery<{
    account_number: string;
    account_name: string;
    bank_id: number;
  }>({
    queryFn: getAccountDetails,
    queryKey: ['getAccountDetails', accountNumber, selectedBank],
    gcTime: 0,
    enabled: false,
  });

  useEffect(() => {
    if (accountNumber?.length === 10 && selectedBank) {
      queryAccountDetails();
    }
  }, [accountNumber, selectedBank, queryAccountDetails]);

  const onSubmit = async (values: FormData) => {
    if (!data?.account_name) return;
    try {
      await initiateWithdrawal({
        accountBank: values.accountBank,
        accountNumber: values.accountNumber,
        amount: parseFloat(values.amount),
      });

      router.push('/(app)/withdrawal-success');
    } catch (error) {
      console.error(error);
      Alert.alert('Failed to initiate withdrawal', (error as any)?.message);
    }
  };

  const renderBankItem = useCallback(
    ({ item }: { item: Bank }) => (
      <TouchableOpacity
        key={item.id}
        style={styles.bankItem}
        onPress={() => {
          setSelectedBank(item.code);
          setSearchQuery(item.name);
          setShowBankList(false);
        }}
      >
        <Text>{item.name}</Text>
      </TouchableOpacity>
    ),
    []
  );

  return (
    <SafeAreaView style={[styles.safeContainer, { backgroundColor: colors.background }]}>
      <KeyboardAwareScrollView>
        <View style={styles.container}>
          <Text style={styles.formLabel}>Select a bank</Text>
          <TextInput
            value={searchQuery}
            onChangeText={(text) => {
              setSearchQuery(text);
              setShowBankList(true);
            }}
            placeholder="Select a bank"
            onFocus={() => setShowBankList(true)}
            right={<PaperInput.Icon icon="chevron-down" onPress={() => setShowBankList(!showBankList)} />}
          />
          {showBankList && (
            <ScrollView style={[styles.bankList, { backgroundColor: colors.surface }]} nestedScrollEnabled={true}>
              {filteredBanks.map((item) => renderBankItem({ item }))}
            </ScrollView>
          )}
          <Spacer size="sm" />
          <Form {...form}>
            {formFields.map((props) => (
              <View key={props.name}>
                <FormInputField {...props} {...createProps(props)} />
                <Spacer size="xxs" />
              </View>
            ))}

            <View style={styles.accountDetailsContainer}>
              {isLoading && (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="small" color={colors.primary} />
                  <Text style={styles.loadingText}>Fetching account details...</Text>
                </View>
              )}
              {error && <Text style={[styles.errorText, { color: colors.error }]}>{error.message}</Text>}
              {data && !error && (
                <View style={[styles.accountNameContainer, { backgroundColor: colors.surface }]}>
                  <Text>Account Name: {data.account_name}</Text>
                </View>
              )}
            </View>
            <Spacer size="lg" />
            <Button mode="contained" onPress={form.handleSubmit(onSubmit)} disabled={!data?.account_name}>
              Initiate Withdrawal
            </Button>
          </Form>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default withErrorAndLoading(WithdrawalForm);

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: Spacing.lg,
  },
  bankList: {
    height: 200,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    borderRadius: Radius.sm,
    marginTop: Spacing.xxs,
  },
  bankItem: {
    padding: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  accountDetailsContainer: {
    marginTop: Spacing.sm,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.sm,
  },
  loadingText: {
    marginLeft: Spacing.xs,
  },
  accountNameContainer: {
    padding: Spacing.sm,
    borderRadius: 4,
  },
  errorText: {
    padding: Spacing.sm,
  },
  formLabel: {
    fontSize: 12.8,
  },
});
