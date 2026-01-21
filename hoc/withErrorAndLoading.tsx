import React, { ReactNode } from 'react';
import { Text, View } from 'react-native';
import GenericErrorComponent from '@/components/ui/GenericErrorComponent';
import Loading from '@/components/Loading';

interface WithErrorAndLoadingProps {
  isLoading: boolean;
  error: any;
  customErrorComponentMap?: Record<number, ReactNode>;
  customLoadingComponent?: ReactNode;
  disable?: boolean;
}
const withErrorAndLoading = <P extends object>(WrappedComponent: React.ComponentType<P>) => {
  const WithErrorAndLoading: React.FC<P & WithErrorAndLoadingProps> = ({
    isLoading,
    error,
    customErrorComponentMap,
    customLoadingComponent,
    disable,
    ...props
  }) => {
    if (disable) return <WrappedComponent {...(props as P)} />;

    if (isLoading) return <Loading />;

    if (error) {
      return <GenericErrorComponent message={error.message} />;
    }

    return <WrappedComponent {...(props as P)} />;
  };

  return WithErrorAndLoading;
};

export default withErrorAndLoading;
