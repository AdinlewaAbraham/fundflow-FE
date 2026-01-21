import { FormInputFieldProps } from '@/components/Form';
import { CreateFormInputAddedProps } from '@/hooks/useFormLogic';
import { Ionicons } from '@expo/vector-icons';
import { Href } from 'expo-router';
import { ReactNode } from 'react';
import { FieldValues } from 'react-hook-form';

export interface User {
  _id: string;
  username: string;
  fullname: string;
  phoneNumber: string;
  balance: number;
  transactionPinStatus: boolean;
}

export interface Transaction {
  _id: string;
  amount: number;
  charge: number;
  status: string;
  timestamp: string;
  transactionHash: string;
  sender: {
    _id: string;
    username: string;
    phoneNumber: string;
  };
  recipient: {
    _id: string;
    username: string;
    phoneNumber: string;
  };
  type: 'TRANSFER' | 'DEPOSIT' | 'WITHDRAWAL';
  narration: string;
}

export type TransactionsType = 'all' | 'income' | 'expenses';

export type Session = {
  access: TokenInfo;
  refresh: TokenInfo;
};

type TokenInfo = {
  token: string;
  expires: Date;
};

export interface DeviceInfoInput {
  deviceId: string;
  deviceName: string;
  deviceType: string;
  ipAddress: string;
}

export interface DeviceInfo extends DeviceInfoInput {
  userId: string;
  lastUsed: string;
  isCurrentDevice: boolean;
  verifiedAt: string;
}

export interface SignInCredentials {
  phoneNumber: string;
  password: string;
  deviceInfo: DeviceInfoInput;
}
export interface SignUpCredentials {
  username: string;
  phoneNumber: string;
  password: string;
  fullname: string;
}

export interface VerifyPhoneAndDeviceParams {
  phoneNumber: string;
  otp: string;
  deviceInfo: DeviceInfoInput;
}

export type FormFieldInitialType<T extends FieldValues> = Omit<FormInputFieldProps<T>, CreateFormInputAddedProps>;

export interface WarningModalProps {
  warningIcon: BaseOptionProps['icon'];
  warningDescription: string;
  warningActionButtonText: string;
  warningHeader: string;
  onProceed: () => void;
}

interface BaseOptionProps {
  title: string;
  titleSuffix?: ReactNode;
  icon: keyof typeof Ionicons.glyphMap;
}

export interface ButtonOptionProps extends BaseOptionProps {
  type: 'button';
  onPress: () => void;
}

export type DangerButtonOptionProps = { type: 'dangerButton' } & Omit<WarningModalProps, 'warningHeader'> &
  BaseOptionProps;

export interface NavigatorOptionProps extends BaseOptionProps {
  type: 'navigator';
  destination: Href<string | object>;
  destinationParams?: any;
}

export interface SwitchOptionProps extends BaseOptionProps {
  type: 'switch';
  isSwitchOn: boolean;
  onToggle: () => void;
}
export type OptionProps = ButtonOptionProps | DangerButtonOptionProps | SwitchOptionProps | NavigatorOptionProps;

export interface Friend {
  _id: string;
  username: string;
  phoneNumber: string;
  fullname: string;
}

export interface PaymentDetails {
  amount?: number;
  receiverId?: string;
  receiverUserName: string;
  receiverNumber: string;
  narration: string;
}

export type ZustandSetStateArg<T> = T | ((value: T) => Promise<T> | T);
export type ZustandSetState<T> = (value: ZustandSetStateArg<T>) => void;

export type PinScreenParams = { mode: 'create' | 'update' };

export interface Bank {
  id: string;
  code: string;
  name: string;
}
