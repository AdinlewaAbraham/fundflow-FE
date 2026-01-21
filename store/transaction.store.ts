import { create } from 'zustand';
import { PaymentDetails, Transaction, ZustandSetState } from '@/interface';
import { createSetState } from '@/utils';

type TransactionStore = {
  transactions: Array<Transaction>;
  setTransactions: (transactions: TransactionStore['transactions']) => void;
  paymentDetails: PaymentDetails | null;
  setPaymentDetails: ZustandSetState<TransactionStore['paymentDetails']>;
};

const useTransaction = create<TransactionStore>((set) => ({
  transactions: [],
  setTransactions: (transactions) => set({ transactions }),
  paymentDetails: null,
  setPaymentDetails: createSetState<TransactionStore>('paymentDetails', set),
}));

export function useTransactionStore() {
  return useTransaction((state) => state);
}
