import { transfer } from '@/services/transaction';
import { useTransactionStore } from '@/store/transaction.store';
import { useQuery } from '@tanstack/react-query';
import { useUserProfile } from './useUserProfile';

type Params = {
  onTransferRequestSuccess: (transactionId: string) => void;
  pin: string;
};
export function useTransferMoney({ onTransferRequestSuccess, pin }: Params) {
  const { paymentDetails } = useTransactionStore();
  const { userProfile } = useUserProfile();

  const transferMoney = async () => {
    if (!paymentDetails?.amount || !paymentDetails?.receiverId || !userProfile) {
      throw new Error('Could not retrieve some details.');
    }

    const { amount, receiverId } = paymentDetails;
    const { data } = await transfer({
      amount,
      pin,
      recipientId: receiverId,
    });
    onTransferRequestSuccess?.(data.transfer._id);
    return true;
  };

  return useQuery({ queryFn: transferMoney, queryKey: ['transfer-money'], enabled: false, gcTime: 0 });
}
