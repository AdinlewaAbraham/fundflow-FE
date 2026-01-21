import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type RememberMeStore = {
  rememberMe: boolean;
  phone: string | null;
  setRememberMe: (value: boolean) => void;
  setPhone: (value: string | null) => void;
};

const useRememberMe = create<RememberMeStore>()(
  persist(
    (set) => ({
      rememberMe: true,
      phone: null,
      setRememberMe: (value: boolean) => set({ rememberMe: value }),
      setPhone: (value: string | null) => set({ phone: value }),
    }),
    {
      name: 'rememberMe',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export const useRememberMeStore = () => {
  return useRememberMe((state) => state);
};
