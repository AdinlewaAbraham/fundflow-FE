import { API_URL } from '@/config';
import { SignInCredentials, SignUpCredentials, VerifyPhoneAndDeviceParams } from '@/interface';
import { ApolloClient, FetchResult, InMemoryCache, gql } from '@apollo/client';

const client = new ApolloClient({
  uri: API_URL + 'graphql',
  cache: new InMemoryCache(),
});

async function graphqlRequest(query: string, variables: any): Promise<FetchResult<any>> {
  return await client.mutate({
    mutation: gql`
      ${query}
    `,
    variables,
  });
}

async function login({ phoneNumber, password, deviceInfo }: SignInCredentials) {
  const mutation = `
      mutation Login($phoneNumber: String!, $password: String!, $deviceInfo: DeviceInfoInput!) {
        login(phoneNumber: $phoneNumber, password: $password, deviceInfo: $deviceInfo) {
          access {
            token
            expires
          }
          refresh {
            token
            expires
          }
        }
      }
    `;

  return graphqlRequest(mutation, { phoneNumber, password, deviceInfo });
}

async function signUp({ password, phoneNumber, username, fullname }: SignUpCredentials) {
  const mutation = `
    mutation SignUp($username: String!, $fullname: String!, $phoneNumber: String!, $password: String!) {
      signUp(username: $username, fullname: $fullname, phoneNumber: $phoneNumber, password: $password) {
        message
        success
      }
    }
  `;

  return graphqlRequest(mutation, { username, fullname, phoneNumber, password });
}

async function verifyPhoneAndDevice({ deviceInfo, otp, phoneNumber }: VerifyPhoneAndDeviceParams) {
  const mutation = `
      mutation VerifyPhoneAndDevice($phoneNumber: String!, $otp: String!, $deviceInfo: DeviceInfoInput!) {
        verifyPhoneAndDevice(phoneNumber: $phoneNumber, otp: $otp, deviceInfo: $deviceInfo) {
          access {
            token
            expires
          }
          refresh {
            token
            expires
          }
        }
      }
    `;

  return graphqlRequest(mutation, { phoneNumber, otp, deviceInfo });
}

async function fetchRefreshToken(refreshToken: string) {
  const mutation = `
      mutation RefreshToken($refreshToken: String!) {
        refreshToken(refreshToken: $refreshToken) {
          access {
            token
            expires
          }
          refresh {
            token
            expires
          }
        }
      }
    `;

  return graphqlRequest(mutation, { refreshToken });
}

export { login, signUp, verifyPhoneAndDevice, fetchRefreshToken };
