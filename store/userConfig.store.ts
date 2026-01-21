import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ZustandSetState } from '@/interface';
import { createSetState } from '@/utils';

type UserConfigStore = {
  backgroundLockEnabled: boolean;
  setBackgroundLockEnabled: ZustandSetState<UserConfigStore['backgroundLockEnabled']>;
  enableBiometric: boolean;
  setEnableBiometric: ZustandSetState<UserConfigStore['enableBiometric']>;
  balanceVisible: boolean;
  setBalanceVisible: ZustandSetState<UserConfigStore['balanceVisible']>;
};

const useUserConfig = create<UserConfigStore>()(
  persist(
    (set) => ({
      backgroundLockEnabled: false,
      setBackgroundLockEnabled: createSetState<UserConfigStore>('backgroundLockEnabled', set),
      enableBiometric: false,
      setEnableBiometric: createSetState<UserConfigStore>('enableBiometric', set),
      balanceVisible: false,
      setBalanceVisible: createSetState<UserConfigStore>('balanceVisible', set),
    }),
    {
      name: 'userConfig',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export const useUserConfigStore = () => {
  return useUserConfig((state) => state);
};
