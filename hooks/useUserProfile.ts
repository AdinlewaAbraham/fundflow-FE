import { User } from '@/interface';
import { gql, useQuery } from '@apollo/client';

interface UserProfile {
  _id: string;
  username: string;
  fullname: string;
  phoneNumber: string;
  balance: number;
  transactionPinStatus: boolean;
}

interface GetProfileData {
  getProfile: UserProfile;
}

export function useUserProfile() {
  const query = gql`
    query GetProfile {
      getProfile {
        _id
        username
        fullname
        phoneNumber
        balance
        transactionPinStatus
      }
    }
  `;

  const { data, ...rest } = useQuery<GetProfileData>(query, {
    fetchPolicy: 'cache-and-network',
    nextFetchPolicy: 'cache-first',
    notifyOnNetworkStatusChange: true,
  });

  const userProfile: User | undefined = data?.getProfile;

  return { userProfile, ...rest };
}
