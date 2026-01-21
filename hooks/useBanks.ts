import { gql, useQuery } from '@apollo/client';

export function useBanks() {
  const GET_BANKS = gql`
    query GetBanks {
      getBanks {
        id
        code
        name
      }
    }
  `;
  return useQuery(GET_BANKS);
}
