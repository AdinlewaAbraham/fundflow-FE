import WithdrawalForm from '@/components/ui/withdrawal/WithdrawalForm';
import { useBanks } from '@/hooks/useBanks';
import React from 'react';

const Withdrawal = () => {
  const { loading, error, data } = useBanks();

  return <WithdrawalForm isLoading={loading} error={error} banks={data?.getBanks ?? []} />;
};

export default Withdrawal;
