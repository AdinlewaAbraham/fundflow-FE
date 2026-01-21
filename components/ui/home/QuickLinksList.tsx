import { View } from 'react-native';
import React from 'react';
import { Href, router } from 'expo-router';
import useTheme from '@/hooks/useTheme';
import { Text } from '@/components/Text';
import Radius from '@/constants/Radius';
import Spacing from '@/constants/Spacing';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import CustomTouchableFeedback from '@/components/CustomTouchableFeedback';

type QuickLinkItem = {
  id: number;
  title: string;
  iconName: keyof typeof MaterialCommunityIcons.glyphMap;
  route: Href<string | object>;
};
type QuickLinkCardProps = { item: QuickLinkItem; index: number };
const QuickLinkCard: React.FC<QuickLinkCardProps> = ({ item, index }) => {
  const { colors } = useTheme();

  return (
    <View
      key={index}
      style={{
        justifyContent: 'center',
        gap: Spacing.xxs,
        flex: 1,
      }}
    >
      <View
        style={{
          width: 50,
          height: 50,
          borderRadius: Radius.md,
          alignItems: 'center',
          justifyContent: 'center',
          alignSelf: 'center',
          overflow: 'hidden',
          zIndex: 11,
          backgroundColor: colors.primaryLight,
        }}
      >
        <CustomTouchableFeedback
          onPress={() => router.push(item.route)}
          style={{
            width: 50,
            height: 50,
            borderRadius: Radius.md,
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'center',
          }}
        >
          <MaterialCommunityIcons size={Spacing.lg} name={item.iconName} color={colors.primary} />
        </CustomTouchableFeedback>
      </View>

      <Text
        style={{
          textAlign: 'center',
          fontWeight: '600',
          color: colors.muted,
        }}
        variant="h6"
        numberOfLines={2}
      >
        {item.title}
      </Text>
    </View>
  );
};

const QuickLinksList = () => {
  const quickLinks: QuickLinkItem[] = [
    {
      id: 1,
      title: 'Send Money',
      iconName: 'send',
      route: '/(app)/(send-money)/select-account',
    },
    {
      id: 2,
      title: 'Fund Wallet',
      iconName: 'wallet-plus',
      route: '/(app)/(fund-wallet)/enter-fund-amount',
    },
    {
      id: 3,
      title: 'Withdraw',
      iconName: 'cash-minus',
      route: '/(app)/withdrawal',
    },
  ];

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'center',
        gap: Spacing.xxs,
        paddingHorizontal: Spacing.lg,
      }}
    >
      {quickLinks.map((item, index) => (
        <QuickLinkCard item={item} index={index} key={item.id} />
      ))}
    </View>
  );
};

export default QuickLinksList;
