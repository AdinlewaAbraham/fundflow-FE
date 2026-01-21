import { ApolloClient, FetchResult, InMemoryCache, createHttpLink, from, gql } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';
import { getSession, removeSession, setSession } from '@/store/session.store';
import { router } from 'expo-router';
import { isDateExpired } from '@/utils';
import { fetchRefreshToken } from '@/services/auth';
import { API_URL } from '@/config';
import { Session } from '@/interface';

const httpLink = createHttpLink({
  uri: API_URL + 'graphql',
});

const handleNavigation = () => {
  router.push('/login');
};

const clearTokens = () => {
  removeSession();
};

type RefreshTokenResponse = {
  refreshToken: Session;
};

const authLink = setContext(async (_, { headers }) => {
  try {
    const session = await getSession();

    const refreshToken = session?.refresh.token;
    const accessToken = session?.access.token;

    if (!refreshToken) {
      handleNavigation();
      throw new Error('No session available');
    }

    const isRefreshTokenExpired = isDateExpired(new Date(Number(session?.refresh.expires)));
    if (isRefreshTokenExpired) {
      clearTokens();
      handleNavigation();
      console.error('Refresh token expired');
      throw new Error('Refresh token expired');
    }

    const isAccessTokenExpired = accessToken ? isDateExpired(new Date(Number(session?.access.expires))) : true;
   
    if (!isAccessTokenExpired) {
      return {
        headers: {
          ...headers,
          authorization: `Bearer ${accessToken}`,
        },
      };
    }

    console.error('access token expired');
    const { data, errors } = await fetchRefreshToken(refreshToken);
    if (!errors) {
      const { refreshToken: newSession } = data as RefreshTokenResponse;
      setSession(newSession);
      return {
        headers: {
          ...headers,
          authorization: `Bearer ${(data as RefreshTokenResponse).refreshToken.access.token}`,
        },
      };
    }
  } catch (error) {
    clearTokens();
    handleNavigation();
    throw new Error('Failed to refresh token');
  }
});

const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path }) => {
      console.log(`[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`);
    });
  }

  if (networkError) {
    if ('statusCode' in networkError && networkError.statusCode === 401) {
      clearTokens();
      handleNavigation();
    }
  }
});

const authenticatedGraphqlClient = new ApolloClient({
  link: from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache(),
});

export default authenticatedGraphqlClient;

export async function authenticatedGraphqlRequest(query: string, variables?: any): Promise<FetchResult<any>> {
  return await authenticatedGraphqlClient.mutate({
    mutation: gql`
      ${query}
    `,
    variables,
  });
}
