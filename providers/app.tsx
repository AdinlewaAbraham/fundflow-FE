import React from 'react';
import ThemeProvider from './theme';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import authenticatedGraphqlClient from '@/api/graphqlClient';
import { ApolloProvider } from '@apollo/client';

const queryClient = new QueryClient();

function AppProvider({ children }: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return (
    <ApolloProvider client={authenticatedGraphqlClient}>
      <QueryClientProvider client={queryClient}>
        <GestureHandlerRootView>
          <BottomSheetModalProvider>
            <ThemeProvider>
              <SafeAreaProvider>{children}</SafeAreaProvider>
            </ThemeProvider>
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
      </QueryClientProvider>
    </ApolloProvider>
  );
}

export default AppProvider;
