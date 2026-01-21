import { authenticatedGraphqlRequest } from '@/api/graphqlClient';

export const transfer = async ({ amount, pin, recipientId }: { recipientId: string; amount: number; pin: string }) => {
  const mutation = `
  mutation Transfer($recipientId: ID!, $amount: Float!, $pin: String!) {
    transfer(recipientId: $recipientId, amount: $amount, pin: $pin) {
      _id
      amount
      type
      status
      timestamp
      sender
      recipient
    }
  }
`;

  return authenticatedGraphqlRequest(mutation, {
    recipientId,
    amount,
    pin,
  });
};

export const createFundWalletIntent = ({ amount, email }: { amount: number; email: string }) => {
  const mutation = `
  mutation CreateFundWalletIntent($amount: Float!, $email: String!) {
    createFundWalletIntent(amount: $amount, email: $email) {
      tx_ref
      integrity_hash
      amount
      currency
      email
    }
  }
`;

  return authenticatedGraphqlRequest(mutation, { amount, email });
};

export const initiateWithdrawal = ({
  accountBank,
  accountNumber,
  amount,
}: {
  amount: number;
  accountBank: string;
  accountNumber: string;
}) => {
  const mutation = `
    mutation TransferToBank($amount: Float!, $accountBank: String!, $accountNumber: String!) {
      transferToBank(amount: $amount, accountBank: $accountBank, accountNumber: $accountNumber) {
        tx_ref
      }
    }
`;

  return authenticatedGraphqlRequest(mutation, {
    accountBank,
    accountNumber,
    amount,
  });
};
export const fetchAccountDetails = async ({ accountNumber, bankCode }: { accountNumber: string; bankCode: string }) => {
  const query = `
    query GetAccountDetails($accountNumber: String!, $bankCode: String!) {
      getAccountDetails(accountNumber: $accountNumber, bankCode: $bankCode) {
        account_name
        account_number
        bank_id
      }
    }  
  `;

  return await authenticatedGraphqlRequest(query, { accountNumber, bankCode });
};
