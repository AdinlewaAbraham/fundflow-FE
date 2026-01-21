import { chargePercentage } from '@/constants/Transactions';
import { ZustandSetStateArg } from '@/interface';

export const formatBalanceAmount = (amount: number, currency: string = 'NGN') => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const isDateExpired = (date: Date | null) => {
  if (!date) return true;

  const now = new Date();
  const refreshedDateObject = new Date(date);

  return now.getTime() > refreshedDateObject.getTime();
};

export const createSetState =
  <T extends object>(key: keyof T, set: any) =>
  (value: ZustandSetStateArg<any>) =>
    set((state: T) => (typeof value === 'function' ? { [key]: value(state[key]) } : { [key]: value }));

export function calculateCharge(value: number): number {
  return (value * chargePercentage) / 100;
}
