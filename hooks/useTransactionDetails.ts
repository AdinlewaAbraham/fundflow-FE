import { Transaction, User } from '@/interface';
import { gql, useQuery } from '@apollo/client';

interface GetProfileData {
  getTransaction: Transaction;
}

export function useTransactionDetails(id: string) {
  const query = gql`
    query GetTransaction($id: ID!) {
      getTransaction(id: $id) {
        _id
        amount
        charge
        type
        status
        timestamp
        transactionHash
        sender {
          _id
          username
          phoneNumber
        }
        recipient {
          _id
          username
          phoneNumber
        }
      }
    }
  `;

  const { data, ...rest } = useQuery<GetProfileData>(query, {
    fetchPolicy: 'cache-and-network',
    nextFetchPolicy: 'cache-first',
    notifyOnNetworkStatusChange: true,
    variables: { id },
  });

  const transactionDetails: Transaction | undefined = data?.getTransaction;

  return { transactionDetails, ...rest };
}
