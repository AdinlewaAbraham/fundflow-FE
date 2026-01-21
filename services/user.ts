import { authenticatedGraphqlRequest } from '@/api/graphqlClient';

export async function fetchUserProfile() {
  const query = `
    query GetProfile {
      getProfile {
        _id
        username
        fullname
        phoneNumber
        balance
      }
    }
  `;

  return await authenticatedGraphqlRequest(query);
}

export const updateUserTransactionPin = async ({ newPin, oldPin }: { newPin: string; oldPin: string }) => {
  const mutation = `
  mutation UpdateUserTransactionPin($oldPin: String!, $newPin: String!) {
    updateUserTransactionPin(oldPin: $oldPin, newPin: $newPin) {
      _id
    }
  }
 `;

  return await authenticatedGraphqlRequest(mutation, { newPin, oldPin });
};

export const setUserTransactionPin = async ({ pin, password }: { pin: string; password: string }) => {
  const mutation = `
  mutation SetUserTransactionPin($password: String!, $pin: String!) {
    setUserTransactionPin(password: $password, pin: $pin) {
      _id
      username
    }
  }
 `;

  return await authenticatedGraphqlRequest(mutation, { password, pin });
};

export const verifyUserTransactionPin = async (pin: string) => {
  const query = `
  query VerifyUserTransactionPin($pin: String!) {
    verifyUserTransactionPin(pin: $pin) {
      _id
      username
    }
  }
 `;
  return await authenticatedGraphqlRequest(query, { pin });
};

export const verifyUserPassword = async ({ password }: { password: string }) => {
  const query = `
  query VerifyUserPassword($password: String!) {
    verifyUserPassword(password: $password) {
      _id
      username
    }
  }
 `;

  return await authenticatedGraphqlRequest(query, { password });
};
